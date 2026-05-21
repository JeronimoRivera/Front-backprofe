'use client';

import {useState, type FormEvent} from 'react';
import Link from 'next/link';
import {useAuth} from '@/context/AuthContext';
import {Button} from '@/components/Button';
import {Input} from '@/components/Input';
import {Alert} from '@/components/Alert';

export default function RegisterPage() {
  const {register} = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    setLoading(true);
    try {
      await register({name, email, password});
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al registrarse.');
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 py-16 text-zinc-200">
      <div className="container">
        <div className="mx-auto max-w-xl rounded-[2rem] border border-rose-800 bg-black/70 p-10 shadow-[0_0_0_1px_rgba(248,113,113,0.18)]">
          <div className="space-y-3 border-b border-rose-800 pb-6">
            <h1 className="text-3xl font-semibold text-zinc-100">Crear cuenta</h1>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            {error ? <Alert variant="error">{error}</Alert> : null}
            <label className="block space-y-2 text-sm font-semibold uppercase tracking-[0.08em] text-zinc-400">
              Nombre completo
              <Input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Tu nombre"
              />
            </label>
            <label className="block space-y-2 text-sm font-semibold uppercase tracking-[0.08em] text-zinc-400">
              Email
              <Input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="hola@ejemplo.com"
              />
            </label>
            <label className="block space-y-2 text-sm font-semibold uppercase tracking-[0.08em] text-zinc-400">
              Contraseña
              <Input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
              />
            </label>
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? 'Registrando...' : 'Registrarse'}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-zinc-500">
            ¿Ya tienes cuenta?{' '}
            <Link href="/login" className="font-semibold text-rose-400 hover:text-rose-300">
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
