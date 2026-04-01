import { useState } from 'react';
import { Ticket } from '../types';

interface CreateModalProps {
  onClose: () => void;
  onCreate: (title: string, description: string, status: Ticket['status']) => void;
}

const STATUSES: { value: Ticket['status']; label: string }[] = [
  { value: 'backlog', label: 'Backlog' },
  { value: 'todo', label: 'Todo' },
  { value: 'in_progress', label: 'In Progress' },
];

export default function CreateModal({ onClose, onCreate }: CreateModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<Ticket['status']>('backlog');
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [createMore, setCreateMore] = useState(false);

  const handleSubmit = () => {
    if (!title.trim()) return;
    onCreate(title.trim(), description.trim(), status);
    if (createMore) {
      setTitle('');
      setDescription('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.metaKey) {
      handleSubmit();
    }
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} onKeyDown={handleKeyDown}>
        <div className="modal-header">
          <div className="modal-team">
            <div className="modal-team-icon"></div>
            <span>MCP</span>
          </div>
          <span className="modal-breadcrumb">›</span>
          <span className="modal-title">New issue</span>
          <div className="modal-actions">
            <button className="modal-action-btn">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 3 21 3 21 9"></polyline>
                <polyline points="9 21 3 21 3 15"></polyline>
                <line x1="21" y1="3" x2="14" y2="10"></line>
                <line x1="3" y1="21" x2="10" y2="14"></line>
              </svg>
            </button>
            <button className="modal-action-btn" onClick={onClose}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        <div className="modal-body">
          <input
            type="text"
            className="title-input"
            placeholder="Issue title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            autoFocus
          />
          <textarea
            className="description-input"
            placeholder="Add description..."
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>

        <div className="modal-properties">
          <div style={{ position: 'relative' }}>
            <button
              className="property-btn status"
              onClick={() => setShowStatusDropdown(!showStatusDropdown)}
            >
              <div className="status-circle-small"></div>
              {STATUSES.find(s => s.value === status)?.label}
            </button>
            {showStatusDropdown && (
              <div className="status-dropdown">
                {STATUSES.map(s => (
                  <div
                    key={s.value}
                    className="status-option"
                    onClick={() => {
                      setStatus(s.value);
                      setShowStatusDropdown(false);
                    }}
                  >
                    <div className={`status-circle ${s.value}`} style={{ width: 12, height: 12 }}></div>
                    {s.label}
                  </div>
                ))}
              </div>
            )}
          </div>
          <button className="property-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="1"></circle>
              <circle cx="19" cy="12" r="1"></circle>
              <circle cx="5" cy="12" r="1"></circle>
            </svg>
            Priority
          </button>
          <button className="property-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            Assignee
          </button>
          <button className="property-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"></path>
              <line x1="7" y1="7" x2="7.01" y2="7"></line>
            </svg>
            Labels
          </button>
          <button className="property-btn" style={{ padding: '6px 8px' }}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="1"></circle>
              <circle cx="19" cy="12" r="1"></circle>
              <circle cx="5" cy="12" r="1"></circle>
            </svg>
          </button>
        </div>

        <div className="modal-footer">
          <button className="attach-btn">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"></path>
            </svg>
          </button>
          <div className="footer-right">
            <div className="create-more" onClick={() => setCreateMore(!createMore)}>
              <div className={`checkbox-toggle ${createMore ? 'active' : ''}`}></div>
              Create more
            </div>
            <button
              className="create-issue-btn"
              onClick={handleSubmit}
              disabled={!title.trim()}
            >
              Create issue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
