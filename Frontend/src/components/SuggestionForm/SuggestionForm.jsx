import React, { useState } from 'react';
import './SuggestionForm.css';

const SuggestionForm = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    category: 'general',
    priority: 'medium',
    userName: '',
    userEmail: '',
    isAnonymous: false,
    tags: '',
    attachments: [],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      attachments: Array.from(e.target.files)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const submissionData = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'tags') {
          submissionData.append('tags', JSON.stringify(value.split(',').map(tag => tag.trim()).filter(Boolean)));
        } else if (key === 'attachments') {
          value.forEach(file => submissionData.append('attachments', file));
        } else {
          submissionData.append(key, value);
        }
      });

      const response = await fetch('http://localhost:5000/api/suggestions', {
        method: 'POST',
        body: submissionData,
      });

      if (response.ok) {
        const result = await response.json();
        alert('✅ Thank you for your suggestion! It’s been submitted successfully.');

        setFormData({
          title: '',
          message: '',
          category: 'general',
          priority: 'medium',
          userName: '',
          userEmail: '',
          isAnonymous: false,
          tags: '',
          attachments: [],
        });
        onClose();
        if (onSubmit) onSubmit(result);
      } else {
        throw new Error('Failed to submit suggestion');
      }
    } catch (error) {
      console.error('Error submitting suggestion:', error);
      alert('⚠️ Error submitting your suggestion. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="suggestion-form-overlay">
      <div className="suggestion-form-container">
        <div className="suggestion-form-header">
          <h2>Submit a Suggestion</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="suggestion-form" encType="multipart/form-data">
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              placeholder="Brief title for your suggestion"
              maxLength={100}
            />
          </div>

          {/* Message */}
          <div className="form-group">
            <label htmlFor="message">Description *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              placeholder="Detailed description of your suggestion"
              rows={4}
              maxLength={1000}
            />
            <small>{formData.message.length}/1000 characters</small>
          </div>

          {/* Category + Priority */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select id="category" name="category" value={formData.category} onChange={handleInputChange}>
                <option value="general">General</option>
                <option value="feature-request">Feature Request</option>
                <option value="bug-report">Bug Report</option>
                <option value="improvement">Improvement</option>
                <option value="recipe-suggestion">Recipe Suggestion</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="priority">Priority</label>
              <select id="priority" name="priority" value={formData.priority} onChange={handleInputChange}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          {/* Tags */}
          <div className="form-group">
            <label htmlFor="tags">Tags (optional)</label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleInputChange}
              placeholder="e.g., mobile, search, UI (comma-separated)"
            />
          </div>

          {/* Attachments */}
          <div className="form-group">
            <label htmlFor="attachments">Attachments (optional)</label>
            <input
              type="file"
              id="attachments"
              name="attachments"
              onChange={handleFileChange}
              multiple
            />
            {formData.attachments.length > 0 && (
              <small>{formData.attachments.length} file(s) selected</small>
            )}
          </div>

          {/* Anonymous */}
          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="isAnonymous"
                checked={formData.isAnonymous}
                onChange={handleInputChange}
              />
              Submit anonymously
            </label>
          </div>

          {/* User Details */}
          {!formData.isAnonymous && (
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="userName">Your Name</label>
                <input
                  type="text"
                  id="userName"
                  name="userName"
                  value={formData.userName}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="userEmail">Your Email</label>
                <input
                  type="email"
                  id="userEmail"
                  name="userEmail"
                  value={formData.userEmail}
                  onChange={handleInputChange}
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-button">Cancel</button>
            <button
              type="submit"
              className="submit-button"
              disabled={isSubmitting || !formData.title || !formData.message}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Suggestion'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SuggestionForm;
