import { useState, useCallback } from 'react';

export const useDiagnostics = () => {
  const [diagnosisStatus, setDiagnosisStatus] = useState('idle');
  const [showRemoteDiagnostics, setShowRemoteDiagnostics] = useState(false);
  const [systemHealth, setSystemHealth] = useState({
    cpu: 45,
    memory: 62,
    disk: 78,
    network: 92
  });
  const [expandedSections, setExpandedSections] = useState({});

  const troubleshootingSteps = [
    { id: 1, title: 'Initial Diagnosis', status: 'completed', description: 'Analyzing system specifications and issue patterns' },
    { id: 2, title: 'Hardware Check', status: 'active', description: 'Running diagnostic tests on hardware components' },
    { id: 3, title: 'Software Analysis', status: 'pending', description: 'Checking for software conflicts and updates' },
    { id: 4, title: 'Solution Application', status: 'pending', description: 'Applying recommended fixes and optimizations' },
    { id: 5, title: 'Verification', status: 'pending', description: 'Confirming resolution and system stability' }
  ];

  const suggestedFixes = [
    { id: 1, title: 'Clean dust from vents', difficulty: 'Easy', time: '5 min', success: '85%' },
    { id: 2, title: 'Update graphics drivers', difficulty: 'Medium', time: '10 min', success: '72%' },
    { id: 3, title: 'Adjust power settings', difficulty: 'Easy', time: '2 min', success: '65%' },
    { id: 4, title: 'Check for malware', difficulty: 'Medium', time: '15 min', success: '78%' }
  ];

  const runDiagnostics = useCallback(() => {
    setShowRemoteDiagnostics(true);
    setDiagnosisStatus('running');
    
    setTimeout(() => {
      setSystemHealth({
        cpu: Math.floor(Math.random() * 30) + 40,
        memory: Math.floor(Math.random() * 20) + 50,
        disk: Math.floor(Math.random() * 15) + 65,
        network: Math.floor(Math.random() * 10) + 85
      });
      setDiagnosisStatus('completed');
    }, 2000);
  }, []);

  const toggleSection = useCallback((section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  }, []);

  return {
    diagnosisStatus,
    systemHealth,
    showRemoteDiagnostics,
    runDiagnostics,
    troubleshootingSteps,
    suggestedFixes,
    expandedSections,
    toggleSection
  };
};