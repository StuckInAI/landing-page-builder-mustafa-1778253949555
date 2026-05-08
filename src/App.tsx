import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '@/pages/HomePage';
import LeadershipPage from '@/pages/LeadershipPage';
import ChatBot from '@/components/ChatBot/ChatBot';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/leadership" element={<LeadershipPage />} />
      </Routes>
      <ChatBot />
    </BrowserRouter>
  );
}
