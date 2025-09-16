import { useState, useEffect } from 'react';
import { CheckCircle, Copy, Mail, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'info' | 'error';
  onClose: () => void;
}

const Toast = ({ message, type, onClose }: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'info':
        return <Copy className="h-5 w-5 text-blue-500" />;
      case 'error':
        return <Mail className="h-5 w-5 text-red-500" />;
      default:
        return <Mail className="h-5 w-5 text-primary" />;
    }
  };

  const getBackgroundColor = () => {
    switch (type) {
      case 'success':
        return 'bg-green-500/20 border-green-500/30';
      case 'info':
        return 'bg-blue-500/20 border-blue-500/30';
      case 'error':
        return 'bg-red-500/20 border-red-500/30';
      default:
        return 'bg-primary/20 border-primary/30';
    }
  };

  return (
    <div className={`fixed bottom-4 right-4 z-50 flex items-center space-x-3 p-4 rounded-lg border backdrop-blur-md ${getBackgroundColor()} animate-in slide-in-from-bottom-2 duration-300`}>
      {getIcon()}
      <span className="text-sm font-medium text-foreground">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export default Toast;