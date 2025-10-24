# Storybook with React.js - Complete A-Z Guide

## Table of Contents
1. [Introduction](#introduction)
2. [Installation & Setup](#installation--setup)
3. [Basic Concepts](#basic-concepts)
4. [Writing Your First Story](#writing-your-first-story)
5. [Advanced Story Techniques](#advanced-story-techniques)
6. [Addons & Configuration](#addons--configuration)
7. [Testing with Storybook](#testing-with-storybook)
8. [Deployment](#deployment)
9. [Best Practices](#best-practices)
10. [Troubleshooting](#troubleshooting)

## Introduction

**Storybook** is an open-source tool for building UI components and pages in isolation. It streamlines UI development, testing, and documentation by allowing developers to:

- Build components in isolation
- Create interactive documentation
- Test components in various states
- Share components across teams
- Automate visual regression testing

### Why Use Storybook?
- **Isolation**: Develop components without running the entire app
- **Documentation**: Automatically generated component docs
- **Testing**: Visual and interaction testing
- **Collaboration**: Share components with designers and stakeholders
- **Consistency**: Maintain design system standards

## Installation & Setup

### Prerequisites
- Node.js (v16 or later)
- React project (Create React App, Vite, or custom setup)

### Automatic Installation
```bash
npx storybook@latest init
```

### Manual Installation
```bash
# Install Storybook dependencies
npm install --save-dev @storybook/react-vite @storybook/addon-essentials @storybook/addon-links @storybook/addon-interactions storybook

# Add scripts to package.json
"scripts": {
  "storybook": "storybook dev -p 6006",
  "build-storybook": "storybook build"
}
```

### Project Structure
```
project/
├── .storybook/
│   ├── main.js          # Main configuration
│   └── preview.js       # Global decorators and parameters
├── src/
│   └── components/
│       └── Button/
│           ├── Button.jsx
│           ├── Button.css
│           └── Button.stories.js
└── package.json
```

## Basic Concepts

### 1. Stories
A story captures the rendered state of a UI component. Each component can have multiple stories representing different states.

```javascript
// Button.stories.js
export default {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
};

export const Primary = {
  args: {
    primary: true,
    label: 'Primary Button',
  },
};
```

### 2. Args
Arguments that get passed to components. They make stories interactive and reusable.

```javascript
export const Configurable = {
  args: {
    label: 'Click me',
    size: 'medium',
    primary: false,
  },
};
```

### 3. Parameters
Metadata to control Storybook's behavior and configure addons.

```javascript
export default {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'light',
    },
  },
};
```

### 4. Decorators
Wrapper components that provide context or styling to stories.

```javascript
// Global decorator in .storybook/preview.js
export const decorators = [
  (Story) => (
    <div style={{ margin: '3em', padding: '1em', border: '1px solid #ccc' }}>
      <Story />
    </div>
  ),
];
```

## Writing Your First Story

### Step 1: Create a Component
```jsx
// src/components/Button/Button.jsx
import React from 'react';
import PropTypes from 'prop-types';
import './Button.css';

export const Button = ({ primary, size, label, ...props }) => {
  const mode = primary ? 'button--primary' : 'button--secondary';
  return (
    <button
      type="button"
      className={[\`button\`, \`button--\${size}\`, mode].join(' ')}
      {...props}
    >
      {label}
    </button>
  );
};

Button.propTypes = {
  primary: PropTypes.bool,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func,
};

Button.defaultProps = {
  primary: false,
  size: 'medium',
  onClick: undefined,
};
```

### Step 2: Create Stories
```javascript
// src/components/Button/Button.stories.js
import { Button } from './Button';

export default {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
  },
};

export const Primary = {
  args: {
    primary: true,
    label: 'Primary Button',
  },
};

export const Secondary = {
  args: {
    label: 'Secondary Button',
  },
};

export const Large = {
  args: {
    size: 'large',
    label: 'Large Button',
  },
};

export const Small = {
  args: {
    size: 'small',
    label: 'Small Button',
  },
};
```

## Advanced Story Techniques

### 1. Story Templates
Reuse story logic across multiple variations:

```javascript
const Template = (args) => <Button {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  primary: true,
  label: 'Primary Button',
};

export const Secondary = Template.bind({});
Secondary.args = {
  label: 'Secondary Button',
};
```

### 2. Conditional Args
Show/hide controls based on other args:

```javascript
export default {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    backgroundColor: {
      control: 'color',
      if: { arg: 'primary', truthy: false },
    },
  },
};
```

### 3. Complex Args
Handle objects and arrays:

```javascript
export const WithIcon = {
  args: {
    label: 'Button with Icon',
    icon: {
      name: 'arrow-right',
      position: 'left',
    },
  },
  argTypes: {
    'icon.name': {
      control: { type: 'select' },
      options: ['arrow-right', 'arrow-left', 'check'],
    },
    'icon.position': {
      control: { type: 'radio' },
      options: ['left', 'right'],
    },
  },
};
```

### 4. Play Functions
Simulate user interactions:

```javascript
import { userEvent, within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';

export const ClickTest = {
  args: {
    label: 'Click me',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');
    
    await userEvent.click(button);
    await expect(button).toHaveClass('clicked');
  },
};
```

## Addons & Configuration

### Essential Addons

#### 1. Controls Addon
Interactive controls for component props:

```javascript
// .storybook/main.js
export default {
  addons: [
    '@storybook/addon-controls',
  ],
};
```

#### 2. Actions Addon
Log component events:

```javascript
export const Interactive = {
  args: {
    onClick: fn(), // Use fn() from @storybook/test
  },
};
```

#### 3. Docs Addon
Automatic documentation generation:

```javascript
export default {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'], // Enables auto-docs
  parameters: {
    docs: {
      description: {
        component: 'Button component for user interactions',
      },
    },
  },
};
```

#### 4. Viewport Addon
Test responsive designs:

```javascript
// .storybook/preview.js
export const parameters = {
  viewport: {
    viewports: {
      mobile: {
        name: 'Mobile',
        styles: { width: '375px', height: '667px' },
      },
      tablet: {
        name: 'Tablet',
        styles: { width: '768px', height: '1024px' },
      },
    },
  },
};
```

### Custom Addons
Create your own addons for specific needs:

```javascript
// .storybook/addons/theme-switcher.js
import { addons, types } from '@storybook/addons';
import { AddonPanel } from '@storybook/components';

addons.register('theme-switcher', () => {
  addons.add('theme-switcher/panel', {
    type: types.PANEL,
    title: 'Theme Switcher',
    render: ({ active, key }) => (
      <AddonPanel active={active} key={key}>
        {/* Custom UI for theme switching */}
      </AddonPanel>
    ),
  });
});
```

### Theming Storybook
Customize Storybook's appearance:

```javascript
// .storybook/manager.js
import { addons } from '@storybook/addons';
import { themes } from '@storybook/theming';

addons.setConfig({
  theme: {
    ...themes.dark,
    brandTitle: 'My Company Storybook',
    brandUrl: 'https://example.com',
    brandImage: 'https://example.com/logo.png',
  },
});
```

## Testing with Storybook

### 1. Visual Testing
Use Chromatic or similar tools:

```bash
npm install --save-dev chromatic
npx chromatic --project-token=<your-token>
```

### 2. Accessibility Testing
Built-in a11y testing:

```javascript
// .storybook/main.js
export default {
  addons: ['@storybook/addon-a11y'],
};

// In stories
export const AccessibleButton = {
  args: {
    label: 'Accessible Button',
  },
  parameters: {
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
        ],
      },
    },
  },
};
```

### 3. Interaction Testing
Test user interactions:

```javascript
import { userEvent, within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';

export const FormSubmission = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    
    await userEvent.type(canvas.getByLabelText('Email'), 'user@example.com');
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    
    await expect(canvas.getByText('Success!')).toBeInTheDocument();
  },
};
```

### 4. Snapshot Testing
Generate and compare component snapshots:

```javascript
// tests/Button.test.js
import { render } from '@testing-library/react';
import { composeStories } from '@storybook/testing-react';
import * as stories from '../src/components/Button/Button.stories';

const { Primary, Secondary } = composeStories(stories);

test('Primary button snapshot', () => {
  const { container } = render(<Primary />);
  expect(container.firstChild).toMatchSnapshot();
});
```

## Deployment

### 1. Build Static Storybook
```bash
npm run build-storybook
```

### 2. Deploy to Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --dir=storybook-static --prod
```

### 3. Deploy to Vercel
```json
// vercel.json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": { "distDir": "storybook-static" }
    }
  ],
  "scripts": {
    "build": "build-storybook"
  }
}
```

### 4. GitHub Pages
```yaml
# .github/workflows/deploy.yml
name: Deploy Storybook
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm ci
      - run: npm run build-storybook
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: \${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./storybook-static
```

## Best Practices

### 1. Organization
- Group related components using nested folders
- Use consistent naming conventions
- Create index files for easier imports

```javascript
// src/components/index.js
export { Button } from './Button/Button';
export { Card } from './Card/Card';
export { Modal } from './Modal/Modal';
```

### 2. Story Naming
- Use descriptive story names
- Follow consistent naming patterns
- Group related states together

```javascript
export default {
  title: 'Design System/Forms/Input Field',
  component: InputField,
};

export const Default = {};
export const WithError = {};
export const WithHelperText = {};
export const Disabled = {};
```

### 3. Args Management
- Provide sensible defaults
- Use appropriate control types
- Document complex props

```javascript
export default {
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: 'Controls the size of the component',
      table: {
        defaultValue: { summary: 'medium' },
      },
    },
  },
};
```

### 4. Documentation
- Write clear component descriptions
- Document prop types thoroughly
- Include usage examples

```javascript
/**
 * Button component for user interactions.
 * 
 * Use this component for actions like form submissions,
 * navigation, and other clickable elements.
 * 
 * @example
 * ```jsx
 * <Button primary onClick={handleClick}>
 *   Click me
 * </Button>
 * ```
 */
export const Button = ({ primary, ...props }) => {
  // Component implementation
};
```

### 5. Performance
- Use lazy loading for heavy components
- Implement code splitting
- Optimize asset loading

```javascript
// Lazy loading heavy components
const HeavyComponent = lazy(() => import('./HeavyComponent'));

export const LazyStory = {
  render: () => (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </Suspense>
  ),
};
```

## Troubleshooting

### Common Issues

#### 1. Module Resolution Problems
```javascript
// .storybook/main.js
export default {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
  webpackFinal: async (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, '../src'),
    };
    return config;
  },
};
```

#### 2. CSS/Style Issues
```javascript
// .storybook/preview.js
import '../src/index.css';

export const parameters = {
  docs: {
    inlineStories: false,
  },
};
```

#### 3. React Context Issues
```javascript
// .storybook/preview.js
import { ThemeProvider } from '../src/context/ThemeContext';

export const decorators = [
  (Story) => (
    <ThemeProvider>
      <Story />
    </ThemeProvider>
  ),
];
```

#### 4. Build Errors
- Check for conflicting dependencies
- Ensure proper peer dependencies
- Verify Webpack configuration

### Debug Mode
```bash
# Run Storybook with debug information
DEBUG=storybook:* npm run storybook
```

### Performance Monitoring
```javascript
// .storybook/preview.js
export const parameters = {
  perf: {
    enableUXPinPlugin: true,
  },
};
```

## Advanced Configuration Examples

### Multi-Framework Setup
```javascript
// .storybook/main.js
export default {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
    '@storybook/addon-designs',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {
      builder: {
        viteConfigPath: '../vite.config.js',
      },
    },
  },
  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },
};
```

### Custom Webpack Configuration
```javascript
const path = require('path');

module.exports = {
  webpackFinal: async (config) => {
    // Add SCSS support
    config.module.rules.push({
      test: /\.scss$/,
      use: ['style-loader', 'css-loader', 'sass-loader'],
      include: path.resolve(__dirname, '../'),
    });

    // Add SVG support
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });

    return config;
  },
};
```

This guide covers the essential aspects of using Storybook with React.js. Start with the basics and gradually incorporate advanced features as your component library grows!

## Quick Start Commands

```bash
# Start development server
npm run storybook

# Build for production
npm run build-storybook

# Run tests
npm run test-storybook
```

Happy coding with Storybook! 🚀
