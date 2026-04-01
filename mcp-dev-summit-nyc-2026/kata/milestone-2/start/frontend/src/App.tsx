import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import IssueList from './components/IssueList';
import IssueDetail from './components/IssueDetail';
import CreateModal from './components/CreateModal';
import { Ticket } from './types';
import { fetchTickets, createTicket, deleteTicket, updateTicket } from './api';

function App() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      const data = await fetchTickets();
      setTickets(data);
    } catch (error) {
      console.error('Failed to load tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTicket = async (title: string, description: string, status: Ticket['status']) => {
    try {
      const newTicket = await createTicket({ title, description, status });
      setTickets([...tickets, newTicket]);
      setIsModalOpen(false);
    } catch (error) {
      console.error('Failed to create ticket:', error);
    }
  };

  const handleDeleteTicket = async (id: string) => {
    try {
      await deleteTicket(id);
      setTickets(tickets.filter(t => t.id !== id));
      navigate('/');
    } catch (error) {
      console.error('Failed to delete ticket:', error);
    }
  };

  const handleUpdateTicket = async (id: string, updates: Partial<Ticket>) => {
    try {
      const updated = await updateTicket(id, updates);
      setTickets(tickets.map(t => t.id === id ? updated : t));
      return updated;
    } catch (error) {
      console.error('Failed to update ticket:', error);
      throw error;
    }
  };

  return (
    <div className="app-container">
      <Sidebar onCreateClick={() => setIsModalOpen(true)} />
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <IssueList
                tickets={tickets}
                loading={loading}
                onDelete={handleDeleteTicket}
                onCreateClick={() => setIsModalOpen(true)}
              />
            }
          />
          <Route
            path="/issue/:id"
            element={
              <IssueDetail
                tickets={tickets}
                onDelete={handleDeleteTicket}
                onUpdate={handleUpdateTicket}
              />
            }
          />
        </Routes>
      </main>
      {isModalOpen && (
        <CreateModal
          onClose={() => setIsModalOpen(false)}
          onCreate={handleCreateTicket}
        />
      )}
    </div>
  );
}

export default App;
