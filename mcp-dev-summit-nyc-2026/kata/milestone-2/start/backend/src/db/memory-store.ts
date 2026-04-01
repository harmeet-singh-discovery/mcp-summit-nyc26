import { v4 as uuidv4 } from 'uuid';
import { Ticket } from '../models/ticket';

// In-memory storage for when Postgres is not available
let tickets: Ticket[] = [
  {
    id: uuidv4(),
    identifier: 'MCP-1',
    title: 'Get familiar with Linear',
    description: 'Learn the basics of Linear and how to navigate the interface.',
    status: 'todo',
    priority: 'none',
    assignee: null,
    labels: [],
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    id: uuidv4(),
    identifier: 'MCP-2',
    title: 'Set up your teams',
    description: 'Create and configure your team structure in Linear.',
    status: 'todo',
    priority: 'none',
    assignee: null,
    labels: [],
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    id: uuidv4(),
    identifier: 'MCP-3',
    title: 'Connect your tools',
    description: 'Integrations turn Linear into your source of truth around product development. Keep data in sync, and eliminate manual updates between tools.',
    status: 'todo',
    priority: 'none',
    assignee: null,
    labels: [],
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    id: uuidv4(),
    identifier: 'MCP-4',
    title: 'Import your data',
    description: 'Import existing issues and data from other project management tools.',
    status: 'todo',
    priority: 'none',
    assignee: null,
    labels: [],
    created_at: new Date(),
    updated_at: new Date(),
  },
];

let nextId = 5;

export const memoryStore = {
  getAll: () => tickets,

  getById: (id: string) => tickets.find(t => t.id === id || t.identifier === id),

  create: (input: Partial<Ticket>): Ticket => {
    const ticket: Ticket = {
      id: uuidv4(),
      identifier: `MCP-${nextId++}`,
      title: input.title || '',
      description: input.description || null,
      status: input.status || 'backlog',
      priority: input.priority || 'none',
      assignee: input.assignee || null,
      labels: input.labels || [],
      created_at: new Date(),
      updated_at: new Date(),
    };
    tickets.push(ticket);
    return ticket;
  },

  update: (id: string, input: Partial<Ticket>): Ticket | null => {
    const index = tickets.findIndex(t => t.id === id || t.identifier === id);
    if (index === -1) return null;

    tickets[index] = {
      ...tickets[index],
      ...input,
      updated_at: new Date(),
    };
    return tickets[index];
  },

  delete: (id: string): Ticket | null => {
    const index = tickets.findIndex(t => t.id === id || t.identifier === id);
    if (index === -1) return null;

    const [deleted] = tickets.splice(index, 1);
    return deleted;
  },
};
