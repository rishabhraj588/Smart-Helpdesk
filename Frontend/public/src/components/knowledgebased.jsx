import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Eye } from 'lucide-react';
import { knowledgeBaseArticles } from '../utils/constants';

const KnowledgeBase = ({ isOpen, setIsOpen, isDarkMode }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = knowledgeBaseArticles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          className={`fixed right-0 top-0 h-full w-80 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-2xl z-50 overflow-y-auto`}
        >
          <div className={`p-4 ${isDarkMode ? 'bg-gray-750' : 'bg-light-cream'} border-b ${isDarkMode ? 'border-gray-700' : 'border-[#E8E4DE]'} flex items-center justify-between`}>
            <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-dark-brown'}`}>
              Knowledge Base
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className={`p-1 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-warm-beige'} transition-colors`}
            >
              <X className="w-5 h-5 text-muted-gray-brown" />
            </button>
          </div>
          
          <div className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-gray-brown" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2 rounded-lg ${isDarkMode ? 'bg-gray-700 text-white placeholder-gray-400' : 'bg-light-cream text-dark-brown placeholder-muted-gray-brown'} focus:outline-none focus:ring-2 focus:ring-soft-tan`}
              />
            </div>
            
            <div className="space-y-3">
              {filteredArticles.map((article, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-light-cream hover:bg-warm-beige'} cursor-pointer transition-colors`}
                >
                  <h4 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-dark-brown'} mb-1`}>
                    {article.title}
                  </h4>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-muted-gray-brown'}`}>
                      {article.category}
                    </span>
                    <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-muted-gray-brown'} flex items-center`}>
                      <Eye className="w-3 h-3 mr-1" />
                      {article.views}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default KnowledgeBase;