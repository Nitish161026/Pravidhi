import SupportTicket from '../models/supportModel.js';
import { sendSupportResponseEmail, sendTicketCreationEmail } from '../services/emailService.js';

// Create a new support ticket
export const createSupportTicket = async (req, res) => {
  try {
    const { name, email, subject, category, message, priority } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !category || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please fill in all required fields' 
      });
    }

    const supportTicket = new SupportTicket({
      name,
      email,
      subject,
      category,
      message,
      priority: priority || 'medium'
    });

    const savedTicket = await supportTicket.save();

    // Send confirmation email to user
    try {
      await sendTicketCreationEmail(savedTicket);
      console.log('Ticket creation email sent to:', savedTicket.email);
    } catch (emailError) {
      console.error('Failed to send ticket creation email:', emailError);
      // Don't fail the request if email fails
    }

    res.status(201).json({
      success: true,
      message: 'Support ticket created successfully',
      ticket: savedTicket
    });

  } catch (error) {
    console.error('Error creating support ticket:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating support ticket',
      error: error.message
    });
  }
};

// Get all support tickets (for admin)
export const getAllSupportTickets = async (req, res) => {
  try {
    const { status, category, priority, page = 1, limit = 10 } = req.query;
    
    // Build filter object
    const filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (priority) filter.priority = priority;

    const skip = (page - 1) * limit;
    
    const tickets = await SupportTicket.find(filter)
      .sort({ submittedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const totalTickets = await SupportTicket.countDocuments(filter);
    const totalPages = Math.ceil(totalTickets / limit);

    // Get ticket statistics
    const stats = await SupportTicket.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const priorityStats = await SupportTicket.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      tickets,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalTickets,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      },
      statistics: {
        statusStats: stats,
        priorityStats: priorityStats
      }
    });

  } catch (error) {
    console.error('Error fetching support tickets:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching support tickets',
      error: error.message
    });
  }
};

// Get a single support ticket by ID
export const getSupportTicketById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const ticket = await SupportTicket.findById(id);
    
    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Support ticket not found'
      });
    }

    res.json({
      success: true,
      ticket
    });

  } catch (error) {
    console.error('Error fetching support ticket:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching support ticket',
      error: error.message
    });
  }
};

// Update support ticket status and add admin response
export const updateSupportTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, assignedTo, adminResponse } = req.body;

    const updateData = {};
    if (status) updateData.status = status;
    if (assignedTo) updateData.assignedTo = assignedTo;
    if (adminResponse) {
      updateData.adminResponse = adminResponse;
      updateData.responseDate = new Date();
    }

    const updatedTicket = await SupportTicket.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedTicket) {
      return res.status(404).json({
        success: false,
        message: 'Support ticket not found'
      });
    }

    // Send email to user only if admin response was provided in this update
    if (req.body.adminResponse && req.body.adminResponse.trim()) {
      try {
        await sendSupportResponseEmail(updatedTicket);
        console.log('Support response email sent to:', updatedTicket.email);
      } catch (emailError) {
        console.error('Failed to send support response email:', emailError);
        // Don't fail the request if email fails
      }
    }

    res.json({
      success: true,
      message: 'Support ticket updated successfully',
      ticket: updatedTicket
    });

  } catch (error) {
    console.error('Error updating support ticket:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating support ticket',
      error: error.message
    });
  }
};

// Delete support ticket
export const deleteSupportTicket = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedTicket = await SupportTicket.findByIdAndDelete(id);
    
    if (!deletedTicket) {
      return res.status(404).json({
        success: false,
        message: 'Support ticket not found'
      });
    }

    res.json({
      success: true,
      message: 'Support ticket deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting support ticket:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting support ticket',
      error: error.message
    });
  }
};

// Get dashboard statistics for admin
export const getDashboardStats = async (req, res) => {
  try {
    const totalTickets = await SupportTicket.countDocuments();
    const openTickets = await SupportTicket.countDocuments({ status: 'open' });
    const inProgressTickets = await SupportTicket.countDocuments({ status: 'in-progress' });
    const resolvedTickets = await SupportTicket.countDocuments({ status: 'resolved' });
    const urgentTickets = await SupportTicket.countDocuments({ priority: 'urgent' });

    // Recent tickets (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentTickets = await SupportTicket.countDocuments({
      submittedAt: { $gte: sevenDaysAgo }
    });

    // Category breakdown
    const categoryStats = await SupportTicket.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      stats: {
        totalTickets,
        openTickets,
        inProgressTickets,
        resolvedTickets,
        urgentTickets,
        recentTickets,
        categoryBreakdown: categoryStats
      }
    });

  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching dashboard statistics',
      error: error.message
    });
  }
};