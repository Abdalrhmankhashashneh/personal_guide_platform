import { Routes, Route, Navigate } from 'react-router-dom';
import GuestLayout from './components/GuestLayout.jsx';
import AboutPage from './views/AboutPage.jsx';
import AvailableItinerariesPage from './views/AvailableItinerariesPage.jsx';
import LandingPage from './views/LandingPage.jsx';
import ItineraryPage from './views/ItineraryPage.jsx';

export default function App() {
  return (
    <GuestLayout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/itineraries" element={<AvailableItinerariesPage />} />
        <Route path="/itineraries/:itineraryId" element={<ItineraryPage />} />
        <Route path="/itinerary" element={<Navigate to="/itineraries/andalusia-5d" replace />} />
        <Route path="*" element={<Navigate to="/itineraries" replace />} />
      </Routes>
    </GuestLayout>
  );
}
