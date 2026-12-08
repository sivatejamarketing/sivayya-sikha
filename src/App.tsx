import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Sculptures from './pages/Sculptures';
import SculptureDetail from './pages/SculptureDetail';
import Gallery3D from './pages/Gallery3D';
import Videos from './pages/Videos';
import Works from './pages/Works';
import WorkDetail from './pages/WorkDetail';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="bg-[#171717] text-[#F2EEE5] pt-36 pb-28 px-6 min-h-[75vh] flex flex-col items-center justify-center text-center">
      <p className="text-xs tracking-[0.24em] uppercase text-[#B69A70]">404 · Page Not Found</p>
      <h1 className="mt-3 font-serif text-5xl text-[#FFFFFF]">Gallery Room Not Found</h1>
      <p className="mt-4 text-sm text-[#F2EEE5]/70 max-w-md leading-relaxed">
        The page you requested could not be found in the ALA sculpture archive.
      </p>
      <Link
        to="/"
        className="mt-8 px-8 py-3.5 bg-[#B69A70] text-[#171717] text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#CBB38C] transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#171717] text-[#F2EEE5]">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/sculptures" element={<Sculptures />} />
            <Route path="/sculptures/:id" element={<SculptureDetail />} />
            <Route path="/3d-gallery" element={<Gallery3D />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/works" element={<Works />} />
            <Route path="/works/:id" element={<WorkDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
