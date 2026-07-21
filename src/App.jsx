import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import { PlaySchool, DevelopmentCenter, Health } from './pages/ProjectDetail';
import Partners from './pages/Partners';
import Reports from './pages/Reports';
import Donate from './pages/Donate';
import Support from './pages/Support';

/* Scroll to top on route change */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

/* Page transition wrapper */
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.25 } },
};

function AnimatedPage({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AnimatedPage><Home /></AnimatedPage>} />
        <Route path="/about" element={<AnimatedPage><About /></AnimatedPage>} />
        <Route path="/projects" element={<AnimatedPage><Projects /></AnimatedPage>} />
        <Route path="/projects/play-school" element={<AnimatedPage><PlaySchool /></AnimatedPage>} />
        <Route path="/projects/development-center" element={<AnimatedPage><DevelopmentCenter /></AnimatedPage>} />
        <Route path="/projects/health" element={<AnimatedPage><Health /></AnimatedPage>} />
        <Route path="/partners" element={<AnimatedPage><Partners /></AnimatedPage>} />
        <Route path="/reports" element={<AnimatedPage><Reports /></AnimatedPage>} />
        <Route path="/donate" element={<AnimatedPage><Donate /></AnimatedPage>} />
        <Route path="/support" element={<AnimatedPage><Support /></AnimatedPage>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <SmoothScroll>
        <ScrollToTop />
        <Navbar />
        <main style={{ minHeight: '100vh' }}>
          <AppRoutes />
        </main>
        <Footer />
      </SmoothScroll>
    </Router>
  );
}
