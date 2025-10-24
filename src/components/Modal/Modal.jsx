import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import './Modal.css';

/**
 * Modal component for displaying content in an overlay
 */
export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size,
  showCloseButton,
  closeOnOverlayClick,
  actions,
  ...props
}) => {
  // Handle escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleOverlayClick = (event) => {
    if (closeOnOverlayClick && event.target === event.currentTarget) {
      onClose();
    }
  };

  const modalClasses = [
    'storybook-modal',
    `storybook-modal--${size}`,
  ].join(' ');

  return (
    <div className="storybook-modal-overlay" onClick={handleOverlayClick}>
      <div className={modalClasses} {...props}>
        {/* Header */}
        <div className="storybook-modal-header">
          {title && <h2 className="storybook-modal-title">{title}</h2>}
          {showCloseButton && (
            <button
              className="storybook-modal-close"
              onClick={onClose}
              aria-label="Close modal"
            >
              ×
            </button>
          )}
        </div>

        {/* Content */}
        <div className="storybook-modal-content">
          {children}
        </div>

        {/* Actions */}
        {actions && (
          <div className="storybook-modal-actions">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

Modal.propTypes = {
  /**
   * Whether the modal is open
   */
  isOpen: PropTypes.bool.isRequired,
  /**
   * Function to call when modal should close
   */
  onClose: PropTypes.func.isRequired,
  /**
   * Modal title
   */
  title: PropTypes.string,
  /**
   * Modal content
   */
  children: PropTypes.node,
  /**
   * Modal size
   */
  size: PropTypes.oneOf(['small', 'medium', 'large', 'fullscreen']),
  /**
   * Show close button in header
   */
  showCloseButton: PropTypes.bool,
  /**
   * Close modal when clicking overlay
   */
  closeOnOverlayClick: PropTypes.bool,
  /**
   * Action buttons for the modal footer
   */
  actions: PropTypes.node,
};

Modal.defaultProps = {
  size: 'medium',
  showCloseButton: true,
  closeOnOverlayClick: true,
};
