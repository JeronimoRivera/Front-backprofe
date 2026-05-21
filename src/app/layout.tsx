import './globals.css';
import type {Metadata} from 'next';
import {AuthProvider} from '@/context/AuthContext';

export const metadata: Metadata = {
  title: 'Mi Boleta',
  description: 'Frontend de boletas con autenticación y paginación.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
