import React, { useState } from 'react';
import SmartHelpdeskAgent from './components/SmartHelpdeskAgent';
import { HelpCircle } from 'lucide-react';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  React.useEffect(() => {
    // Simulate loading
    setTimeout(() => setIsLoaded(true), 500);
  }, []);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-warm-beige flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-soft-tan to-soft-rust rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse-slow">
            <HelpCircle className="w-10 h-10 text-white" />
          </div>
          <p className="text-muted-gray-brown">Loading Smart Helpdesk...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <SmartHelpdeskAgent />
    </div>
  );
}

export default App;