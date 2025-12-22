import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import ResearchOverview from './components/ResearchOverview/ResearchOverview';
import QuestionView from './components/QuestionView/QuestionView';
import InterviewView from './components/InterviewView/InterviewView';
import loadResearchData from './utils/dataLoader';
import './App.css';

function App() {
  const [researchData, setResearchData] = useState(null);
  const [currentView, setCurrentView] = useState({ type: 'overview', id: null });
  const [loading, setLoading] = useState(true);
  
  // New state for two-column layout
  const [selectedQuestionId, setSelectedQuestionId] = useState(null);
  const [selectedClusterId, setSelectedClusterId] = useState(null);
  const [rightColumnWidth, setRightColumnWidth] = useState('wide'); // 'wide' | 'narrow'
  const [viewMode, setViewMode] = useState('overview'); // 'overview' | 'cluster' | 'insights'

  useEffect(() => {
    // Load research data on mount
    loadResearchData()
      .then((data) => {
        setResearchData(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error loading research data:', error);
        setLoading(false);
      });
  }, []);

  const handleNavigate = (viewType, viewId = null) => {
    setCurrentView({ type: viewType, id: viewId });
    // Update URL hash for bookmarking
    if (viewType === 'overview') {
      window.location.hash = '';
    } else if (viewId) {
      window.location.hash = `${viewType}-${viewId}`;
    }
  };

  const handleNavigateToInterview = (conversationId) => {
    handleNavigate('interview', conversationId);
  };

  const handleNavigateToQuestion = (questionId) => {
    handleNavigate('question', questionId);
  };

  // Handlers for two-column layout
  const handleQuestionSelect = (questionId) => {
    setSelectedQuestionId(questionId);
    setSelectedClusterId(null);
    setViewMode('overview');
    setRightColumnWidth('wide');
  };

  const handleClusterSelect = (clusterId) => {
    setSelectedClusterId(clusterId);
    setViewMode('cluster');
    setRightColumnWidth('narrow');
  };

  const handleInsightsClick = () => {
    if (selectedQuestionId) {
      setViewMode('insights');
      setSelectedClusterId(null);
    }
  };

  const handleToggleColumnWidth = () => {
    setRightColumnWidth(prev => prev === 'wide' ? 'narrow' : 'wide');
  };

  const handleBackToOverview = () => {
    setSelectedClusterId(null);
    setViewMode('overview');
    setRightColumnWidth('wide');
  };

  // Handle initial hash on load
  useEffect(() => {
    const hash = window.location.hash.substring(1);
    if (hash) {
      const [type, id] = hash.split('-');
      if (type && id && (type === 'question' || type === 'interview')) {
        setCurrentView({ type, id });
      }
    }
  }, []);

  if (loading) {
    return (
      <div className="App">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh',
          fontSize: '18px',
          color: 'var(--text-secondary)'
        }}>
          Loading research data...
        </div>
      </div>
    );
  }

  if (!researchData) {
    return (
      <div className="App">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh',
          fontSize: '18px',
          color: 'var(--accent-primary)'
        }}>
          Error loading research data. Please check the console.
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (currentView.type) {
      case 'question':
        return (
          <QuestionView
            questionId={currentView.id}
            researchData={researchData}
            onNavigateToInterview={handleNavigateToInterview}
          />
        );
      case 'interview':
        return (
          <InterviewView
            conversationId={currentView.id}
            researchData={researchData}
            onNavigateToQuestion={handleNavigateToQuestion}
          />
        );
      case 'overview':
      default:
        return (
          <ResearchOverview
            researchData={researchData}
            selectedQuestionId={selectedQuestionId}
            selectedClusterId={selectedClusterId}
            rightColumnWidth={rightColumnWidth}
            viewMode={viewMode}
            onQuestionSelect={handleQuestionSelect}
            onClusterSelect={handleClusterSelect}
            onInsightsClick={handleInsightsClick}
            onToggleColumnWidth={handleToggleColumnWidth}
            onBackToOverview={handleBackToOverview}
            onNavigateToInterview={handleNavigateToInterview}
          />
        );
    }
  };

  return (
    <div className="App">
      <Sidebar
        currentView={currentView}
        onNavigate={handleNavigate}
        researchData={researchData}
      />
      <main className="mainContent">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;