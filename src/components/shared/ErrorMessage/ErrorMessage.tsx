import React from 'react';
import './ErrorMessage.css';

interface ErrorMessageProps {
  message: string;
  title?: string;
  className?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message, 
  title,
  className = '' 
}) => {
  return (
    <div className={`error-container ${className}`}>
      {title && <h1 className="error-title">{title}</h1>}
      <div className="error-message">
        ⚠️ {message}
      </div>
    </div>
  );
};

export default ErrorMessage;
