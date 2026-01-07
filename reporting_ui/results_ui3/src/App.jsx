import React, { useState, useEffect } from 'react';
import Whiteboard from './components/Whiteboard/Whiteboard';
import { loadFilteredCodes } from './utils/dataLoader';
import './App.css';

function App() {
  const [codes, setCodes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCodes() {
      const filteredCodes = await loadFilteredCodes();
      setCodes(filteredCodes);
      setLoading(false);
    }
    fetchCodes();
  }, []);

  if (loading) {
    return (
      <div className="App">
        <div className="loading">Loading codes...</div>
      </div>
    );
  }

  return (
    <div className="App">
      <Whiteboard codes={codes} />
    </div>
  );
}

export default App;

