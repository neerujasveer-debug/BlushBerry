import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Skincare from './pages/Skincare';
import SkincareDetail from './pages/SkincareDetail';
import Haircare from './pages/Haircare';
import BodyCare from './pages/BodyCare';
import Eyecare from './pages/Eyecare';
import Health from './pages/Health';
import DiyHub from './pages/DiyHub';
import RoutinePlanner from './pages/RoutinePlanner';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-brand-cream flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/skincare" element={<Skincare />} />
            <Route path="/skincare/:id" element={<SkincareDetail />} />
            <Route path="/haircare" element={<Haircare />} />
            <Route path="/bodycare" element={<BodyCare />} />
            <Route path="/eyecare" element={<Eyecare />} />
            <Route path="/health" element={<Health />} />
            <Route path="/diy-remedies" element={<DiyHub />} />
            <Route path="/routine-planner" element={<RoutinePlanner />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
