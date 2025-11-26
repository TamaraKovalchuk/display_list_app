import React from 'react';
import { render, screen } from '@testing-library/react';
import LoadingMessage from '../../src/components/shared/LoadingMessage/LoadingMessage';

describe('LoadingMessage Component', () => {
  it('should render loading message with default title', () => {
    const message = 'Loading users...';
    
    render(<LoadingMessage message={message} />);
    
    expect(screen.getByText(message)).toBeInTheDocument();
    expect(screen.getByText('Loading...')).toBeInTheDocument(); // default title
  });

  it('should render loading message with custom title', () => {
    const message = 'Loading users...';
    const title = 'User List';
    
    render(<LoadingMessage message={message} title={title} />);
    
    expect(screen.getByText(message)).toBeInTheDocument();
    expect(screen.getByText(title)).toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const message = 'Loading...';
    const className = 'custom-loading';
    
    const { container } = render(<LoadingMessage message={message} className={className} />);
    
    expect(container.firstChild).toHaveClass(className);
  });
});
