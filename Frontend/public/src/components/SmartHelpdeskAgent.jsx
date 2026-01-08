import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import ChatArea from './ChatArea';
import TroubleshootingPanel from './TroubleshootingPanel';
import KnowledgeBase from './KnowledgeBase';
import { useChat } from '../hooks/useChat';
import { useDiagnostics } from '../hooks/useDiagnostics';

const SmartHelpdeskAgent = () => {
  const {
    messages,
    isTyping,
    issue,
    setIssue,
    handleSendMessage,
    satisfaction,
    handleSatisfaction,
    exportConversation
  } = useChat();

  const {
    diagnosisStatus,
    systemHealth,
    showRemoteDiagnostics,
    runDiagnostics,
    troubleshootingSteps,
    suggestedFixes,
    expandedSections,
    toggleSection
  } = useDiagnostics();

  const {
    isKnowledgeBaseOpen,
    setIsKnowledgeBaseOpen,
    showHistory,
    setShowHistory,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    isDarkMode,
    setIsDarkMode,
    notifications,
    setNotifications,
    selectedCategory,
    handleCategorySelect,
    categories,
    ticketHistory
  } = useAppState();

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-warm-beige'} transition-colors duration-300`}>
      <Header
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        notifications={notifications}
        setNotifications={setNotifications}
        isKnowledgeBaseOpen={isKnowledgeBaseOpen}
        setIsKnowledgeBaseOpen={setIsKnowledgeBaseOpen}
        showHistory={showHistory}
        setShowHistory={setShowHistory}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        categories={categories}
        selectedCategory={selectedCategory}
        handleCategorySelect={handleCategorySelect}
        ticketHistory={ticketHistory}
      />

      <div className="max-w-7xl mx-auto p-4 lg:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ChatArea
              messages={messages}
              isTyping={isTyping}
              issue={issue}
              setIssue={setIssue}
              handleSendMessage={handleSendMessage}
              satisfaction={satisfaction}
              handleSatisfaction={handleSatisfaction}
              diagnosisStatus={diagnosisStatus}
              exportConversation={exportConversation}
              runDiagnostics={runDiagnostics}
              messagesEndRef={messagesEndRef}
              inputRef={inputRef}
            />
          </div>

          <div className="space-y-6">
            <TroubleshootingPanel
              troubleshootingSteps={troubleshootingSteps}
              suggestedFixes={suggestedFixes}
              expandedSections={expandedSections}
              toggleSection={toggleSection}
              showRemoteDiagnostics={showRemoteDiagnostics}
              systemHealth={systemHealth}
            />
          </div>
        </div>
      </div>

      <KnowledgeBase
        isOpen={isKnowledgeBaseOpen}
        setIsOpen={setIsKnowledgeBaseOpen}
        isDarkMode={isDarkMode}
      />

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className={`fixed left-0 top-0 h-full w-64 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-xl`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`p-4 ${isDarkMode ? 'bg-gray-750' : 'bg-light-cream'} border-b ${isDarkMode ? 'border-gray-700' : 'border-[#E8E4DE]'}`}>
                <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-dark-brown'}`}>Menu</h3>
              </div>
              <div className="p-4 space-y-2">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      handleCategorySelect(cat);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full px-3 py-2 rounded-lg text-left flex items-center space-x-2 ${
                      selectedCategory?.id === cat.id
                        ? 'bg-soft-tan text-white'
                        : `${isDarkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-muted-gray-brown hover:bg-light-cream'}`
                    }`}
                  >
                    <cat.icon className="w-4 h-4" />
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Custom hook for app state management
const useAppState = () => {
  const [isKnowledgeBaseOpen, setIsKnowledgeBaseOpen] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [ticketHistory] = useState([
    { id: 1, title: 'Laptop overheating', status: 'resolved', date: '2024-01-15' },
    { id: 2, title: 'WiFi connection issue', status: 'pending', date: '2024-01-14' }
  ]);

  const categories = [
    { id: 'hardware', name: 'Hardware', icon: require('lucide-react').Monitor, color: '#C17C5D' },
    { id: 'software', name: 'Software', icon: require('lucide-react').Package, color: '#6F8F72' },
    { id: 'network', name: 'Network', icon: require('lucide-react').Wifi, color: '#B89B72' },
    { id: 'security', name: 'Security', icon: require('lucide-react').Shield, color: '#7A726A' },
    { id: 'performance', name: 'Performance', icon: require('lucide-react').Zap, color: '#C17C5D' },
    { id: 'account', name: 'Account', icon: require('lucide-react').User, color: '#6F8F72' }
  ];

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  return {
    isKnowledgeBaseOpen,
    setIsKnowledgeBaseOpen,
    showHistory,
    setShowHistory,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    isDarkMode,
    setIsDarkMode,
    notifications,
    setNotifications,
    selectedCategory,
    handleCategorySelect,
    categories,
    ticketHistory
  };
};

export default SmartHelpdeskAgent;