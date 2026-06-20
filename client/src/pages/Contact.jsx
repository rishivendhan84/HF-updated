import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm.jsx';

export default function Contact() {
  return (
    <div className="container section">
      <div className="section-head">
        <div>
          <span className="eyebrow">Get in touch</span>
          <h1>We'd love to help you plan</h1>
          <p>Have a question or need a hand finding the right vendor? Drop us a line.</p>
        </div>
      </div>

      <div className="contact">
        <div className="contact__info">
          <div className="contact__item"><span className="value__icon"><MapPin size={20} /></span><div><strong>Visit us</strong><p className="muted">12, Sterling Road, Nungambakkam, Chennai 600034</p></div></div>
          <div className="contact__item"><span className="value__icon"><Phone size={20} /></span><div><strong>Call</strong><p className="muted">+91 98400 00000</p></div></div>
          <div className="contact__item"><span className="value__icon"><Mail size={20} /></span><div><strong>Email</strong><p className="muted">hello@happy.example.com</p></div></div>
          <div className="contact__item"><span className="value__icon"><Clock size={20} /></span><div><strong>Hours</strong><p className="muted">Mon–Sat, 10am – 7pm IST</p></div></div>
        </div>

        <div className="contact__form card">
          <h3>Send us a message</h3>
          <EnquiryForm compact />
        </div>
      </div>
    </div>
  );
}
