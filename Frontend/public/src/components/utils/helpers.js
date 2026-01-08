export const formatTimestamp = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

export const getStatusColor = (status) => {
  const colors = {
    'idle': 'bg-gray-100 text-gray-600',
    'analyzing': 'bg-yellow-100 text-yellow-700',
    'diagnosed': 'bg-blue-100 text-blue-700',
    'running': 'bg-purple-100 text-purple-700',
    'completed': 'bg-green-100 text-green-700',
    'error': 'bg-red-100 text-red-700'
  };
  return colors[status] || colors.idle;
};

export const getDifficultyColor = (difficulty) => {
  const colors = {
    'Easy': 'bg-green-100 text-green-700',
    'Medium': 'bg-yellow-100 text-yellow-700',
    'Hard': 'bg-red-100 text-red-700'
  };
  return colors[difficulty] || colors.Medium;
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};