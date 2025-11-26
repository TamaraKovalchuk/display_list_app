import React from 'react';
import { render, screen } from '@testing-library/react';
import ErrorMessage from '../../src/components/shared/ErrorMessage/ErrorMessage';

describe('ErrorMessage Component', () => {
  it('should render error message with default title', () => {
    const message = 'Something went wrong';
    
    render(<ErrorMessage message={message} />);
    
    expect(screen.getByText(message)).toBeInTheDocument();
    expect(screen.getByText('Error')).toBeInTheDocument(); // default title
  });

  it('should render error message with custom title', () => {
    const message = 'Network error occurred';
    const title = 'Connection Error';
    
    render(<ErrorMessage message={message} title={title} />);
    
    expect(screen.getByText(message)).toBeInTheDocument();
    expect(screen.getByText(title)).toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const message = 'Error occurred';
    const className = 'custom-error';
    
    const { container } = render(<ErrorMessage message={message} className={className} />);
    
    expect(container.firstChild).toHaveClass(className);
  });
});
