import { useState } from 'react';
import { Send } from 'lucide-react';
import api from '../api/client.js';
import { useToast } from '../context/ToastContext.jsx';

const empty = { name: '', phone: '', email: '', eventDate: '', guestCount: '', message: '' };

export default function EnquiryForm({ vendor, compact = false, onSuccess }) {
  const [form, setForm] = useState(empty);
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error('Please add your name and phone number.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.createEnquiry({ vendorId: vendor?._id, ...form });
      toast.success(res.message || 'Enquiry sent!');
      setForm(empty);
      onSuccess?.();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="enquiry" onSubmit={submit}>
      {!compact && vendor && (
        <p className="enquiry__intro muted">
          Send an enquiry to <strong>{vendor.name}</strong>. They'll get back to you with
          availability and pricing.
        </p>
      )}
      <div className="field">
        <label htmlFor="eq-name">Your name *</label>
        <input id="eq-name" className="input" value={form.name} onChange={set('name')} placeholder="e.g. Priya" />
      </div>
      <div className="enquiry__row">
        <div className="field">
          <label htmlFor="eq-phone">Phone *</label>
          <input id="eq-phone" className="input" value={form.phone} onChange={set('phone')} placeholder="+91 ..." />
        </div>
        <div className="field">
          <label htmlFor="eq-email">Email</label>
          <input id="eq-email" type="email" className="input" value={form.email} onChange={set('email')} placeholder="you@email.com" />
        </div>
      </div>
      <div className="enquiry__row">
        <div className="field">
          <label htmlFor="eq-date">Event date</label>
          <input id="eq-date" type="date" className="input" value={form.eventDate} onChange={set('eventDate')} />
        </div>
        <div className="field">
          <label htmlFor="eq-guests">Guest count</label>
          <input id="eq-guests" type="number" min="0" className="input" value={form.guestCount} onChange={set('guestCount')} placeholder="e.g. 500" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="eq-msg">Message</label>
        <textarea id="eq-msg" className="textarea" value={form.message} onChange={set('message')} placeholder="Tell them a little about your wedding..." />
      </div>
      <button className="btn btn-primary btn-block" disabled={submitting}>
        <Send size={16} /> {submitting ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  );
}
