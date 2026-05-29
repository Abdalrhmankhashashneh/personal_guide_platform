import GuestTopbar from './GuestTopbar.jsx';

export default function GuestLayout({ children }) {
  return (
    <div className="min-h-screen bg-bg text-text">
      <GuestTopbar />
      <main className="min-w-0">{children}</main>
    </div>
  );
}
