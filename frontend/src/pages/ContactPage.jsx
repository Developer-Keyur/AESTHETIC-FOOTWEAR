import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact-page container section-padding">
      <div className="section-header">
        <span className="section-badge">Get In Touch</span>
        <h1 className="section-title">CONTACT DK KICKS</h1>
        <p className="section-subtitle">
          Have a question about footwear sizing, order status, or wholesale inquiries? Our Indian customer care team is here to assist.
        </p>
      </div>

      <div className="contact-grid">
        {/* Contact Information */}
        <div className="contact-info-col card">
          <h3>Customer Support Desk</h3>
          <p>Reach out to us directly through any of our support channels below:</p>

          <div className="contact-details-list">
            <div className="contact-detail-card">
              <MapPin className="detail-icon" />
              <div>
                <strong>Headquarters & Warehouse</strong>
                <p>DK Kicks Tower, 100 Feet Rd, Indiranagar, Bengaluru, Karnataka 560038, India</p>
              </div>
            </div>

            <div className="contact-detail-card">
              <Phone className="detail-icon" />
              <div>
                <strong>Customer Helpline</strong>
                <p>+91 (080) 4567-8900 / +91 98765 43210</p>
              </div>
            </div>

            <div className="contact-detail-card">
              <Mail className="detail-icon" />
              <div>
                <strong>Email Support</strong>
                <p>support@dkkicks.com / orders@dkkicks.com</p>
              </div>
            </div>

            <div className="contact-detail-card">
              <Clock className="detail-icon" />
              <div>
                <strong>Working Hours</strong>
                <p>Monday – Saturday: 9:00 AM – 8:00 PM IST</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-col card">
          {submitted ? (
            <div className="contact-success-box">
              <CheckCircle2 size={48} className="text-success" />
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out. Our footwear support team will respond within 24 hours.</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', subject: '', message: '' });
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h3>Send us a Message</h3>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  className="form-input"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  className="form-input"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Footwear Size Inquiry / Order Tracking"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message *</label>
                <textarea
                  className="form-textarea"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help you today?"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block">
                <Send size={18} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
