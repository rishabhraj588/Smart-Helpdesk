import { useState, useCallback } from 'react';
import { format } from 'date-fns';

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [issue, setIssue] = useState('');
  const [satisfaction, setSatisfaction] = useState(null);

  const generateAgentResponse = useCallback((userInput) => {
    const responses = [
      "I understand you're experiencing issues with your device. Let me help you diagnose the problem.",
      "Based on your description, I'm running a quick diagnostic check on common causes.",
      "I've identified several potential solutions. Let's start with the most likely fix.",
      "Great! Let's verify if the issue has been resolved.",
      "Is there anything else I can help you with today?"
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  }, []);

  const handleSendMessage = useCallback(() => {
    if (!issue.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: issue,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIssue('');
    setIsTyping(true);

    setTimeout(() => {
      const agentMessage = {
        id: Date.now() + 1,
        text: generateAgentResponse(issue),
        sender: 'agent',
        timestamp: new Date(),
        steps: [
          { id: 1, title: 'Initial Diagnosis', status: 'completed', description: 'Analyzing system specifications' },
          { id: 2, title: 'Hardware Check', status: 'active', description: 'Running diagnostic tests' },
          { id: 3, title: 'Software Analysis', status: 'pending', description: 'Checking for conflicts' },
          { id: 4, title: 'Solution Application', status: 'pending', description: 'Applying fixes' },
          { id: 5, title: 'Verification', status: 'pending', description: 'Confirming resolution' }
        ]
      };
      setMessages(prev => [...prev, agentMessage]);
      setIsTyping(false);
    }, 1500);
  }, [issue, generateAgentResponse]);

  const handleSatisfaction = useCallback((rating) => {
    setSatisfaction(rating);
    const thankYouMessage = {
      id: Date.now(),
      text: rating === 'satisfied' 
        ? "Great! I'm glad I could help resolve your issue. Your feedback helps us improve our service."
        : "I apologize that your issue wasn't fully resolved. Let me connect you with a senior technician for additional assistance.",
      sender: 'agent',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, thankYouMessage]);
  }, []);

  const exportConversation = useCallback(() => {
    const conversationText = messages.map(msg => 
      `${msg.sender === 'user' ? 'You' : 'Agent'}: ${msg.text}`
    ).join('\n\n');
    
    const blob = new Blob([conversationText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `helpdesk-conversation-${format(new Date(), 'yyyy-MM-dd-HH-mm-ss')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }, [messages]);

  return {
    messages,
    isTyping,
    issue,
    setIssue,
    handleSendMessage,
    satisfaction,
    handleSatisfaction,
    exportConversation
  };
};