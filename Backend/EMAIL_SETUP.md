# Email Setup Instructions for Pravidhi Support System

## Gmail Configuration

To enable email notifications for support ticket responses, you need to set up email credentials in your environment variables.

### Step 1: Create Gmail App Password

1. **Go to your Google Account settings**
   - Visit: https://myaccount.google.com/

2. **Enable 2-Factor Authentication**
   - Go to Security → 2-Step Verification
   - Follow the setup process if not already enabled

3. **Generate App Password**
   - Go to Security → App passwords
   - Select "Mail" and your device
   - Copy the generated 16-character password

### Step 2: Update Environment Variables

Edit your `.env` file in the Backend folder:

```env
# Email Configuration
EMAIL_USER=your-gmail-address@gmail.com
EMAIL_PASSWORD=your-16-character-app-password
```

**Example:**
```env
EMAIL_USER=pravidhi.support@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
```

### Step 3: Alternative Email Services

If you're not using Gmail, you can configure other email services:

#### Outlook/Hotmail
```env
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=your-password
```

#### Yahoo Mail
```env
EMAIL_USER=your-email@yahoo.com
EMAIL_PASSWORD=your-password
```

#### Custom SMTP Server
Update the `emailService.js` file to use custom SMTP settings:

```javascript
const transporter = nodemailer.createTransporter({
  host: 'your-smtp-server.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});
```

## Email Features

### 1. Ticket Creation Confirmation
- **Sent when:** User submits a support request
- **Contains:** Ticket ID, expected response time, ticket details
- **Purpose:** Confirms receipt and provides reference number

### 2. Admin Response Notification
- **Sent when:** Admin responds to a ticket
- **Contains:** Admin's response, original message, ticket status
- **Purpose:** Keeps user informed of support progress

## Email Templates

The system uses responsive HTML email templates with:
- **Pravidhi branding** (black and gold theme)
- **Professional layout** with clear information hierarchy
- **Mobile-responsive** design
- **Ticket tracking** information
- **Call-to-action** buttons

## Troubleshooting

### Common Issues:

1. **"Authentication failed" error**
   - Ensure 2FA is enabled on Gmail
   - Use App Password instead of regular password
   - Check EMAIL_USER and EMAIL_PASSWORD are correct

2. **"Less secure app access" error**
   - This method is deprecated for Gmail
   - Use App Passwords instead

3. **Emails not being sent**
   - Check console logs for error messages
   - Verify internet connection
   - Ensure email credentials are valid

4. **Emails going to spam**
   - Consider using a dedicated email service like SendGrid
   - Set up proper SPF/DKIM records for your domain

### Testing Email Configuration

You can test the email configuration by:

1. Starting the backend server
2. Submitting a support request from the frontend
3. Checking if confirmation email is received
4. Responding to the ticket as admin
5. Verifying the response email is sent

## Security Notes

- **Never commit** your actual email credentials to version control
- **Use App Passwords** for Gmail (more secure than regular passwords)
- **Consider using** dedicated email services like SendGrid, Mailgun, or AWS SES for production
- **Implement rate limiting** to prevent email spam

## Production Recommendations

For production deployment, consider:

1. **Dedicated Email Service**: Use SendGrid, Mailgun, or AWS SES
2. **Email Templates**: Store templates in database for easy management
3. **Email Queue**: Implement background job processing for emails
4. **Monitoring**: Add email delivery tracking and error monitoring
5. **Unsubscribe**: Add unsubscribe functionality for compliance

## Support

If you need help setting up email functionality, please contact the development team or refer to the Nodemailer documentation: https://nodemailer.com/