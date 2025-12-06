import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create email transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
};


// Send support response email to customer
export const sendSupportResponseEmail = async (ticketData) => {
  try {
    console.log('Attempting to send email to:', ticketData.email);
    console.log('Using email configuration:', {
      user: process.env.EMAIL_USER,
      passwordSet: !!process.env.EMAIL_PASSWORD
    });
    
    const transporter = createTransporter();

    const mailOptions = {
      from: {
        name: 'Pravidhi Support Team',
        address: process.env.EMAIL_USER,
      },
      to: ticketData.email,
      subject: `Re: ${ticketData.subject} - Support Ticket #${ticketData._id.toString().slice(-6)}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Support Response</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              background-color: #f4f4f4;
              margin: 0;
              padding: 20px;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background: #fff;
              border-radius: 10px;
              overflow: hidden;
              box-shadow: 0 0 20px rgba(0,0,0,0.1);
            }
            .header {
              background: linear-gradient(135deg, #FFD700, #FFA500);
              color: #000;
              padding: 30px;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 24px;
              font-weight: bold;
            }
            .content {
              padding: 30px;
            }
            .ticket-info {
              background: #f8f9fa;
              padding: 20px;
              border-radius: 8px;
              margin-bottom: 20px;
              border-left: 4px solid #FFD700;
            }
            .ticket-info h3 {
              color: #333;
              margin-top: 0;
            }
            .response-box {
              background: #fff;
              border: 2px solid #FFD700;
              border-radius: 8px;
              padding: 20px;
              margin: 20px 0;
            }
            .response-box h3 {
              color: #FFA500;
              margin-top: 0;
            }
            .footer {
              background: #333;
              color: #fff;
              padding: 20px;
              text-align: center;
            }
            .footer p {
              margin: 5px 0;
              font-size: 14px;
            }
            .btn {
              display: inline-block;
              background: linear-gradient(135deg, #FFD700, #FFA500);
              color: #000;
              padding: 12px 25px;
              text-decoration: none;
              border-radius: 5px;
              font-weight: bold;
              margin: 10px 0;
            }
            .status-badge {
              display: inline-block;
              background: #28a745;
              color: white;
              padding: 5px 10px;
              border-radius: 15px;
              font-size: 12px;
              font-weight: bold;
              text-transform: uppercase;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🍳 Pravidhi Support</h1>
              <p>We've responded to your support request!</p>
            </div>
            
            <div class="content">
              <div class="ticket-info">
                <h3>📋 Ticket Information</h3>
                <p><strong>Ticket ID:</strong> #${ticketData._id.toString().slice(-6)}</p>
                <p><strong>Subject:</strong> ${ticketData.subject}</p>
                <p><strong>Category:</strong> ${ticketData.category}</p>
                <p><strong>Priority:</strong> ${ticketData.priority}</p>
                <p><strong>Status:</strong> <span class="status-badge">${ticketData.status}</span></p>
                <p><strong>Response Date:</strong> ${new Date(ticketData.responseDate).toLocaleString()}</p>
              </div>

              <div class="response-box">
                <h3>💬 Our Response</h3>
                <p style="font-size: 16px; line-height: 1.6;">${ticketData.adminResponse}</p>
              </div>

              <p><strong>Your Original Message:</strong></p>
              <div style="background: #f8f9fa; padding: 15px; border-radius: 5px; font-style: italic; border-left: 3px solid #ccc;">
                "${ticketData.message}"
              </div>

              <div style="text-align: center; margin: 30px 0;">
                <p>Need further assistance? Feel free to reply to this email or contact us directly.</p>
                <a href="mailto:${process.env.EMAIL_USER}" class="btn">Contact Support</a>
              </div>
            </div>

            <div class="footer">
              <p>🍳 <strong>Pravidhi - Your Recipe Companion</strong></p>
              <p>Thank you for using Pravidhi! We're here to help you create amazing recipes.</p>
              <p><small>This is an automated response. Please do not reply directly to this email unless you need further assistance.</small></p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Support response email sent successfully:', result.messageId);
    console.log('Email sent from:', process.env.EMAIL_USER, 'to:', ticketData.email);
    return { success: true, messageId: result.messageId };

  } catch (error) {
    console.error('Error sending support response email:', error);
    return { success: false, error: error.message };
  }
};

// Send ticket creation confirmation email
export const sendTicketCreationEmail = async (ticketData) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: {
        name: 'Pravidhi Support Team',
        address: process.env.EMAIL_USER,
      },
      to: ticketData.email,
      subject: `Support Request Received - Ticket #${ticketData._id.toString().slice(-6)}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Support Request Received</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              background-color: #f4f4f4;
              margin: 0;
              padding: 20px;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background: #fff;
              border-radius: 10px;
              overflow: hidden;
              box-shadow: 0 0 20px rgba(0,0,0,0.1);
            }
            .header {
              background: linear-gradient(135deg, #FFD700, #FFA500);
              color: #000;
              padding: 30px;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 24px;
              font-weight: bold;
            }
            .content {
              padding: 30px;
            }
            .ticket-info {
              background: #f8f9fa;
              padding: 20px;
              border-radius: 8px;
              margin-bottom: 20px;
              border-left: 4px solid #FFD700;
            }
            .footer {
              background: #333;
              color: #fff;
              padding: 20px;
              text-align: center;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🍳 Pravidhi Support</h1>
              <p>Your support request has been received!</p>
            </div>
            
            <div class="content">
              <p>Dear ${ticketData.name},</p>
              
              <p>Thank you for contacting Pravidhi Support. We have received your support request and our team will review it shortly.</p>

              <div class="ticket-info">
                <h3>📋 Ticket Details</h3>
                <p><strong>Ticket ID:</strong> #${ticketData._id.toString().slice(-6)}</p>
                <p><strong>Subject:</strong> ${ticketData.subject}</p>
                <p><strong>Category:</strong> ${ticketData.category}</p>
                <p><strong>Priority:</strong> ${ticketData.priority}</p>
                <p><strong>Submitted:</strong> ${new Date(ticketData.submittedAt).toLocaleString()}</p>
              </div>

              <p><strong>Expected Response Time:</strong></p>
              <ul>
                <li>🔴 Urgent: Within 2-4 hours</li>
                <li>🟠 High: Within 24 hours</li>
                <li>🟡 Medium: Within 48 hours</li>
                <li>🟢 Low: Within 72 hours</li>
              </ul>

              <p>We'll keep you updated on the progress of your request. You can reference your ticket using the ID above in any future communications.</p>
            </div>

            <div class="footer">
              <p>🍳 <strong>Pravidhi - Your Recipe Companion</strong></p>
              <p>Thank you for using Pravidhi!</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Ticket creation confirmation email sent successfully:', result.messageId);
    return { success: true, messageId: result.messageId };

  } catch (error) {
    console.error('Error sending ticket creation email:', error);
    return { success: false, error: error.message };
  }
};