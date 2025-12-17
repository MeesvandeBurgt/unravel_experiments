import React, { useState } from 'react';
import { ResearchProvider } from './context/ResearchContext';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import QuestionDetail from './components/QuestionDetail/QuestionDetail';
import './App.css';

function App() {
  const [activeView, setActiveView] = useState(null); // null = dashboard, questionId = question detail

  const handleQuestionSelect = (questionId) => {
    setActiveView(questionId);
  };

  const handleDashboardSelect = () => {
    setActiveView(null);
  };

  return (
    <ResearchProvider>
      <div className="App">
        <Header />
        <Sidebar
          activeQuestion={activeView}
          onQuestionSelect={handleQuestionSelect}
          onDashboardSelect={handleDashboardSelect}
        />
        <main className="main-content">
          {activeView ? (
            <QuestionDetail questionId={activeView} />
          ) : (
            <Dashboard onQuestionSelect={handleQuestionSelect} />
          )}
        </main>
      </div>
    </ResearchProvider>
  );
}

export default App;
