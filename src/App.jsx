import { Routes, Route, Navigate } from 'react-router-dom';
import GuestLayout from './components/GuestLayout';
import { useAuth } from './context/AuthContext';
import AdminDashboardPage from './views/AdminDashboardPage';
import AdminItinerariesPage from './views/AdminItinerariesPage';
import AdminPagesPage from './views/AdminPagesPage';
import AboutPage from './views/AboutPage';
import AvailableItinerariesPage from './views/AvailableItinerariesPage';
import ItineraryBuilderPage from './views/ItineraryBuilderPage';
import LandingPage from './views/LandingPage';
import LoginPage from './views/LoginPage';
import ItineraryPage from './views/ItineraryPage';
import PageContentEditorPage from './views/PageContentEditorPage';

export default function App() {
  return (
    <GuestLayout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/builder" element={<Navigate to="/admin/itineraries/new" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<ProtectedRoute><AdminDashboardPage /></ProtectedRoute>} />
        <Route path="/admin/itineraries" element={<ProtectedRoute><AdminItinerariesPage /></ProtectedRoute>} />
        <Route path="/admin/itineraries/new" element={<ProtectedRoute><ItineraryBuilderPage /></ProtectedRoute>} />
        <Route path="/admin/itineraries/:slug/edit" element={<ProtectedRoute><ItineraryBuilderPage /></ProtectedRoute>} />
        <Route path="/admin/pages" element={<ProtectedRoute><AdminPagesPage /></ProtectedRoute>} />
        <Route path="/admin/pages/:pageKey/edit" element={<ProtectedRoute><PageContentEditorPage /></ProtectedRoute>} />
        <Route path="/itineraries" element={<AvailableItinerariesPage />} />
        <Route path="/itineraries/:itineraryId" element={<ItineraryPage />} />
        <Route path="/itinerary" element={<Navigate to="/itineraries/andalusia-5d" replace />} />
        <Route path="*" element={<Navigate to="/itineraries" replace />} />
      </Routes>
    </GuestLayout>
  );
}

function ProtectedRoute({ children }) {
  const { isAuthenticated, status } = useAuth();

  if (status === 'loading') {
    return (
      <div className="road-sky min-h-[calc(100vh-4rem)] px-4 py-12">
        <div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-6 text-center shadow-card">
          <i className="pi pi-spin pi-spinner text-2xl text-primary" />
          <div className="mt-3 font-semibold">Checking admin session</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
