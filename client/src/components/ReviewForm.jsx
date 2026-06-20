import { useState } from 'react';
import { Star } from 'lucide-react';
import api from '../api/client.js';
import { useToast } from '../context/ToastContext.jsx';

export default function ReviewForm({ vendorId, onAdded }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [authorName, setAuthorName] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();

  const submit = async (e) => {
    e.preventDefault();
    if (!rating) return toast.error('Please pick a star rating.');
    if (!authorName.trim() || !body.trim()) return toast.error('Add your name and a few words.');
    setSubmitting(true);
    try {
      const review = await api.createReview({ vendorId, authorName, rating, title, body });
      toast.success('Thanks for your review!');
      setRating(0);
      setAuthorName('');
      setTitle('');
      setBody('');
      onAdded?.(review);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="reviewform card" onSubmit={submit}>
      <h3>Write a review</h3>
      <div className="reviewform__stars">
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            type="button"
            key={i}
            className="reviewform__star"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(0)}
            onClick={() => setRating(i)}
            aria-label={`${i} star`}
          >
            <Star size={26} fill={i <= (hover || rating) ? 'currentColor' : 'none'} className={i <= (hover || rating) ? 'star--on' : ''} />
          </button>
        ))}
      </div>
      <div className="enquiry__row">
        <div className="field">
          <label>Your name</label>
          <input className="input" value={authorName} onChange={(e) => setAuthorName(e.target.value)} placeholder="e.g. Aishwarya" />
        </div>
        <div className="field">
          <label>Title (optional)</label>
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Made our day perfect" />
        </div>
      </div>
      <div className="field">
        <label>Your experience</label>
        <textarea className="textarea" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Share how it went…" />
      </div>
      <button className="btn btn-primary" disabled={submitting}>{submitting ? 'Posting…' : 'Post review'}</button>
    </form>
  );
}
