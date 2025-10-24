import React from 'react';
import PropTypes from 'prop-types';
import './Card.css';

/**
 * A flexible card component that can contain various types of content
 */
export const Card = ({ 
  title, 
  subtitle, 
  content, 
  imageUrl, 
  actions, 
  variant, 
  elevation, 
  clickable,
  onClick,
  ...props 
}) => {
  const cardClasses = [
    'storybook-card',
    `storybook-card--${variant}`,
    `storybook-card--elevation-${elevation}`,
    clickable ? 'storybook-card--clickable' : ''
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={cardClasses}
      onClick={clickable ? onClick : undefined}
      {...props}
    >
      {imageUrl && (
        <div className="storybook-card__image">
          <img src={imageUrl} alt={title} />
        </div>
      )}
      
      <div className="storybook-card__content">
        {title && <h3 className="storybook-card__title">{title}</h3>}
        {subtitle && <p className="storybook-card__subtitle">{subtitle}</p>}
        {content && <div className="storybook-card__body">{content}</div>}
      </div>
      
      {actions && (
        <div className="storybook-card__actions">
          {actions}
        </div>
      )}
    </div>
  );
};

Card.propTypes = {
  /**
   * Card title
   */
  title: PropTypes.string,
  /**
   * Card subtitle
   */
  subtitle: PropTypes.string,
  /**
   * Main content of the card
   */
  content: PropTypes.node,
  /**
   * Image URL for the card header
   */
  imageUrl: PropTypes.string,
  /**
   * Action buttons or components
   */
  actions: PropTypes.node,
  /**
   * Card variant style
   */
  variant: PropTypes.oneOf(['default', 'outlined', 'elevated']),
  /**
   * Shadow elevation level
   */
  elevation: PropTypes.oneOf([0, 1, 2, 3, 4]),
  /**
   * Makes the card clickable
   */
  clickable: PropTypes.bool,
  /**
   * Click handler
   */
  onClick: PropTypes.func,
};

Card.defaultProps = {
  variant: 'default',
  elevation: 1,
  clickable: false,
};
