import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import LoadingScreen from './components/LoadingScreen';
import InteractiveCursor from './components/InteractiveCursor';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <BrowserRouter>
      {/* Trailing Cursor Glow */}
      <InteractiveCursor />

      {/* Modern Glassmorphic Toast Notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'rgba(15, 23, 42, 0.85)',
            color: '#F8FAFC',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(16px)',
            borderRadius: '16px',
            fontSize: '12px',
            fontFamily: 'monospace',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
          },
          success: {
            iconTheme: {
              primary: '#22D3EE',
              secondary: '#0F172A'
            }
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#0F172A'
            }
          }
        }}
      />

      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <Routes key="content">
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </AnimatePresence>
    </BrowserRouter>
  );
}
