import React, { useState } from 'react';
import { Modal } from './Modal';
import { Button } from '../Button/Button';
import { fn } from '@storybook/test';

export default {
  title: 'Overlays/Modal',
  component: Modal,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large', 'fullscreen'],
    },
  },
  args: {
    onClose: fn(),
  },
};

// Template for interactive modals
const ModalTemplate = (args) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div style={{ padding: '20px' }}>
      <Button
        primary
        label="Open Modal"
        onClick={() => setIsOpen(true)}
      />
      
      <Modal
        {...args}
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          args.onClose();
        }}
      />
    </div>
  );
};

export const Default = {
  render: ModalTemplate,
  args: {
    title: 'Default Modal',
    children: (
      <div>
        <p>This is a basic modal with default settings.</p>
        <p>You can close it by clicking the X button, pressing Escape, or clicking outside the modal.</p>
      </div>
    ),
  },
};

export const WithActions = {
  render: ModalTemplate,
  args: {
    title: 'Confirm Action',
    children: (
      <div>
        <p>Are you sure you want to delete this item? This action cannot be undone.</p>
      </div>
    ),
    actions: React.createElement(React.Fragment, null,
      React.createElement(Button, { label: "Cancel" }),
      React.createElement(Button, { primary: true, label: "Delete", backgroundColor: "#e74c3c" })
    ),
  },
};

export const SmallModal = {
  render: ModalTemplate,
  args: {
    title: 'Small Modal',
    size: 'small',
    children: (
      <div>
        <p>This is a small modal, perfect for simple confirmations or alerts.</p>
      </div>
    ),
  },
};

export const LargeModal = {
  render: ModalTemplate,
  args: {
    title: 'Large Modal',
    size: 'large',
    children: (
      <div>
        <h3>Large Modal Content</h3>
        <p>This modal has more space for complex content, forms, or detailed information.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        <ul>
          <li>Feature 1: Advanced functionality</li>
          <li>Feature 2: Enhanced user experience</li>
          <li>Feature 3: Improved performance</li>
        </ul>
      </div>
    ),
  },
};

export const FullscreenModal = {
  render: ModalTemplate,
  args: {
    title: 'Fullscreen Modal',
    size: 'fullscreen',
    children: (
      <div>
        <h3>Fullscreen Experience</h3>
        <p>This modal takes up most of the viewport, providing maximum space for content.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginTop: '20px' }}>
          <div style={{ padding: '16px', background: '#f0f8ff', borderRadius: '8px' }}>
            <h4>Section 1</h4>
            <p>Content for the first section of the fullscreen modal.</p>
          </div>
          <div style={{ padding: '16px', background: '#f0fff0', borderRadius: '8px' }}>
            <h4>Section 2</h4>
            <p>Content for the second section with different styling.</p>
          </div>
          <div style={{ padding: '16px', background: '#fff0f5', borderRadius: '8px' }}>
            <h4>Section 3</h4>
            <p>Content for the third section to demonstrate layout.</p>
          </div>
        </div>
      </div>
    ),
  },
};

export const NoCloseButton = {
  render: ModalTemplate,
  args: {
    title: 'Modal Without Close Button',
    showCloseButton: false,
    children: (
      <div>
        <p>This modal doesn't have a close button in the header.</p>
        <p>You can still close it by pressing Escape or clicking outside.</p>
      </div>
    ),
    actions: React.createElement(Button, { primary: true, label: "Got it" }),
  },
};

export const NoOverlayClick = {
  render: ModalTemplate,
  args: {
    title: 'Modal That Requires Explicit Close',
    closeOnOverlayClick: false,
    children: (
      <div>
        <p>This modal cannot be closed by clicking the overlay.</p>
        <p>You must use the close button or press Escape.</p>
      </div>
    ),
  },
};

// Static version for testing
export const AlwaysOpen = {
  args: {
    isOpen: true,
    title: 'Always Open Modal',
    children: (
      <div>
        <p>This modal is always open for testing purposes.</p>
        <p>In a real application, you would control the isOpen prop.</p>
      </div>
    ),
  },
};
