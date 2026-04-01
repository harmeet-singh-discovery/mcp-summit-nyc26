export interface Ticket {
  id: string;
  identifier: string;
  title: string;
  description: string | null;
  status: 'backlog' | 'todo' | 'in_progress' | 'done' | 'cancelled';
  priority: 'none' | 'low' | 'medium' | 'high' | 'urgent';
  assignee: string | null;
  labels: string[];
  created_at: string;
  updated_at: string;
}

export interface CreateTicketInput {
  title: string;
  description?: string;
  status?: Ticket['status'];
  priority?: Ticket['priority'];
  assignee?: string;
  labels?: string[];
}

export interface UpdateTicketInput {
  title?: string;
  description?: string;
  status?: Ticket['status'];
  priority?: Ticket['priority'];
  assignee?: string;
  labels?: string[];
}
