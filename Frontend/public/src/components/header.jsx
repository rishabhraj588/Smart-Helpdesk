import React from 'react';
import {
  Menu, BookOpen, History, Bell, BellOff, Globe, User,
  HelpCircle, Monitor, Wifi, Package, Shield, Zap
} from 'lucide-react';

const Header = ({
  isDarkMode,
  setIsDarkMode,
  notifications,
  setNotifications,
  isKnowledgeBaseOpen,
  setIsKnowledgeBaseOpen,
  showHistory,
  setShowHistory,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  categories,
  selectedCategory,
  handleCategorySelect,
  ticketHistory
}) => {
  return (
    <header className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'} border-b border-[#E8E4DE] px-4 py-3 shadow-sm sticky top-0 z-50`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-light-cream transition-colors"
          >
            <Menu className="w-5 h-5 text-dark-brown" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-soft-tan to-soft-rust rounded-lg flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-white" />
            </div>
            <h1 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-dark-brown'}`}>
              Smart Helpdesk Agent
            </h1>
          </div>
          <div className="hidden lg:flex items-center space-x-1 ml-8">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory?.id === cat.id
                    ? 'bg-soft-tan text-white'
                    : `${isDarkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-muted-gray-brown hover:bg-light-cream'}`
                }`}
              >
                <cat.icon className="w-4 h-4 inline mr-1" />
                {cat.name}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsKnowledgeBaseOpen(!isKnowledgeBaseOpen)}
            className={`p-2 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-light-cream'} transition-colors`}
          >
            <BookOpen className="w-5 h-5 text-muted-gray-brown" />
          </button>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className={`p-2 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-light-cream'} transition-colors relative`}
          >
            <History className="w-5 h-5 text-muted-gray-brown" />
            {ticketHistory.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-soft-rust text-white text-xs rounded-full flex items-center justify-center">
                {ticketHistory.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`p-2 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-light-cream'} transition-colors`}
          >
            {notifications ? (
              <Bell className="w-5 h-5 text-muted-gray-brown" />
            ) : (
              <BellOff className="w-5 h-5 text-muted-gray-brown" />
            )}
          </button>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-light-cream'} transition-colors`}
          >
            <Globe className="w-5 h-5 text-muted-gray-brown" />
          </button>
          <button className="hidden lg:flex items-center space-x-2 px-3 py-1.5 bg-muted-green text-white rounded-lg hover:bg-opacity-90 transition-colors">
            <User className="w-4 h-4" />
            <span className="text-sm font-medium">Profile</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;