import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AssetImage } from './AssetImage';
import { Icon } from './Icon';
import { assetMapping } from '../data/portfolioData';

export const Contact = () => {
  const { content } = useLanguage();
  const { contact } = content;
  const [formMsg, setFormMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');

    // Trigger direct mailto link pre-filled with sender details
    const mailtoUrl = `mailto:vinhqpham25@gmail.com?subject=${encodeURIComponent(subject || 'Liên hệ từ Website Portfolio')}&body=${encodeURIComponent(`Họ và tên: ${name}\nEmail liên hệ: ${email}\n\nNội dung tin nhắn:\n${message}`)}`;
    window.location.href = mailtoUrl;

    setFormMsg(contact.form.successMessage);
  };

  const { info } = contact;

  return (
    <section className="section-frame contact-section" id="contact" aria-labelledby="contact-title">
      <div className="section-title-row">
        <span className="section-kicker" aria-hidden="true" />
        <h2 id="contact-title">{contact.title}</h2>
      </div>

      <div className="contact-grid">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            <span>{contact.form.namePlaceholder}</span>
            <input name="name" placeholder={contact.form.namePlaceholder} autoComplete="name" required />
          </label>
          <label>
            <span>{contact.form.emailPlaceholder}</span>
            <input name="email" type="email" placeholder={contact.form.emailPlaceholder} autoComplete="email" required />
          </label>
          <label className="full">
            <span>{contact.form.subjectPlaceholder}</span>
            <input name="subject" placeholder={contact.form.subjectPlaceholder} required />
          </label>
          <label className="full">
            <span>{contact.form.messagePlaceholder}</span>
            <textarea name="message" placeholder={contact.form.messagePlaceholder} rows={5} required />
          </label>
          <button className="button button-primary full" type="submit">
            {contact.form.submitLabel}
            <Icon name="send" size={18} />
          </button>
          {formMsg ? <p className="form-message" role="status">{formMsg}</p> : null}
        </form>

        <address className="contact-card">
          <a href={`mailto:${info.email}`}>
            <Icon name="mail" size={18} />
            {info.email}
          </a>
          <a href={`tel:${info.phone.replaceAll(' ', '')}`}>
            <Icon name="phone" size={18} />
            {info.phone}
          </a>
          <span>
            <Icon name="location" size={18} />
            {info.location}
          </span>
          <a href={`https://${info.linkedin}`} target="_blank" rel="noopener noreferrer" aria-label="Visit LinkedIn profile">
            <Icon name="linkedin" size={18} />
            {info.linkedin}
          </a>
          <span>
            <span className="status-dot" />
            {info.availability}
          </span>
          <div className="social-row">
            <a href={`https://${info.linkedin}`} aria-label="Visit LinkedIn profile" target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" size={20} />
            </a>
            <a href="https://github.com/PhQuangVinh2005" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={20} />
            </a>
            <a href={`mailto:${info.email}`} aria-label="Email">
              <Icon name="mail" size={20} />
            </a>
          </div>
        </address>

        <div className="satellite-visual" role="img" aria-label="Satellite dish contact visual">
          <div className="radar-ring ring-a" />
          <div className="radar-ring ring-b" />
          <AssetImage
            assetName={assetMapping.contactSatellite}
            alt="Satellite dish contact visual"
            className="satellite-image"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
