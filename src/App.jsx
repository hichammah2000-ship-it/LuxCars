import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import VehicleDetail from './pages/VehicleDetail';
import Booking from './pages/Booking';
import BookingSuccess from './pages/BookingSuccess';
import Services from './pages/Services';
import Experience from './pages/Experience';
import './styles/global.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Catalog />} />
          <Route path="/collection/:id" element={<VehicleDetail />} />
          <Route path="/booking/success" element={<BookingSuccess />} />
          <Route path="/booking/:id" element={<Booking />} />
          <Route path="/services" element={<Services />} />
          <Route path="/experience" element={<Experience />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
