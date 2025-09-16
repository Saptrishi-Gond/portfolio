import { useState } from 'react';

interface ToastData {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

export const useToast = () => {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast = { id, message, type };
    
    setToasts(prev => [...prev, newToast]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  return {
    toasts,
    showToast,
    removeToast
  };
};

export const handleEmailAction = (
  email: string = 'saptrishigond@gmail.com',
  subject?: string,
  body?: string,
  showToast?: (message: string, type: 'success' | 'info' | 'error') => void
) => {
  let mailtoLink = `mailto:${email}`;
  
  if (subject || body) {
    const params = new URLSearchParams();
    if (subject) params.append('subject', subject);
    if (body) params.append('body', body);
    mailtoLink += `?${params.toString()}`;
  }

  // Method 1: Try direct window.location.href assignment (most reliable)
  try {
    showToast?.('Opening your email client...', 'success');
    window.location.href = mailtoLink;
    return;
  } catch (error) {
    console.log('Method 1 failed, trying alternative methods');
  }

  // Method 2: Create invisible link and trigger click with user gesture simulation
  try {
    const link = document.createElement('a');
    link.href = mailtoLink;
    link.target = '_self'; // Force same window
    link.style.position = 'absolute';
    link.style.left = '-9999px';
    link.style.opacity = '0';
    link.style.pointerEvents = 'none';
    
    document.body.appendChild(link);
    
    // Simulate user interaction
    const clickEvent = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      view: window
    });
    
    link.dispatchEvent(clickEvent);
    
    // Clean up
    setTimeout(() => {
      if (document.body.contains(link)) {
        document.body.removeChild(link);
      }
    }, 100);
    
    showToast?.('Opening your email client...', 'success');
    return;
  } catch (error) {
    console.log('Method 2 failed, trying method 3');
  }

  // Method 3: Try window.open with specific parameters
  try {
    const newWindow = window.open(mailtoLink, '_self');
    if (newWindow) {
      newWindow.focus();
      showToast?.('Opening your email client...', 'success');
      return;
    }
  } catch (error) {
    console.log('Method 3 failed, using fallback');
  }

  // Fallback: Copy email details to clipboard
  const emailContent = subject || body 
    ? `To: ${email}${subject ? `\nSubject: ${subject}` : ''}${body ? `\n\n${body}` : ''}`
    : email;
  
  navigator.clipboard.writeText(emailContent).then(() => {
    showToast?.('Email details copied to clipboard! Please paste in your email client.', 'info');
  }).catch(() => {
    showToast?.(`Please email: ${email}`, 'error');
  });
};