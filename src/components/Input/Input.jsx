import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './Input.css';

/**
 * Input field component with validation and various states
 */
export const Input = ({
  label,
  placeholder,
  type,
  value,
  onChange,
  error,
  helperText,
  disabled,
  required,
  size,
  ...props
}) => {
  const [focused, setFocused] = useState(false);

  const inputClasses = [
    'storybook-input',
    `storybook-input--${size}`,
    error ? 'storybook-input--error' : '',
    disabled ? 'storybook-input--disabled' : '',
    focused ? 'storybook-input--focused' : '',
  ].filter(Boolean).join(' ');

  const containerClasses = [
    'storybook-input-container',
    focused ? 'storybook-input-container--focused' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      {label && (
        <label className="storybook-input-label">
          {label}
          {required && <span className="storybook-input-required">*</span>}
        </label>
      )}
      
      <input
        type={type}
        className={inputClasses}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        disabled={disabled}
        required={required}
        {...props}
      />
      
      {(error || helperText) && (
        <div className={`storybook-input-helper ${error ? 'storybook-input-helper--error' : ''}`}>
          {error || helperText}
        </div>
      )}
    </div>
  );
};

Input.propTypes = {
  /**
   * Input label
   */
  label: PropTypes.string,
  /**
   * Placeholder text
   */
  placeholder: PropTypes.string,
  /**
   * Input type
   */
  type: PropTypes.oneOf(['text', 'email', 'password', 'number', 'tel', 'url']),
  /**
   * Input value
   */
  value: PropTypes.string,
  /**
   * Change handler
   */
  onChange: PropTypes.func,
  /**
   * Error message
   */
  error: PropTypes.string,
  /**
   * Helper text
   */
  helperText: PropTypes.string,
  /**
   * Disabled state
   */
  disabled: PropTypes.bool,
  /**
   * Required field
   */
  required: PropTypes.bool,
  /**
   * Input size
   */
  size: PropTypes.oneOf(['small', 'medium', 'large']),
};

Input.defaultProps = {
  type: 'text',
  size: 'medium',
  disabled: false,
  required: false,
};
