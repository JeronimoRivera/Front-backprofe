export type Role = 'user' | 'admin';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type Meta = {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type ApiResponse<T> = {
  data: T;
  meta?: Meta;
};

export type ApiErrorResponse = {
  error: string;
};

export type AuthPayload = {
  name?: string;
  email: string;
  password: string;
};

export type Ticket = {
  id: string;
  title: string;
  gameType: 'Lotería' | 'Rifa' | 'Sorteo' | 'Boleta' | 'Juego ocasional';
  gameNumber?: string;
  gameDate: string;
  amount?: number;
  place?: string;
  status: 'Pendiente' | 'Ganado' | 'Perdido';
  notes?: string;
  owner?: {
    id: string;
    name: string;
    email: string;
  };
};

export type TicketFormValues = Omit<Ticket, 'id' | 'owner'>;
