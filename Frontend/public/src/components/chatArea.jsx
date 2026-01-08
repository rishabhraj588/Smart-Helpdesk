import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send, Clock, CheckCircle, ThumbsUp, ThumbsDown,
  Download, RefreshCw, Terminal, Loader2, Check
} from 'lucide-react';
import { commonIssues } from '../utils/constants';

const ChatArea = ({
  messages,
  isTyping,
  issue,
  setIssue,
  handleSendMessage,
  satisfaction,
  handleSatisfaction,
  diagnosisStatus,
  exportConversation,
  runDiagnostics,
  messagesEndRef,
  inputRef,
  isDarkMode
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-sm border ${isDarkMode ? 'border-gray-700' : 'border-[#E8E4DE]'} overflow-hidden`}>
      {/* Quick Actions Bar */}
      <div className={`px-4 py-3 ${isDarkMode ? 'bg-gray-750 border-gray-700' : 'bg-light-cream'} border-b ${isDarkMode ? 'border-gray-700' : 'border-[#E8E4DE]'} flex items-center justify-between`}>
        <div className="flex items-center space-x-2">
          <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-muted-gray-brown'}`}>
            Status:
          </span>
          <span className={`status-badge ${
            diagnosisStatus === 'idle' ? 'bg-gray-100 text-gray-600' :
            diagnosisStatus === 'analyzing' ? 'bg-yellow-100 text-yellow-700' :
            diagnosisStatus === 'diagnosed' ? 'bg-blue-100 text-blue-700' :
            diagnosisStatus === 'running' ? 'bg-purple-100 text-purple-700' :
            'bg-green-100 text-green-700'
          }`}>
            {diagnosisStatus === 'idle' ? 'Ready' :
             diagnosisStatus === 'analyzing' ? 'Analyzing...' :
             diagnosisStatus === 'diagnosed' ? 'Diagnosed' :
             diagnosisStatus === 'running' ? 'Running Tests' :
             'Completed'}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={exportConversation}
            className={`p-1.5 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-white'} transition-colors`}
          >
            <Download className="w-4 h-4 text-muted-gray-brown" />
          </button>
          <button
            onClick={runDiagnostics}
            className={`p-1.5 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-white'} transition-colors`}
          >
            <Terminal className="w-4 h-4 text-muted-gray-brown" />
          </button>
          <button
            className={`p-1.5 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-white'} transition-colors`}
          >
            <RefreshCw className="w-4 h-4 text-muted-gray-brown" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="h-[500px] overflow-y-auto p-4 space-y-4 custom-scrollbar">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                <div className={`px-4 py-3 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-soft-tan text-white'
                    : `${isDarkMode ? 'bg-gray-700 text-white' : 'bg-light-cream text-dark-brown'}`
                } shadow-sm`}>
                  <p className="text-sm">{message.text}</p>
                  {message.steps && (
                    <div className="mt-3 space-y-2">
                      {message.steps.map((step, idx) => (
                        <div key={step.id} className={`flex items-center space-x-2 text-xs ${
                          message.sender === 'user' ? 'text-white/80' : isDarkMode ? 'text-gray-300' : 'text-muted-gray-brown'
                        }`}>
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                            step.status === 'completed' ? 'bg-green-500' :
                            step.status === 'active' ? 'bg-blue-500' :
                            'bg-gray-300'
                          }`}>
                            {step.status === 'completed' && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <span>{step.title}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-right' : 'text-left'} ${
                  isDarkMode ? 'text-gray-400' : 'text-muted-gray-brown'
                }`}>
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className={`${isDarkMode ? 'bg-gray-700' : 'bg-light-cream'} px-4 py-3 rounded-2xl shadow-sm`}>
              <div className="flex space-x-1">
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: 0 }}
                  className="w-2 h-2 bg-muted-gray-brown rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }}
                  className="w-2 h-2 bg-muted-gray-brown rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }}
                  className="w-2 h-2 bg-muted-gray-brown rounded-full"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Satisfaction Rating */}
        {satisfaction === null && messages.length > 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`${isDarkMode ? 'bg-gray-700' : 'bg-light-cream'} rounded-xl p-4 border ${isDarkMode ? 'border-gray-600' : 'border-[#E8E4DE]'}`}
          >
            <p className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-dark-brown'}`}>
              How satisfied are you with the support?
            </p>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleSatisfaction('satisfied')}
                className="flex items-center space-x-2 px-4 py-2 bg-muted-green text-white rounded-lg hover:bg-opacity-90 transition-colors"
              >
                <ThumbsUp className="w-4 h-4" />
                <span className="text-sm">Satisfied</span>
              </button>
              <button
                onClick={() => handleSatisfaction('unsatisfied')}
                className="flex items-center space-x-2 px-4 py-2 bg-soft-rust text-white rounded-lg hover:bg-opacity-90 transition-colors"
              >
                <ThumbsDown className="w-4 h-4" />
                <span className="text-sm">Need More Help</span>
              </button>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className={`p-4 ${isDarkMode ? 'bg-gray-750 border-gray-700' : 'bg-light-cream'} border-t ${isDarkMode ? 'border-gray-700' : 'border-[#E8E4DE]'}`}>
        {/* Quick Issue Suggestions */}
        <div className="flex flex-wrap gap-2 mb-3">
          {commonIssues.slice(0, 5).map((commonIssue) => (
            <button
              key={commonIssue}
              onClick={() => setIssue(commonIssue)}
              className={`px-3 py-1 text-xs ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-white text-muted-gray-brown hover:bg-warm-beige'} rounded-full transition-colors`}
            >
              {commonIssue}
            </button>
          ))}
        </div>
        
        <div className="flex items-end space-x-2">
          <div className="flex-1">
            <textarea
              ref={inputRef}
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Describe your issue (e.g., laptop overheating)"
              className={`input-field ${isDarkMode ? 'bg-gray-700 text-white placeholder-gray-400 border-gray-600' : ''}`}
              rows={2}
            />
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!issue.trim() || isTyping}
            className="px-4 py-3 bg-soft-tan text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatArea;