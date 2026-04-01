import { Router, Request, Response } from 'express';
import pool from '../db/pool';
import { CreateTicketInput, UpdateTicketInput, Ticket } from '../models/ticket';

const router = Router();

// Get next identifier number
async function getNextIdentifier(): Promise<string> {
  const result = await pool.query(
    "SELECT identifier FROM tickets ORDER BY created_at DESC LIMIT 1"
  );
  if (result.rows.length === 0) {
    return 'MCP-1';
  }
  const lastId = result.rows[0].identifier;
  const num = parseInt(lastId.split('-')[1]) + 1;
  return `MCP-${num}`;
}

// GET all tickets
router.get('/', async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM tickets ORDER BY created_at ASC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching tickets:', error);
    res.status(500).json({ error: 'Failed to fetch tickets' });
  }
});

// GET single ticket by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT * FROM tickets WHERE id = $1 OR identifier = $1',
      [id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Ticket not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching ticket:', error);
    res.status(500).json({ error: 'Failed to fetch ticket' });
  }
});

// POST create ticket
router.post('/', async (req: Request, res: Response) => {
  try {
    const input: CreateTicketInput = req.body;
    const identifier = await getNextIdentifier();

    const result = await pool.query(
      `INSERT INTO tickets (identifier, title, description, status, priority, assignee, labels)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        identifier,
        input.title,
        input.description || null,
        input.status || 'backlog',
        input.priority || 'none',
        input.assignee || null,
        input.labels || [],
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating ticket:', error);
    res.status(500).json({ error: 'Failed to create ticket' });
  }
});

// PUT update ticket
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const input: UpdateTicketInput = req.body;

    // Build dynamic update query
    const updates: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (input.title !== undefined) {
      updates.push(`title = $${paramCount++}`);
      values.push(input.title);
    }
    if (input.description !== undefined) {
      updates.push(`description = $${paramCount++}`);
      values.push(input.description);
    }
    if (input.status !== undefined) {
      updates.push(`status = $${paramCount++}`);
      values.push(input.status);
    }
    if (input.priority !== undefined) {
      updates.push(`priority = $${paramCount++}`);
      values.push(input.priority);
    }
    if (input.assignee !== undefined) {
      updates.push(`assignee = $${paramCount++}`);
      values.push(input.assignee);
    }
    if (input.labels !== undefined) {
      updates.push(`labels = $${paramCount++}`);
      values.push(input.labels);
    }

    if (updates.length === 0) {
      res.status(400).json({ error: 'No fields to update' });
      return;
    }

    updates.push(`updated_at = NOW()`);
    values.push(id);

    const result = await pool.query(
      `UPDATE tickets SET ${updates.join(', ')} WHERE id = $${paramCount} OR identifier = $${paramCount} RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Ticket not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating ticket:', error);
    res.status(500).json({ error: 'Failed to update ticket' });
  }
});

// DELETE ticket
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'DELETE FROM tickets WHERE id = $1 OR identifier = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Ticket not found' });
      return;
    }
    res.json({ message: 'Ticket deleted', ticket: result.rows[0] });
  } catch (error) {
    console.error('Error deleting ticket:', error);
    res.status(500).json({ error: 'Failed to delete ticket' });
  }
});

export default router;
