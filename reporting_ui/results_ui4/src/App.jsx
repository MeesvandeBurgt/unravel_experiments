import { useState } from 'react';
import ResearchReportPage from './components/Report/ResearchReportPage';
import './App.css';

function App() {
  const [view, setView] = useState('report');

  return (
    <div className="app-root">
      {view === 'report' ? (
        <ResearchReportPage />
      ) : (
        <div className="app-root">
          <header className="app-header">
            <h1>results_ui4</h1>
            <p>Blank research outcome UI starter.</p>
          </header>
          <main className="app-main">
            <p>
              Hook up your data loading, components, and layouts here. The{' '}
              <code>data</code> folder is ready for your research JSON files.
            </p>
          </main>
        </div>
      )}
    </div>
  );
}

export default App;


