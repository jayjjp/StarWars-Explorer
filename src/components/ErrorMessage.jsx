import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import './ErrorMessage.css';

const ErrorMessage = ({ message, onRetry }) => {
    return (
        <div className="error-container fade-in">
            <AlertCircle size={48} className="error-icon" />
            <h3>Oops! Something went wrong.</h3>
            <p>{message}</p>
            {onRetry && (
                <button className="retry-btn" onClick={onRetry}>
                    <RefreshCw size={18} />
                    Retry
                </button>
            )}
        </div>
    );
};

export default ErrorMessage;
