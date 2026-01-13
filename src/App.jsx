import './App.css';
import Header from './Header';
import Footer from './Footer';
import GlassGame from './GlassGame';

import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<GlassGame />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
