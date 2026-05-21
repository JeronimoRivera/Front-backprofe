'use client';

import {useEffect, useState} from 'react';
import type {Ticket, TicketFormValues} from '@/lib/types';
import {Button} from './Button';
import {Input} from './Input';
import {Select} from './Select';
import {Alert} from './Alert';

const gameTypes = ['Lotería', 'Rifa', 'Sorteo', 'Boleta', 'Juego ocasional'] as const;
const statuses = ['Pendiente', 'Ganado', 'Perdido'] as const;

type Props = {
  open: boolean;
  ticket?: Ticket | null;
  onClose: () => void;
  onSave: (values: TicketFormValues) => Promise<void>;
  onDelete?: (ticketId: string) => Promise<void>;
  loading?: boolean;
};

function normalizeDateValue(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const offset = date.getTimezoneOffset();
  const localDate = new Date(date.getTime() - offset * 60_000);
  return localDate.toISOString().slice(0, 16);
}

export function TicketModal({open, ticket, onClose, onSave, onDelete, loading = false}: Props) {
  const [formValues, setFormValues] = useState<TicketFormValues>({
    title: '',
    gameType: 'Lotería',
    gameNumber: '',
    gameDate: new Date().toISOString(),
    amount: undefined,
    place: '',
    status: 'Pendiente',
    notes: '',
  });
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!ticket) {
      setFormValues((current) => ({
        ...current,
        title: '',
        gameType: 'Lotería',
        gameNumber: '',
        gameDate: new Date().toISOString(),
        amount: undefined,
        place: '',
        status: 'Pendiente',
        notes: '',
      }));
      setError('');
      return;
    }

    setFormValues({
      title: ticket.title,
      gameType: ticket.gameType,
      gameNumber: ticket.gameNumber ?? '',
      gameDate: normalizeDateValue(ticket.gameDate),
      amount: ticket.amount,
      place: ticket.place ?? '',
      status: ticket.status,
      notes: ticket.notes ?? '',
    });
    setError('');
  }, [ticket]);

  if (!open) {
    return null;
  }

  const handleChange = (field: keyof TicketFormValues, value: string) => {
    setFormValues((current) => ({
      ...current,
      [field]: field === 'amount' ? (value ? parseFloat(value) : undefined) : value,
    }));
  };

  const handleSubmit = async () => {
    if (!formValues.title.trim()) {
      setError('El nombre del sorteo es obligatorio.');
      return;
    }
    if (!formValues.gameDate) {
      setError('La fecha del sorteo es obligatoria.');
      return;
    }

    setError('');
    try {
      await onSave({
        ...formValues,
        gameDate: new Date(formValues.gameDate).toISOString(),
        amount: formValues.amount !== undefined ? parseFloat(String(formValues.amount)) : undefined,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar la boleta.');
    }
  };

  const handleDelete = async () => {
    if (!ticket || !onDelete) return;
    const confirmed = window.confirm('¿Seguro que deseas eliminar esta boleta?');
    if (!confirmed) return;

    try {
      await onDelete(ticket.id);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar la boleta.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8">
      <div className="w-full max-w-3xl overflow-hidden rounded-3xl bg-zinc-950 border border-rose-800 shadow-2xl">
        <div className="flex items-center justify-between border-b border-rose-800 px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold text-zinc-100">{ticket ? 'Editar boleta' : 'Nueva boleta'}</h2>
            <p className="text-sm text-zinc-500">Completa la información del ticket para guardarlo.</p>
          </div>
          <button className="text-zinc-400 transition hover:text-zinc-100 active:translate-y-[1px]" onClick={onClose}>
            Cerrar
          </button>
        </div>
        <div className="space-y-5 p-6">
          {error ? <Alert variant="error">{error}</Alert> : null}
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm text-zinc-300" htmlFor="title">
              Nombre del sorteo
              <Input
                id="title"
                name="title"
                value={formValues.title}
                onChange={(event) => handleChange('title', event.target.value)}
                placeholder="Ej: Sorteo Año Nuevo"
              />
            </label>
            <label className="space-y-2 text-sm text-zinc-300" htmlFor="gameType">
              Tipo de juego
              <Select
                id="gameType"
                name="gameType"
                value={formValues.gameType}
                onChange={(event) => handleChange('gameType', event.target.value)}
              >
                {gameTypes.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            </label>
            <label className="space-y-2 text-sm text-zinc-300" htmlFor="gameDate">
              Fecha del sorteo
              <Input
                id="gameDate"
                name="gameDate"
                type="datetime-local"
                value={normalizeDateValue(formValues.gameDate)}
                onChange={(event) => handleChange('gameDate', event.target.value)}
              />
            </label>
            <label className="space-y-2 text-sm text-zinc-300" htmlFor="status">
              Estado
              <Select
                value={formValues.status}
                onChange={(event) => handleChange('status', event.target.value)}
              >
                {statuses.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            </label>
            <label className="space-y-2 text-sm text-zinc-300" htmlFor="gameNumber">
              Número jugado
              <Input
                id="gameNumber"
                name="gameNumber"
                value={formValues.gameNumber ?? ''}
                onChange={(event) => handleChange('gameNumber', event.target.value)}
                placeholder="Opcional"
              />
            </label>
            <label className="space-y-2 text-sm text-zinc-300" htmlFor="amount">
              Valor apostado
              <Input
                id="amount"
                name="amount"
                type="number"
                step="0.01"
                value={formValues.amount ?? ''}
                onChange={(event) => handleChange('amount', event.target.value)}
                placeholder="Opcional"
              />
            </label>
            <label className="space-y-2 text-sm text-zinc-300 md:col-span-2" htmlFor="place">
              Lugar de compra
              <Input
                id="place"
                name="place"
                value={formValues.place ?? ''}
                onChange={(event) => handleChange('place', event.target.value)}
                placeholder="Opcional"
              />
            </label>
            <label className="space-y-2 text-sm text-zinc-300 md:col-span-2">
              Notas
              <textarea
                id="notes"
                name="notes"
                rows={4}
                className="w-full bg-transparent px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 border-0 border-b border-rose-800 focus:border-rose-600 focus:outline-none"
                value={formValues.notes ?? ''}
                onChange={(event) => handleChange('notes', event.target.value)}
                placeholder="Opcional"
              />
            </label>
          </div>
          <div className="flex flex-col gap-3 border-t border-rose-800 pt-4 sm:flex-row sm:justify-between">
            {ticket && onDelete ? (
              <Button variant="danger" className="w-full sm:w-auto" onClick={handleDelete} disabled={loading}>
                Eliminar
              </Button>
            ) : (
              <div />
            )}
            <div className="flex flex-wrap gap-3 sm:justify-end">
              <Button variant="secondary" className="w-full sm:w-auto" onClick={onClose} type="button">
                Cancelar
              </Button>
              <Button className="w-full sm:w-auto" onClick={handleSubmit} type="button" disabled={loading}>
                {ticket ? 'Guardar cambios' : 'Crear boleta'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
