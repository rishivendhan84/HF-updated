import { SearchX } from 'lucide-react';

export default function EmptyState({ title = 'Nothing here yet', message, icon: Icon = SearchX, action }) {
  return (
    <div className="empty">
      <div className="empty__icon">
        <Icon size={28} />
      </div>
      <h3>{title}</h3>
      {message && <p className="muted">{message}</p>}
      {action}
    </div>
  );
}
