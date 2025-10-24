import React from 'react';

const meta = {
  title: 'Introduction',
  parameters: {
    docs: {
      page: () => (
        <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
          <h1>🎨 Storybook React.js A-Z Guide</h1>
          
          <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>
            Welcome to the comprehensive Storybook guide with React.js! This project demonstrates 
            everything you need to know about Storybook, from basic concepts to advanced techniques.
          </p>

          <h2>🚀 What You'll Learn</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', margin: '1rem 0' }}>
            <div style={{ padding: '1rem', backgroundColor: '#f0f8ff', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
              <h3 style={{ margin: '0 0 0.5rem 0', color: '#1ea7fd' }}>📚 Basics</h3>
              <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                <li>Setting up Storybook with React & Vite</li>
                <li>Writing your first stories</li>
                <li>Using args and controls</li>
                <li>Component documentation</li>
              </ul>
            </div>
            
            <div style={{ padding: '1rem', backgroundColor: '#f0fff0', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
              <h3 style={{ margin: '0 0 0.5rem 0', color: '#51cf66' }}>🔧 Intermediate</h3>
              <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                <li>Advanced story techniques</li>
                <li>Custom decorators</li>
                <li>Addon configuration</li>
                <li>Responsive testing</li>
              </ul>
            </div>
            
            <div style={{ padding: '1rem', backgroundColor: '#fff0f5', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
              <h3 style={{ margin: '0 0 0.5rem 0', color: '#e74c3c' }}>🚀 Advanced</h3>
              <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                <li>Interaction testing</li>
                <li>Visual regression testing</li>
                <li>Custom addons</li>
                <li>CI/CD integration</li>
              </ul>
            </div>
          </div>

          <h2>🎯 Component Examples</h2>
          <p>This project includes several example components that demonstrate different Storybook features:</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', margin: '1rem 0' }}>
            <div style={{ padding: '1rem', backgroundColor: '#fafafa', borderRadius: '8px', borderLeft: '4px solid #1ea7fd' }}>
              <h4 style={{ margin: '0 0 0.5rem 0' }}>🔘 Button Component</h4>
              <p style={{ margin: 0, color: '#666' }}>
                Demonstrates basic story writing, multiple variants, args usage, and interactive controls.
              </p>
            </div>
            
            <div style={{ padding: '1rem', backgroundColor: '#fafafa', borderRadius: '8px', borderLeft: '4px solid #51cf66' }}>
              <h4 style={{ margin: '0 0 0.5rem 0' }}>📋 Card Component</h4>
              <p style={{ margin: 0, color: '#666' }}>
                Shows complex component composition, image handling, and multiple content types.
              </p>
            </div>
            
            <div style={{ padding: '1rem', backgroundColor: '#fafafa', borderRadius: '8px', borderLeft: '4px solid #ff6b6b' }}>
              <h4 style={{ margin: '0 0 0.5rem 0' }}>📝 Input Component</h4>
              <p style={{ margin: 0, color: '#666' }}>
                Illustrates form components, validation states, and different input types.
              </p>
            </div>
            
            <div style={{ padding: '1rem', backgroundColor: '#fafafa', borderRadius: '8px', borderLeft: '4px solid #9c88ff' }}>
              <h4 style={{ margin: '0 0 0.5rem 0' }}>🔲 Modal Component</h4>
              <p style={{ margin: 0, color: '#666' }}>
                Demonstrates complex interactions, portal rendering, and state management.
              </p>
            </div>
          </div>

          <h2>📖 Documentation</h2>
          <p>
            For the complete guide, check out the <code>STORYBOOK_GUIDE.md</code> file in the project root. 
            It contains detailed explanations, code examples, and best practices.
          </p>

          <h2>🛠 Getting Started</h2>
          <div style={{ backgroundColor: '#f8f9fa', padding: '1rem', borderRadius: '8px', border: '1px solid #e9ecef' }}>
            <pre style={{ margin: 0, fontFamily: 'Monaco, Consolas, monospace' }}>
{`# Install dependencies
npm install

# Start Storybook
npm run storybook

# Start React app
npm run dev`}
            </pre>
          </div>

          <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#e7f3ff', borderRadius: '8px', border: '1px solid #b3d7ff' }}>
            <p style={{ margin: 0, fontWeight: 'bold' }}>
              💡 <strong>Pro Tip:</strong> Use the Controls panel below each story to interact with components and see how they behave with different props!
            </p>
          </div>
        </div>
      ),
    },
  },
};

export default meta;

export const Welcome = {};
