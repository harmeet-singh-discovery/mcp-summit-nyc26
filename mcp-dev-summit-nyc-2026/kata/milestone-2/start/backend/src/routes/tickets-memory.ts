import { Router, Request, Response } from 'express';
import { memoryStore } from '../db/memory-store';
import { CreateTicketInput, UpdateTicketInput } from '../models/ticket';

const router = Router();

// GET all tickets
router.get('/', (_req: Request, res: Response) => {
  res.json(memoryStore.getAll());
});

// GET single ticket by ID
router.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const ticket = memoryStore.getById(id);
  if (!ticket) {
    res.status(404).json({ error: 'Ticket not found' });
    return;
  }
  res.json(ticket);
});

// POST create ticket
router.post('/', (req: Request, res: Response) => {
  const input: CreateTicketInput = req.body;
  const ticket = memoryStore.create(input);
  res.status(201).json(ticket);
});

// PUT update ticket
router.put('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const input: UpdateTicketInput = req.body;

  const ticket = memoryStore.update(id, input);
  if (!ticket) {
    res.status(404).json({ error: 'Ticket not found' });
    return;
  }
  res.json(ticket);
});

// DELETE ticket
router.delete('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const ticket = memoryStore.delete(id);
  if (!ticket) {
    res.status(404).json({ error: 'Ticket not found' });
    return;
  }
  res.json({ message: 'Ticket deleted', ticket });
});

export default router;
