import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Ticket } from '../types';

interface IssueListProps {
  tickets: Ticket[];
  loading: boolean;
  onDelete: (id: string) => void;
  onCreateClick: () => void;
}

type StatusFilter = 'all' | 'active' | 'backlog';

const STATUS_LABELS: Record<Ticket['status'], string> = {
  backlog: 'Backlog',
  todo: 'Todo',
  in_progress: 'In Progress',
  done: 'Done',
  cancelled: 'Cancelled',
};

function groupTicketsByStatus(tickets: Ticket[]): Record<string, Ticket[]> {
  const groups: Record<string, Ticket[]> = {};
  tickets.forEach(ticket => {
    if (!groups[ticket.status]) {
      groups[ticket.status] = [];
    }
    groups[ticket.status].push(ticket);
  });
  return groups;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function IssueList({ tickets, loading, onDelete, onCreateClick }: IssueListProps) {
  const [activeTab, setActiveTab] = useState<StatusFilter>('all');

  const filteredTickets = tickets.filter(ticket => {
    if (activeTab === 'all') return true;
    if (activeTab === 'active') return ['todo', 'in_progress'].includes(ticket.status);
    if (activeTab === 'backlog') return ticket.status === 'backlog';
    return true;
  });

  const groupedTickets = groupTicketsByStatus(filteredTickets);
  const statusOrder = ['todo', 'in_progress', 'backlog', 'done', 'cancelled'];

  return (
    <>
      <div className="main-header">
        <div className="main-team-badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"></path>
          </svg>
        </div>
        <h1 className="main-title">Mcp-summit-nyc26</h1>
      </div>

      <div className="tabs-row">
        <button
          className={`tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All issues
        </button>
        <button
          className={`tab ${activeTab === 'active' ? 'active' : ''}`}
          onClick={() => setActiveTab('active')}
        >
          Active
        </button>
        <button
          className={`tab ${activeTab === 'backlog' ? 'active' : ''}`}
          onClick={() => setActiveTab('backlog')}
        >
          Backlog
        </button>
        <div className="filter-icons">
          <button className="icon-btn">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
            </svg>
          </button>
          <button className="icon-btn">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="21" x2="4" y2="14"></line>
              <line x1="4" y1="10" x2="4" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12" y2="3"></line>
              <line x1="20" y1="21" x2="20" y2="16"></line>
              <line x1="20" y1="12" x2="20" y2="3"></line>
            </svg>
          </button>
          <button className="icon-btn">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
          </button>
        </div>
      </div>

      <div className="issues-container">
        {loading ? (
          <div className="empty-state">
            <p>Loading issues...</p>
          </div>
        ) : filteredTickets.length === 0 ? (
          <div className="empty-state">
            <p>No issues found</p>
            <button className="create-issue-btn" onClick={onCreateClick}>
              Create an issue
            </button>
          </div>
        ) : (
          statusOrder.map(status => {
            const statusTickets = groupedTickets[status];
            if (!statusTickets || statusTickets.length === 0) return null;

            return (
              <div key={status}>
                <div className="group-header">
                  <svg className="collapse-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                  <div className={`status-circle ${status}`}></div>
                  <span className="group-title">{STATUS_LABELS[status as Ticket['status']]}</span>
                  <span className="group-count">{statusTickets.length}</span>
                  <button className="add-issue-btn" onClick={onCreateClick}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14M5 12h14"></path>
                    </svg>
                  </button>
                </div>

                {statusTickets.map(ticket => (
                  <Link to={`/issue/${ticket.identifier}`} className="issue-row" key={ticket.id}>
                    <div className="issue-checkbox" onClick={e => e.preventDefault()}></div>
                    <div className="issue-priority">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="1"></circle>
                        <circle cx="19" cy="12" r="1"></circle>
                        <circle cx="5" cy="12" r="1"></circle>
                      </svg>
                    </div>
                    <span className="issue-id">{ticket.identifier}</span>
                    <div className={`issue-status ${ticket.status}`}></div>
                    <span className="issue-title">{ticket.title}</span>
                    <span className="issue-date">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"></circle>
                      </svg>
                      {formatDate(ticket.created_at)}
                    </span>
                    <div className="issue-actions">
                      <button
                        className="issue-action-btn delete"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (confirm('Delete this issue?')) {
                            onDelete(ticket.id);
                          }
                        }}
                      >
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path>
                        </svg>
                      </button>
                    </div>
                  </Link>
                ))}
              </div>
            );
          })
        )}
      </div>

      <div className="bottom-bar">
        <button className="ask-linear-btn">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"></path>
          </svg>
          Ask Linear
        </button>
      </div>
    </>
  );
}
