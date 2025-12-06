import React, { useState } from 'react';
import './SupportDesk.css';
import { UtensilsCrossed } from "lucide-react";
import { IoHome } from "react-icons/io5";
import { Link } from "react-router-dom";

const SupportDesk = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    message: '',
    priority: 'medium'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:5000/api/support/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        console.log('Support request submitted successfully:', result.ticket);
        setIsSubmitted(true);
        // Reset form after 3 seconds
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            name: '',
            email: '',
            subject: '',
            category: '',
            message: '',
            priority: 'medium'
          });
        }, 3000);
      } else {
        console.error('Error submitting support request:', result.message);
        alert('Error submitting support request: ' + result.message);
      }
    } catch (error) {
      console.error('Network error:', error);
      alert('Network error. Please try again later.');
    }
  };

  const faqData = [
    {
      question: "My account has been banned. What should I do?",
      answer: "If your account has been banned, please contact our support team with your account details. We'll review your case within 24-48 hours and provide assistance."
    },
    {
      question: "I can't access my recipes. How do I recover them?",
      answer: "Your recipes are safely stored in our database. Try logging out and logging back in. If the issue persists, contact support with your account email."
    },
    {
      question: "How do I reset my password?",
      answer: "Click on 'Forgot Password' on the login page and follow the instructions sent to your registered email address."
    },
    {
      question: "I'm having trouble uploading recipe images. What's wrong?",
      answer: "Ensure your image is in JPG, PNG, or GIF format and under 5MB. Clear your browser cache and try again. If issues persist, contact support."
    },
    {
      question: "How can I delete my account permanently?",
      answer: "To delete your account, please contact our support team. We'll process your request within 7 business days as per our data retention policy."
    }
  ];

  const supportCategories = [
    {
      icon: '🚫',
      title: 'Account Issues',
      description: 'Banned accounts, login problems, account recovery'
    },
    {
      icon: '📱',
      title: 'Technical Support',
      description: 'App crashes, loading issues, feature problems'
    },
    {
      icon: '🍳',
      title: 'Recipe Issues',
      description: 'Upload problems, missing recipes, editing troubles'
    },
    {
      icon: '💳',
      title: 'Billing & Subscription',
      description: 'Payment issues, subscription management, refunds'
    },
    {
      icon: '🔒',
      title: 'Privacy & Security',
      description: 'Data protection, security concerns, privacy settings'
    },
    {
      icon: '💡',
      title: 'Feature Requests',
      description: 'Suggestions for new features, improvements, feedback'
    }
  ];

  return (
    <div className="support-desk">
      <header className="navbar">
        <h1 className="logo">
          <UtensilsCrossed className="logo-icon" />
          <Link to="/" className="logo-text">
            Pravidhi
          </Link>
        </h1>
        <nav>
          <Link to="/">
            <IoHome />
          </Link>
          <Link to="/features">Features</Link>
          <Link to="/about">About</Link>
          <Link to="/recipes-library">Recipes</Link>
        </nav>
      </header>
      {/* Hero Section */}
      <section className="support-hero">
        <div className="hero-content">
          <h1>Support Desk</h1>
          <p>We're here to help you with any issues or questions you might have</p>
        </div>
      </section>

      <div className="support-container">
        {/* Quick Help Categories */}
        <section className="support-categories">
          <h2>How can we help you today?</h2>
          <div className="categories-grid">
            {supportCategories.map((category, index) => (
              <div key={index} className="category-card">
                <div className="category-icon">{category.icon}</div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section className="contact-form-section">
          <h2>Submit a Support Request</h2>
          <div className="form-container">
            {isSubmitted ? (
              <div className="success-message">
                <div className="success-icon">✅</div>
                <h3>Request Submitted Successfully!</h3>
                <p>We've received your support request. Our team will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="support-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="category">Issue Category *</label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select a category</option>
                      <option value="account">Account Issues</option>
                      <option value="technical">Technical Support</option>
                      <option value="recipe">Recipe Issues</option>
                      <option value="billing">Billing & Subscription</option>
                      <option value="privacy">Privacy & Security</option>
                      <option value="feature">Feature Requests</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="priority">Priority Level</label>
                    <select
                      id="priority"
                      name="priority"
                      value={formData.priority}
                      onChange={handleInputChange}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="Brief description of your issue"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Detailed Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="6"
                    placeholder="Please provide detailed information about your issue, including any error messages you've encountered..."
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  Submit Support Request
                </button>
              </form>
            )}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqData.map((faq, index) => (
              <div key={index} className="faq-item">
                <h3 className="faq-question">{faq.question}</h3>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Information */}
        <section className="contact-info">
          <h2>Other Ways to Reach Us</h2>
          <div className="contact-methods">
            <div className="contact-method">
              <div className="contact-icon">📧</div>
              <h3>Email Support</h3>
              <p>nitishkumaryadav1698@gmail.com</p>
              <span>Response within 24 hours</span>
            </div>
            <div className="contact-method">
              <div className="contact-icon">💬</div>
              <h3>Live Chat</h3>
              <p>Available Mon-Fri</p>
              <span>9 AM - 6 PM IST</span>
            </div>
            <div className="contact-method">
              <div className="contact-icon">📱</div>
              <h3>Phone Support</h3>
              <p>+91 8651179672</p>
              <span>For urgent issues only</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SupportDesk;