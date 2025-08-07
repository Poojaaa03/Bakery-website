// src/pages/Contact.js
import React, { useState } from 'react';
import '../App.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
            <h2>Contact Us</h2>
            <p>Have questions or want to place a custom order? Reach out to us below!</p>

            {submitted && (
            <p className="success-message">
                Thank you! We'll get back to you soon. 💌
            </p>
            )}

        <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required/>
                </div>
                <div className="form-group">
                    <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required/>
                </div>
                <div className="form-group">
                    <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required ></textarea>
                </div>
                <div className="form-group">
                    <button type="submit">Send Message</button>
                </div>
            </form>

        </div>
</div>
  );
}

export default Contact;
