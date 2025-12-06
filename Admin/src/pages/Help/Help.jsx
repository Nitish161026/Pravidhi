import React, { useState, useEffect } from 'react';
import './Help.css';

const Help = () => {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({
    totalTickets: 0,
    openTickets: 0,
    inProgressTickets: 0,
    resolvedTickets: 0,
    urgentTickets: 0
  });
  const [loading, setLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState({ status: '', category: '', priority: '' });
  const [adminResponse, setAdminResponse] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Fetch dashboard statistics
  const fetchStats = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/support/dashboard/stats');
      const result = await response.json();
      if (result.success) {
        setStats(result.stats);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // Fetch support tickets
  const fetchTickets = async (page = 1) => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams({
        page: page,
        limit: 10,
        ...filter
      }).toString();
      
      const response = await fetch(`http://localhost:5000/api/support/tickets?${queryParams}`);
      const result = await response.json();
      
      if (result.success) {
        setTickets(result.tickets);
        setCurrentPage(result.pagination.currentPage);
        setTotalPages(result.pagination.totalPages);
      }
    } catch (error) {
      console.error('Error fetching tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  // Update ticket status
  const updateTicket = async (ticketId, updateData) => {
    try {
      const response = await fetch(`http://localhost:5000/api/support/tickets/${ticketId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      });
      
      const result = await response.json();
      
      if (result.success) {
        fetchTickets(currentPage);
        fetchStats();
        setShowModal(false);
        setSelectedTicket(null);
        setAdminResponse('');
        setSelectedStatus('');
        alert('Ticket updated successfully!');
      }
    } catch (error) {
      console.error('Error updating ticket:', error);
      alert('Error updating ticket');
    }
  };

  // Delete ticket
  const deleteTicket = async (ticketId) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/support/tickets/${ticketId}`, {
          method: 'DELETE',
        });
        
        const result = await response.json();
        
        if (result.success) {
          fetchTickets(currentPage);
          fetchStats();
          alert('Ticket deleted successfully!');
        }
      } catch (error) {
        console.error('Error deleting ticket:', error);
        alert('Error deleting ticket');
      }
    }
  };

  // Handle filter changes
  const handleFilterChange = (key, value) => {
    setFilter(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  // Open ticket details modal
  const openTicketModal = (ticket) => {
    setSelectedTicket(ticket);
    setAdminResponse(ticket.adminResponse || '');
    setSelectedStatus(ticket.status);
    setShowModal(true);
  };

  // Submit admin response
  const handleAdminResponse = () => {
    if (selectedTicket && adminResponse.trim()) {
      const updateData = {
        adminResponse: adminResponse
      };
      
      // Include status update if it was changed
      if (selectedStatus !== selectedTicket.status) {
        updateData.status = selectedStatus;
      }
      
      updateTicket(selectedTicket._id, updateData);
    } else {
      alert('Please enter a response message before sending.');
    }
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  // Get priority color
  const getPriorityColor = (priority) => {
    const colors = {
      low: '#28a745',
      medium: '#ffc107',
      high: '#fd7e14',
      urgent: '#dc3545'
    };
    return colors[priority] || '#6c757d';
  };

  // Get status color
  const getStatusColor = (status) => {
    const colors = {
      open: '#007bff',
      'in-progress': '#ffc107',
      resolved: '#28a745',
      closed: '#6c757d'
    };
    return colors[status] || '#6c757d';
  };

  useEffect(() => {
    fetchStats();
    fetchTickets();
  }, []);

  useEffect(() => {
    fetchTickets(1);
  }, [filter]);

  return (
    <div className="admin-help">
      {/* Header */}
      <div className="help-header">
        <h1>Support Desk Management</h1>
        <p>Manage customer support requests and help tickets</p>
      </div>

      {/* Dashboard Stats */}
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <h3>{stats.totalTickets}</h3>
            <p>Total Tickets</p>
          </div>
        </div>
        <div className="stat-card open">
          <div className="stat-icon">🔓</div>
          <div className="stat-info">
            <h3>{stats.openTickets}</h3>
            <p>Open Tickets</p>
          </div>
        </div>
        <div className="stat-card progress">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{stats.inProgressTickets}</h3>
            <p>In Progress</p>
          </div>
        </div>
        <div className="stat-card resolved">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{stats.resolvedTickets}</h3>
            <p>Resolved</p>
          </div>
        </div>
        <div className="stat-card urgent">
          <div className="stat-icon">🚨</div>
          <div className="stat-info">
            <h3>{stats.urgentTickets}</h3>
            <p>Urgent</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <h2>Filter Tickets</h2>
        <div className="filters-grid">
          <div className="filter-group">
            <label>Status:</label>
            <select 
              value={filter.status} 
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">All Status</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Category:</label>
            <select 
              value={filter.category} 
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="account">Account Issues</option>
              <option value="technical">Technical Support</option>
              <option value="recipe">Recipe Issues</option>
              <option value="billing">Billing</option>
              <option value="privacy">Privacy & Security</option>
              <option value="feature">Feature Requests</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Priority:</label>
            <select 
              value={filter.priority} 
              onChange={(e) => handleFilterChange('priority', e.target.value)}
            >
              <option value="">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tickets Table */}
      <div className="tickets-section">
        <h2>Support Tickets</h2>
        {loading ? (
          <div className="loading">Loading tickets...</div>
        ) : (
          <div className="tickets-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket._id}>
                    <td>#{ticket._id.slice(-6)}</td>
                    <td>{ticket.name}</td>
                    <td>{ticket.email}</td>
                    <td className="subject-cell">{ticket.subject}</td>
                    <td>
                      <span className="category-badge">
                        {ticket.category}
                      </span>
                    </td>
                    <td>
                      <span 
                        className="priority-badge"
                        style={{ backgroundColor: getPriorityColor(ticket.priority) }}
                      >
                        {ticket.priority}
                      </span>
                    </td>
                    <td>
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(ticket.status) }}
                      >
                        {ticket.status}
                      </span>
                    </td>
                    <td>{formatDate(ticket.submittedAt)}</td>
                    <td>
                      <div className="actions">
                        <button 
                          className="view-btn"
                          onClick={() => openTicketModal(ticket)}
                        >
                          View
                        </button>
                        <button 
                          className="delete-btn"
                          onClick={() => deleteTicket(ticket._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            <button 
              disabled={currentPage === 1}
              onClick={() => fetchTickets(currentPage - 1)}
            >
              Previous
            </button>
            <span>Page {currentPage} of {totalPages}</span>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => fetchTickets(currentPage + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Ticket Details Modal */}
      {showModal && selectedTicket && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Ticket Details</h2>
              <button 
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="ticket-info">
                <div className="info-row">
                  <strong>ID:</strong> #{selectedTicket._id.slice(-6)}
                </div>
                <div className="info-row">
                  <strong>Name:</strong> {selectedTicket.name}
                </div>
                <div className="info-row">
                  <strong>Email:</strong> {selectedTicket.email}
                </div>
                <div className="info-row">
                  <strong>Subject:</strong> {selectedTicket.subject}
                </div>
                <div className="info-row">
                  <strong>Category:</strong> {selectedTicket.category}
                </div>
                <div className="info-row">
                  <strong>Priority:</strong> 
                  <span 
                    className="priority-badge"
                    style={{ backgroundColor: getPriorityColor(selectedTicket.priority) }}
                  >
                    {selectedTicket.priority}
                  </span>
                </div>
                <div className="info-row">
                  <strong>Status:</strong> 
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(selectedTicket.status) }}
                  >
                    {selectedTicket.status}
                  </span>
                </div>
                <div className="info-row">
                  <strong>Submitted:</strong> {formatDate(selectedTicket.submittedAt)}
                </div>
                <div className="message-section">
                  <strong>Message:</strong>
                  <p>{selectedTicket.message}</p>
                </div>
              </div>

              <div className="admin-actions">
                <h3>Admin Actions</h3>
                <div className="status-update">
                  <label>Update Status:</label>
                  <div className="status-buttons">
                    {['open', 'in-progress', 'resolved', 'closed'].map(status => (
                      <button
                        key={status}
                        className={`status-btn ${selectedStatus === status ? 'active' : ''}`}
                        onClick={() => setSelectedStatus(status)}
                      >
                        {status.replace('-', ' ')}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="response-section">
                  <label>Admin Response:</label>
                  <textarea
                    value={adminResponse}
                    onChange={(e) => setAdminResponse(e.target.value)}
                    placeholder="Type your response to the customer..."
                    rows="4"
                  />
                  <button 
                    className="response-btn"
                    onClick={handleAdminResponse}
                    disabled={!adminResponse.trim()}
                  >
                    Send Response
                  </button>
                </div>

                {selectedTicket.adminResponse && (
                  <div className="previous-response">
                    <h4>Previous Response:</h4>
                    <p>{selectedTicket.adminResponse}</p>
                    <small>Responded on: {formatDate(selectedTicket.responseDate)}</small>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Help;