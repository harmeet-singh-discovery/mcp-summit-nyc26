import pool from './pool';

const migrate = async () => {
  const client = await pool.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS tickets (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        identifier VARCHAR(20) NOT NULL,
        title VARCHAR(500) NOT NULL,
        description TEXT,
        status VARCHAR(50) NOT NULL DEFAULT 'backlog',
        priority VARCHAR(20) DEFAULT 'none',
        assignee VARCHAR(255),
        labels TEXT[],
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(status);
      CREATE INDEX IF NOT EXISTS idx_tickets_identifier ON tickets(identifier);
    `);

    // Insert sample data if table is empty
    const { rows } = await client.query('SELECT COUNT(*) FROM tickets');
    if (parseInt(rows[0].count) === 0) {
      await client.query(`
        INSERT INTO tickets (identifier, title, description, status) VALUES
        ('MCP-1', 'Get familiar with Linear', 'Learn the basics of Linear and how to navigate the interface.', 'todo'),
        ('MCP-2', 'Set up your teams', 'Create and configure your team structure in Linear.', 'todo'),
        ('MCP-3', 'Connect your tools', 'Integrations turn Linear into your source of truth around product development. Keep data in sync, and eliminate manual updates between tools.', 'todo'),
        ('MCP-4', 'Import your data', 'Import existing issues and data from other project management tools.', 'todo');
      `);
      console.log('Sample data inserted');
    }

    console.log('Migration completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  } finally {
    client.release();
  }

  await pool.end();
};

migrate().catch(console.error);
