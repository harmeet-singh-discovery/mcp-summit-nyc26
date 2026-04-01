import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Ticket } from '../types';

interface IssueDetailProps {
  tickets: Ticket[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Ticket>) => Promise<Ticket>;
}

const STATUS_LABELS: Record<Ticket['status'], string> = {
  backlog: 'Backlog',
  todo: 'Todo',
  in_progress: 'In Progress',
  done: 'Done',
  cancelled: 'Cancelled',
};

const STATUSES: Ticket['status'][] = ['backlog', 'todo', 'in_progress', 'done', 'cancelled'];

export default function IssueDetail({ tickets, onDelete, onUpdate }: IssueDetailProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const ticket = tickets.find(t => t.identifier === id || t.id === id);

  if (!ticket) {
    return (
      <div className="issue-content">
        <button className="back-btn" onClick={() => navigate('/')}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          Back to issues
        </button>
        <div className="empty-state">
          <p>Issue not found</p>
        </div>
      </div>
    );
  }

  const handleStatusChange = async (newStatus: Ticket['status']) => {
    await onUpdate(ticket.id, { status: newStatus });
    setShowStatusDropdown(false);
  };

  return (
    <div className="issue-detail-container">
      <div className="issue-content">
        <button className="back-btn" onClick={() => navigate('/')}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          Back to issues
        </button>

        <div className="issue-header">
          <span className="issue-id-badge">{ticket.identifier}</span>
          <span style={{ color: '#ccc' }}>{ticket.title}</span>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#ccc" strokeWidth="2" style={{ marginLeft: 'auto' }}>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#ccc" strokeWidth="2">
            <circle cx="12" cy="12" r="1"></circle>
            <circle cx="19" cy="12" r="1"></circle>
            <circle cx="5" cy="12" r="1"></circle>
          </svg>
        </div>

        <h1 className="issue-detail-title">{ticket.title}</h1>

        <p className="issue-description">
          {ticket.description || 'No description provided.'}
        </p>

        <button
          className="issue-action-btn delete"
          style={{ marginTop: '32px' }}
          onClick={() => {
            if (confirm('Delete this issue?')) {
              onDelete(ticket.id);
            }
          }}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path>
          </svg>
          Delete issue
        </button>
      </div>

      <div className="properties-sidebar">
        <div className="properties-header">
          <span className="properties-title">Properties</span>
        </div>

        <div className="property-group">
          <div className="property-row" style={{ position: 'relative' }} onClick={() => setShowStatusDropdown(!showStatusDropdown)}>
            <div className={`status-dot ${ticket.status}`}></div>
            <span className="property-label">{STATUS_LABELS[ticket.status]}</span>
            {showStatusDropdown && (
              <div className="status-dropdown" onClick={e => e.stopPropagation()}>
                {STATUSES.map(status => (
                  <div
                    key={status}
                    className="status-option"
                    onClick={() => handleStatusChange(status)}
                  >
                    <div className={`status-circle ${status}`} style={{ width: 12, height: 12 }}></div>
                    {STATUS_LABELS[status]}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="property-row">
            <div className="property-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="1"></circle>
                <circle cx="19" cy="12" r="1"></circle>
                <circle cx="5" cy="12" r="1"></circle>
              </svg>
            </div>
            <span className="property-label">Set priority</span>
          </div>
          <div className="property-row">
            <div className="property-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <span className="property-label">Assign</span>
          </div>
        </div>

        <div className="property-group">
          <div className="property-section-title">
            Labels
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
          <button className="add-label-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
            </svg>
            Add label
          </button>
        </div>

        <div className="property-group">
          <div className="property-section-title">
            Project
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
          <button className="add-label-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="16"></line>
              <line x1="8" y1="12" x2="16" y2="12"></line>
            </svg>
            Add to project
          </button>
        </div>
      </div>
    </div>
  );
}
