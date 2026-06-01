import { useEffect, useState } from 'react';
import { Footer, Header, TranslatorCard, TranslatorLayout } from './components';
import './App.css';

function App() {
  const [isServerOnline, setIsServerOnline] = useState(false);
  const [isCheckingServer, setIsCheckingServer] = useState(true);

  useEffect(() => {
    // Check if backend server is online
    const checkServer = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/health');
        setIsServerOnline(response.ok);
      } catch (error) {
        console.error('Backend server is not available:', error);
        setIsServerOnline(false);
      } finally {
        setIsCheckingServer(false);
      }
    };

    checkServer();
    const interval = setInterval(checkServer, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-shell min-h-screen text-slate-100">
      <Header isOnline={isServerOnline} isChecking={isCheckingServer} />
      <main className="relative z-10 flex-1 px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pt-10">
        <TranslatorLayout
          isServerOnline={isServerOnline}
          isCheckingServer={isCheckingServer}
        >
          <TranslatorCard />
        </TranslatorLayout>
      </main>
      <Footer />
    </div>
  );
}

export default App;
