
import React, { useState, useEffect } from 'react';
import './App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

// React Router
import { HashRouter, Routes, Route } from "react-router-dom";

// Components
import About from './components/About';
import Contact from './components/Contact';
import Bike from './components/Bike';
import Home from './components/Home';
import Log from './components/Log';
import Sign from './components/Sign';
import Test from './components/Test';
import Track from './components/Track';

function App() {
  const [count, setCount] = useState(0);

  // Initialize AOS animations
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <HashRouter>
           <div style={{ backgroundColor: 'grey'}}>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Bike" element={<Bike />} />
        <Route path="/Test" element={<Test />} />
                <Route path="/Track" element={<Track />} />

        <Route path="/Sign" element={<Sign />} />
        <Route path="/Log" element={<Log />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/About" element={<About />} />
      </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
