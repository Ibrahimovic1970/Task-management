// src/App.jsx

// ✅ Pastikan import useState dari 'react'
import { useState } from 'react';

import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import HeroParallax from './components/home/HeroParallax';
import TaskList from './features/tasks/TaskList';
import AnimatedSection from './components/ui/AnimatedSection';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // ✅ Bisa dipakai setelah diimpor

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header isSidebarOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
      <div className="flex">
        <Sidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className={`flex-1 overflow-auto ${isSidebarOpen ? 'ml-64' : 'ml-0'} transition-all duration-300`}>
          <HeroParallax />
          <AnimatedSection>
            <TaskList />
          </AnimatedSection>
        </main>
      </div>
    </div>
  );
}

export default App;