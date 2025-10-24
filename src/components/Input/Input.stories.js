import React from 'react';
import { Input } from './Input';
import { fn } from '@storybook/test';

export default {
  title: 'Forms/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'password', 'number', 'tel', 'url'],
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
    },
  },
  args: {
    onChange: fn(),
  },
};

export const Default = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
  },
};

export const WithError = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    type: 'email',
    error: 'Please enter a valid email address',
    value: 'invalid-email',
  },
};

export const WithHelperText = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    helperText: 'Password must be at least 8 characters long',
  },
};

export const Required = {
  args: {
    label: 'Full Name',
    placeholder: 'Enter your full name',
    required: true,
    helperText: 'This field is required',
  },
};

export const Disabled = {
  args: {
    label: 'Readonly Field',
    placeholder: 'This field is disabled',
    value: 'Cannot edit this',
    disabled: true,
  },
};
