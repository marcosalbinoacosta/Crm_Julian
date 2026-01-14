import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AIAssistant from './pages/AIAssistant';
import Pipeline from './pages/Pipeline';
import CalendarPage from './pages/CalendarPage';
import Customers from './pages/Customers';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="ai-assistant" element={<AIAssistant />} />
          <Route path="pipeline" element={<Pipeline />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="customers" element={<Customers />} />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
