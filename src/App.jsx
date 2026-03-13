import React, { useState } from 'react';
import Layout from './components/Layout';
// View Imports - these will be created next
import HomeView from './views/HomeView';
import AttendanceView from './views/AttendanceView';
import ResourcesView from './views/ResourcesView';
import DeadlinesView from './views/DeadlinesView';
import TeammatesView from './views/TeammatesView';
import NotesView from './views/NotesView';
import CalculatorView from './views/CalculatorView';
import RoutineView from './views/RoutineView';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const renderView = () => {
    switch(currentView) {
      case 'home': return <HomeView onNavigate={setCurrentView} />;
      case 'attendance': return <AttendanceView />;
      case 'resources': return <ResourcesView />;
      case 'deadlines': return <DeadlinesView />;
      case 'teammates': return <TeammatesView />;
      case 'notes': return <NotesView />;
      case 'calculator': return <CalculatorView />;
      case 'routine': return <RoutineView />;
      default: return <HomeView onNavigate={setCurrentView} />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </Layout>
  );
}

export default App;
