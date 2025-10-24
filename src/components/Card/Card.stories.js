import React from 'react';
import { Card } from './Card';
import { Button } from '../Button/Button';

export default {
  title: 'Example/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'outlined', 'elevated'],
    },
    elevation: {
      control: { type: 'select' },
      options: [0, 1, 2, 3, 4],
    },
  },
};

export const Default = {
  args: {
    title: 'Card Title',
    subtitle: 'This is a subtitle',
    content: 'This is the main content of the card. It can contain any text or React elements.',
  },
};

export const WithImage = {
  args: {
    title: 'Beautiful Landscape',
    subtitle: 'Nature photography',
    content: 'A stunning view of mountains and lakes during sunset.',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    variant: 'elevated',
    elevation: 2,
  },
};

export const WithActions = {
  args: {
    title: 'Product Card',
    subtitle: '$99.99',
    content: 'High-quality product with excellent features and great reviews.',
    actions: React.createElement(React.Fragment, null,
      React.createElement(Button, { label: "Add to Cart", primary: true }),
      React.createElement(Button, { label: "Wishlist" })
    ),
    variant: 'outlined',
  },
};

export const Clickable = {
  args: {
    title: 'Clickable Card',
    subtitle: 'Click me!',
    content: 'This card responds to clicks and shows hover effects.',
    clickable: true,
    onClick: () => alert('Card clicked!'),
    elevation: 1,
  },
};

export const HighElevation = {
  args: {
    title: 'Elevated Card',
    subtitle: 'Maximum elevation',
    content: 'This card has the highest elevation setting for dramatic shadow effects.',
    variant: 'elevated',
    elevation: 4,
  },
};

export const MinimalCard = {
  args: {
    title: 'Minimal Design',
    content: 'Clean and simple card with no border or shadow.',
    variant: 'default',
    elevation: 0,
  },
};
