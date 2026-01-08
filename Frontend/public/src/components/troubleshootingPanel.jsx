import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Zap, Monitor, ChevronDown, ChevronUp, Loader2, Check } from 'lucide-react';

const TroubleshootingPanel = ({
  troubleshootingSteps,
  suggestedFixes,
  expandedSections,
  toggleSection,
  showRemoteDiagnostics,
  systemHealth
}) => {
  return (
    <>
      {/* Troubleshooting Steps */}
      <div className="card overflow-hidden">
        <div className={`px-4 py-3 bg-light-cream border-b border-[#E8E4DE]`}>
          <h3 className="font-semibold text-dark-brown flex items-center">
            <Settings className="w-4 h-4 mr-2" />
            Troubleshooting Steps
          </h3>
        </div>
        <div className="p-4 space-y-3">
          {troubleshootingSteps.map((step) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: step.id * 0.1 }}
              className={`p-3 rounded-lg bg-light-cream cursor-pointer hover:shadow-md transition-all`}
              onClick={() => toggleSection(step.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step.status === 'completed' ? 'bg-muted-green' :
                    step.status === 'active' ? 'bg-soft-tan' :
                    'bg-gray-300'
                  }`}>
                    {step.status === 'completed' ? (
                      <Check className="w-4 h-4 text-white" />
                    ) : step.status === 'active' ? (
                      <Loader2 className="w-4 h-4 text-white animate-spin" />
                    ) : (
                      <span className="text-white text-sm font-medium">{step.id}</span>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-dark-brown">{step.title}</p>
                    <p className="text-xs text-muted-gray-brown">{step.description}</p>
                  </div>
                </div>
                {expandedSections[step.id] ? (
                  <ChevronUp className="w-4 h-4 text-muted-gray-brown" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted-gray-brown" />
                )}
              </div>
              
              <AnimatePresence>
                {expandedSections[step.id] && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-3 pt-3 border-t border-gray-200"
                  >
                    <p className="text-xs text-muted-gray-brown">
                      Detailed instructions for {step.title.toLowerCase()} would appear here...
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Suggested Fixes */}
      <div className="card overflow-hidden">
        <div className={`px-4 py-3 bg-light-cream border-b border-[#E8E4DE]`}>
          <h3 className="font-semibold text-dark-brown flex items-center">
            <Zap className="w-4 h-4 mr-2" />
            Suggested Fixes
          </h3>
        </div>
        <div className="p-4 space-y-3">
          {suggestedFixes.map((fix) => (
            <motion.div
              key={fix.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: fix.id * 0.1 }}
              className={`p-3 rounded-lg bg-light-cream hover:shadow-md transition-all cursor-pointer`}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-dark-brown">{fix.title}</p>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  fix.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                  fix.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {fix.difficulty}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <span className="text-muted-gray-brown flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {fix.time}
                  </span>
                  <span className="text-muted-gray-brown flex items-center">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {fix.success}
                  </span>
                </div>
                <button className="text-soft-tan hover:text-soft-rust font-medium">
                  Apply
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* System Health Monitor */}
      {showRemoteDiagnostics && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card overflow-hidden"
        >
          <div className={`px-4 py-3 bg-light-cream border-b border-[#E8E4DE]`}>
            <h3 className="font-semibold text-dark-brown flex items-center">
              <Monitor className="w-4 h-4 mr-2" />
              System Health
            </h3>
          </div>
          <div className="p-4 space-y-3">
            {Object.entries(systemHealth).map(([key, value]) => (
              <div key={key} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-gray-brown capitalize">
                    {key}
                  </span>
                  <span className="text-xs text-muted-gray-brown">{value}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${
                      value > 80 ? 'bg-red-500' :
                      value > 60 ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
};

export default TroubleshootingPanel;