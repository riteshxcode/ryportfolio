import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { personal, social } from '../Data';
import { useReveal } from '../hooks/useReveal';
import './Contact.css';

// ─── EmailJS config ────────────────────────────────────────────────────────────
// 1. Go to https://www.emailjs.com and create a free account.
// 2. Create a Service (Gmail/Outlook) → copy Service ID below.
// 3. Create an Email Template → copy Template ID below.
//    In the template body, use: {{from_name}}, {{from_email}}, {{message}}
// 4. Go to Account → API Keys → copy your Public Key below.
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';   // ← replace
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← replace
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';   // ← replace

const SOCIAL_ICONS = {
  github: {
    label: 'GitHub',
    color: '#e2e2e2',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" /></svg>,
  },
  linkedin: {
    label: 'LinkedIn',
    color: '#0a66c2',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>,
  },
  twitter: {
    label: 'X / Twitter',
    color: '#e2e2e2',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
  },
  instagram: {
    label: 'Instagram',
    color: '#e1306c',
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg>,
  },
};

export default function Contact() {
  const ref = useReveal();
  const formRef = useRef(null);

  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [touched, setTouched] = useState({});

  const handleChange = e => setFields(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleBlur = e => setTouched(t => ({ ...t, [e.target.name]: true }));

  const errors = {
    name: !fields.name.trim() ? 'Name is required' : '',
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) ? 'Valid email required' : '',
    message: fields.message.trim().length < 10 ? 'Message too short (min 10 chars)' : '',
  };

  const isValid = !Object.values(errors).some(Boolean);

  const handleSubmit = async e => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    if (!isValid) return;

    setStatus('sending');
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setFields({ name: '', email: '', subject: '', message: '' });
      setTouched({});
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-wrap">
        <div className="reveal" ref={ref}>
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-sub">Have a project in mind or just want to say hi? My inbox is always open.</p>

          <div className="contact-grid">
            {/* Left — info + socials */}
            <div className="contact-info">
              <div className="contact-info-card">
                <h3 className="contact-info-heading">Let's build something together</h3>
                <p className="contact-info-body">
                  Whether it's a freelance project, a full-time role, or just a conversation about tech —
                  I'd love to hear from you. I typically respond within 24 hours.
                </p>

                <div className="contact-details">
                  <a href={`mailto:${personal.email}`} className="contact-detail-row">
                    <div className="contact-detail-icon">✉</div>
                    <div>
                      <p className="contact-detail-label">Email</p>
                      <p className="contact-detail-value">{personal.email}</p>
                    </div>
                  </a>
                  <div className="contact-detail-row">
                    <div className="contact-detail-icon">📍</div>
                    <div>
                      <p className="contact-detail-label">Location</p>
                      <p className="contact-detail-value">{personal.location}</p>
                    </div>
                  </div>
                </div>

                <div className="social-section">
                  <p className="social-heading">Find me on</p>
                  <div className="social-list">
                    {Object.entries(SOCIAL_ICONS).map(([key, data]) =>
                      social[key] ? (
                        <a
                          key={key}
                          href={social[key]}
                          target="_blank"
                          rel="noreferrer"
                          className="social-item"
                          style={{ '--social-color': data.color }}
                          aria-label={data.label}
                        >
                          <span className="social-item-icon">{data.icon}</span>
                          <span className="social-item-label">{data.label}</span>
                          <span className="social-item-arrow">↗</span>
                        </a>
                      ) : null
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="contact-form-wrap">
              {status === 'success' ? (
                <div className="form-success">
                  <div className="form-success-icon">✓</div>
                  <h3>Message sent!</h3>
                  <p>Thanks for reaching out. I'll get back to you shortly.</p>
                  <button className="btn-primary" onClick={() => setStatus('idle')}>
                    Send another
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="contact-form" noValidate>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="name">Name *</label>
                      <input
                        id="name" name="name" type="text"
                        placeholder="Your full name"
                        value={fields.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={touched.name && errors.name ? 'error' : ''}
                      />
                      {touched.name && errors.name && <span className="field-error">{errors.name}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="email">Email *</label>
                      <input
                        id="email" name="email" type="email"
                        placeholder="your@email.com"
                        value={fields.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={touched.email && errors.email ? 'error' : ''}
                      />
                      {touched.email && errors.email && <span className="field-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="subject">Subject</label>
                    <input
                      id="subject" name="subject" type="text"
                      placeholder="What's this about?"
                      value={fields.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message" name="message"
                      placeholder="Tell me about your project or just say hello..."
                      rows={6}
                      value={fields.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={touched.message && errors.message ? 'error' : ''}
                    />
                    {touched.message && errors.message && <span className="field-error">{errors.message}</span>}
                  </div>

                  {status === 'error' && (
                    <div className="form-error-banner">
                      Something went wrong. Please try emailing me directly at {personal.email}.
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-primary form-submit"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? (
                      <><span className="spinner" /> Sending…</>
                    ) : (
                      'Send Message ↗'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
