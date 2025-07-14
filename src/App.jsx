import './App.css'
import Dashboard from './pages/Dashboard'
import Chantiers from './pages/Chantiers'
import Materiel from './pages/Materiel'
import Rapports from './pages/RapportView'
import Sidebar from './components/Layout/Sidebar'
import Header from './components/Layout/Header'
import {initialSites, initialEquipment, recentActivities}  from './store/db'
import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

function App() {
  const [sites] = useState(initialSites);
  const [equipment] = useState(initialEquipment);
  const [activities] = useState(recentActivities);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  // Get the current active view from the pathname
  const getActiveView = () => {
    const path = location.pathname.substring(1) || 'dashboard';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <div className="bg-gray-900 font-sans flex h-screen text-gray-200">
        <Sidebar activeView={getActiveView()} isSidebarOpen={isSidebarOpen} />
        <main className="flex-1 flex flex-col p-6 overflow-y-auto">
            <Header 
              activeView={getActiveView()} 
              onToggleSidebar={() => setSidebarOpen(!isSidebarOpen)} 
              isSidebarOpen={isSidebarOpen} 
            />
            <div className="flex-1">
                <Routes>
                    <Route path="/" element={<Dashboard sites={sites} equipment={equipment} activities={activities} />} />
                    <Route path="/dashboard" element={<Dashboard sites={sites} equipment={equipment} activities={activities} />} />
                    <Route path="/chantiers" element={<Chantiers sites={sites} />} />
                    <Route path="/materiel" element={<Materiel equipment={equipment} />} />
                    <Route path="/rapports" element={<Rapports />} />
                </Routes>
            </div>
        </main>
    </div>
  );
}

export default App
