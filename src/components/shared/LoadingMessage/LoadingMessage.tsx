import React from 'react';
import './LoadingMessage.css';

interface LoadingMessageProps {
  message: string;
  title?: string;
  className?: string;
}

const LoadingMessage: React.FC<LoadingMessageProps> = ({ 
  message, 
  title,
  className = '' 
}) => {
  return (
    <div className={`loading-container ${className}`}>
      {title && <h1 className="loading-title">{title}</h1>}
      <div className="loading-message">
        {message}
      </div>
    </div>
  );
};

export default LoadingMessage;
