import { redirect } from 'next/navigation';

// Root route just sends people to the login screen.
export default function RootPage() {
  redirect('/login');
}
