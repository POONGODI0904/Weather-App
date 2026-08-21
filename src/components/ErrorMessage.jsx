import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message" role="alert">
      <AlertCircle size={48} strokeWidth={1.5} className="error-message__icon" />
      <h3 className="error-message__title">Something went wrong</h3>
      <p className="error-message__text">{message}</p>
      {onRetry && (
        <button type="button" className="error-message__btn" onClick={onRetry}>
          <RefreshCw size={18} />
          Try Again
        </button>
      )}
    </div>
  );
}
