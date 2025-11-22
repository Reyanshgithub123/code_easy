import React from 'react'
import Navbar from './Navbar'
import { Routes, Route } from 'react-router-dom'
import Carrer from './Carrer'
import Roadmap from './Roadmap'

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/home" element={<h1>Home Page</h1>} />
        <Route path="/career" element={<Carrer />} />
        <Route path="/dashboard" element={<Roadmap />} />
      </Routes>
    </>
  );
}

export default App;





