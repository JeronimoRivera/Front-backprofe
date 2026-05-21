'use client';

import {useEffect, useMemo, useState} from 'react';
import {useRouter} from 'next/navigation';
import {api, normalizeError} from '@/api/client';
import {useAuth} from '@/context/AuthContext';
import {Button} from '@/components/Button';
import {Input} from '@/components/Input';
import {Select} from '@/components/Select';
import {Pagination} from '@/components/Pagination';
import {Alert} from '@/components/Alert';
import type {Meta, Ticket} from '@/lib/types';

export default function AdminPage() {
  const {user, loading} = useAuth();
  const router = useRouter();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [meta, setMeta] = useState<Meta>({total: 0, page: 1, pageSize: 20, totalPages: 1});
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [gameType, setGameType] = useState('');
  const [loadingTickets, setLoadingTickets] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
    if (!loading && user && user.role !== 'admin') {
      router.push('/dashboard');
    }
  }, [loading, user, router]);

  const fetchTickets = async () => {
    setLoadingTickets(true);
    setError('');

    try {
      const response = await api.get('/admin/tickets', {
        params: {
          page,
          pageSize: 20,
          q: query || undefined,
          status: status || undefined,
          gameType: gameType || undefined,
        },
      });
      setTickets(response.data.data ?? []);
      setMeta(response.data.meta ?? {total: 0, page: 1, pageSize: 20, totalPages: 1});
    } catch (err) {
      setError(normalizeError(err));
    } finally {
      setLoadingTickets(false);
    }
  };

  useEffect(() => {
    if (user && user.role === 'admin') {
      const timer = window.setTimeout(() => {
        fetchTickets();
      }, 250);
      return () => window.clearTimeout(timer);
    }
  }, [user, page, query, status, gameType]);

  const totals = useMemo(
    () => ({
      all: meta.total,
      pending: tickets.filter((ticket) => ticket.status === 'Pendiente').length,
      won: tickets.filter((ticket) => ticket.status === 'Ganado').length,
      lost: tickets.filter((ticket) => ticket.status === 'Perdido').length,
    }),
    [meta.total, tickets]
  );

  return (
    <main className="min-h-screen bg-zinc-950 py-10 text-zinc-200">
      <div className="container">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-zinc-500">Administración de boletas de la clase</p>
            <h1 className="text-3xl font-semibold text-zinc-100">Panel de Administrador</h1>
          </div>
          <Button variant="secondary" onClick={() => router.push('/dashboard')}>
            Volver al dashboard
          </Button>
        </div>

        <div className="grid gap-4 xl:grid-cols-4">
          <article className="card p-6">
            <p className="text-sm text-zinc-500">Total de boletas</p>
            <p className="mt-3 text-3xl font-semibold text-zinc-100">{totals.all}</p>
          </article>
          <article className="card p-6">
            <p className="text-sm text-zinc-500">Pendientes</p>
            <p className="mt-3 text-3xl font-semibold text-zinc-100">{totals.pending}</p>
          </article>
          <article className="card p-6">
            <p className="text-sm text-zinc-500">Ganadas</p>
            <p className="mt-3 text-3xl font-semibold text-zinc-100">{totals.won}</p>
          </article>
          <article className="card p-6">
            <p className="text-sm text-zinc-500">Perdidas</p>
            <p className="mt-3 text-3xl font-semibold text-zinc-100">{totals.lost}</p>
          </article>
        </div>

        <div className="mt-8 rounded-3xl border border-rose-800 bg-zinc-950 p-6 shadow-[0_0_0_1px_rgba(248,113,113,0.18)]">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold uppercase tracking-[0.08em] text-zinc-400">Buscar</label>
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Título, número, nombre o email"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold uppercase tracking-[0.08em] text-zinc-400">Estado</label>
              <Select value={status} onChange={(event) => setStatus(event.target.value)}>
                <option value="">Todos</option>
                <option value="Pendiente">Pendiente</option>
                <option value="Ganado">Ganado</option>
                <option value="Perdido">Perdido</option>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-semibold uppercase tracking-[0.08em] text-zinc-400">Tipo de juego</label>
              <Select value={gameType} onChange={(event) => setGameType(event.target.value)}>
                <option value="">Todos</option>
                <option value="Lotería">Lotería</option>
                <option value="Rifa">Rifa</option>
                <option value="Sorteo">Sorteo</option>
                <option value="Boleta">Boleta</option>
                <option value="Juego ocasional">Juego ocasional</option>
              </Select>
            </div>
          </div>
        </div>

        {error ? <Alert variant="error" className="mt-6">{error}</Alert> : null}

        <div className="mt-6 overflow-hidden rounded-3xl border border-rose-800 bg-zinc-950 shadow-[0_0_0_1px_rgba(248,113,113,0.18)]">
          <table className="min-w-full divide-y divide-zinc-800 text-left text-sm">
            <thead className="bg-zinc-950 text-zinc-400">
              <tr>
                <th className="px-4 py-4">Propietario</th>
                <th className="px-4 py-4">Sorteo</th>
                <th className="px-4 py-4">Estado</th>
                <th className="px-4 py-4">Juego</th>
                <th className="px-4 py-4">Fecha</th>
                <th className="px-4 py-4">Número</th>
                <th className="px-4 py-4">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 bg-zinc-950">
              {loadingTickets ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-zinc-500">
                    Cargando boletas de admin...
                  </td>
                </tr>
              ) : tickets.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-zinc-500">
                    No se encontraron boletas.
                  </td>
                </tr>
              ) : (
                tickets.map((ticket) => (
                  <tr key={ticket.id} className="transition-all duration-200 ease-in-out hover:bg-zinc-900">
                    <td className="px-4 py-4 text-zinc-100">
                      {ticket.owner?.name} <span className="text-zinc-500">({ticket.owner?.email})</span>
                    </td>
                    <td className="px-4 py-4 text-zinc-400">{ticket.title}</td>
                    <td className="px-4 py-4 text-zinc-400">{ticket.status}</td>
                    <td className="px-4 py-4 text-zinc-400">{ticket.gameType}</td>
                    <td className="px-4 py-4 text-zinc-400">{new Date(ticket.gameDate).toLocaleString()}</td>
                    <td className="px-4 py-4 text-zinc-400">{ticket.gameNumber ?? '—'}</td>
                    <td className="px-4 py-4 text-zinc-400">{ticket.amount ? `$${ticket.amount}` : '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <Pagination meta={meta} currentPage={page} onPageChange={(pageNumber) => setPage(pageNumber)} />
        </div>
      </div>
    </main>
  );
}
