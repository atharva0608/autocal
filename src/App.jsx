import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Features from './components/Features';
import FeatureDetails from './components/FeatureDetails';
import About from './components/About';
import Blog from './components/Blog';
import Admin from './components/Admin';
import Locations from './components/Locations';

function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Locations />
      <About />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/features/:category" element={<FeatureDetails />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;