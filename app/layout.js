import './globals.css';
import { SessionProvider } from '@/lib/SessionContext';
import ClientBootstrap from '@/components/ClientBootstrap';

export const metadata = {
  title: 'MK Trader Pro',
  description: 'Cloud-based algo trading platform — build, backtest, and deploy Pine Script strategies.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClientBootstrap />
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
