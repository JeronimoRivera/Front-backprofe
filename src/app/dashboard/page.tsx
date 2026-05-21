'use client';

import {useEffect, useMemo, useState} from 'react';
import {useRouter} from 'next/navigation';
import {api, normalizeError} from '@/api/client';
import {useAuth} from '@/context/AuthContext';
import {Button} from '@/components/Button';
import {Pagination} from '@/components/Pagination';
import {TicketModal} from '@/components/TicketModal';
import {Alert} from '@/components/Alert';
import type {Meta, Ticket, TicketFormValues} from '@/lib/types';

export default function DashboardPage() {
  const {user, logout, loading} = useAuth();
  const router = useRouter();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [meta, setMeta] = useState<Meta>({total: 0, page: 1, pageSize: 20, totalPages: 1});
  const [page, setPage] = useState(1);
  const [loadingTickets, setLoadingTickets] = useState(false);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [loading, user, router]);

  const fetchTickets = async (pageToLoad = 1) => {
    setLoadingTickets(true);
    setError('');
    try {
      const response = await api.get('/tickets', {
        params: {page: pageToLoad, pageSize: 20},
      });
      setTickets(response.data.data ?? []);
      setMeta(response.data.meta ?? {total: 0, page: 1, pageSize: 20, totalPages: 1});
      setPage(response.data.meta?.page ?? pageToLoad);
    } catch (err) {
      setError(normalizeError(err));
    } finally {
      setLoadingTickets(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchTickets(page);
    }
  }, [user, page]);

  const metrics = useMemo(
    () => ({
      totalGames: meta.total,
      upcomingDraws: tickets.filter((ticket) => new Date(ticket.gameDate) > new Date()).length,
      pendingGames: tickets.filter((ticket) => ticket.status === 'Pendiente').length,
    }),
    [meta.total, tickets]
  );

  const openCreateModal = () => {
    setSelectedTicket(null);
    setModalOpen(true);
  };

  const openEditModal = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedTicket(null);
  };

  const handleSave = async (values: TicketFormValues) => {
    try {
      if (selectedTicket) {
        await api.put(`/tickets/${selectedTicket.id}`, values);
      } else {
        await api.post('/tickets', values);
      }
      await fetchTickets(page);
    } catch (err) {
      throw new Error(normalizeError(err));
    }
  };

  const handleDelete = async (ticketId: string) => {
    try {
      await api.delete(`/tickets/${ticketId}`);
      await fetchTickets(page);
    } catch (err) {
      throw new Error(normalizeError(err));
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 py-10 text-zinc-200">
      <div className="container">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-zinc-500">Bienvenido, {user?.name}</p>
            <h1 className="text-3xl font-semibold text-zinc-100">Dashboard de Boletas</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => router.push('/admin')}>
              Administrador
            </Button>
            <Button variant="ghost" onClick={logout}>
              Cerrar sesión
            </Button>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          <article className="card p-6">
            <p className="text-sm text-zinc-500">Cantidad de juegos</p>
            <p className="mt-3 text-3xl font-semibold text-zinc-100">{metrics.totalGames}</p>
          </article>
          <article className="card p-6">
            <p className="text-sm text-zinc-500">Próximos sorteos</p>
            <p className="mt-3 text-3xl font-semibold text-zinc-100">{metrics.upcomingDraws}</p>
          </article>
          <article className="card p-6">
            <p className="text-sm text-zinc-500">Juegos pendientes</p>
            <p className="mt-3 text-3xl font-semibold text-zinc-100">{metrics.pendingGames}</p>
          </article>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-semibold text-zinc-100">Mis tickets</h2>
          <Button onClick={openCreateModal}>Nueva boleta</Button>
        </div>

        {error ? <Alert variant="error" className="mt-6">{error}</Alert> : null}

        <div className="mt-6 overflow-hidden rounded-3xl border border-rose-800 bg-zinc-950 shadow-[0_0_0_1px_rgba(248,113,113,0.18)]">
          <table className="min-w-full divide-y divide-zinc-800 text-left text-sm">
            <thead className="bg-zinc-950 text-zinc-400">
              <tr>
                <th className="px-4 py-4">Sorteo</th>
                <th className="px-4 py-4">Juego</th>
                <th className="px-4 py-4">Fecha</th>
                <th className="px-4 py-4">Número</th>
                <th className="px-4 py-4">Lugar</th>
                <th className="px-4 py-4">Valor</th>
                <th className="px-4 py-4">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 bg-zinc-950">
              {loadingTickets ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-zinc-500">
                    Cargando tickets...
                  </td>
                </tr>
              ) : tickets.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-zinc-500">
                    No hay tickets registrados.
                  </td>
                </tr>
              ) : (
                tickets.map((ticket) => (
                  <tr key={ticket.id} className="transition-all duration-200 ease-in-out hover:bg-zinc-900">
                    <td className="px-4 py-4 text-zinc-100">{ticket.title}</td>
                    <td className="px-4 py-4 text-zinc-400">{ticket.gameType}</td>
                    <td className="px-4 py-4 text-zinc-400">{new Date(ticket.gameDate).toLocaleString()}</td>
                    <td className="px-4 py-4 text-zinc-400">{ticket.gameNumber ?? '—'}</td>
                    <td className="px-4 py-4 text-zinc-400">{ticket.place ?? '—'}</td>
                    <td className="px-4 py-4 text-zinc-400">{ticket.amount ? `$${ticket.amount}` : '—'}</td>
                    <td className="px-4 py-4">
                      <button
                        className="rounded-full border border-rose-800 bg-transparent px-3 py-1 text-sm text-rose-100 transition-all duration-200 ease-in-out hover:border-rose-600 hover:text-rose-200 active:translate-y-[1px]"
                        onClick={() => openEditModal(ticket)}
                      >
                        Editar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <Pagination meta={meta} currentPage={page} onPageChange={(newPage) => setPage(newPage)} />
        </div>
      </div>

      <TicketModal
        open={modalOpen}
        ticket={selectedTicket}
        onClose={closeModal}
        onSave={handleSave}
        onDelete={selectedTicket ? handleDelete : undefined}
        loading={loadingTickets}
      />
    </main>
  );
}
