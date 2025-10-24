# 🎨 Complete Storybook with React.js A-Z Guide

A comprehensive, hands-on guide to mastering Storybook with React.js, covering everything from basic setup to advanced techniques and best practices. This project includes working examples, detailed documentation, and real-world patterns.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation
```bash
# Clone or download this project
# Navigate to project directory
cd storybook-react-guide

# Install dependencies
npm install

# Start Storybook development server
npm run storybook

# Start React development server
npm run dev
```

## 📖 What's Included

### Components
- **Button** - Interactive button component with multiple variants
- **Card** - Flexible card component with images, actions, and different styles

### Documentation
- **Complete A-Z Guide** - See `STORYBOOK_GUIDE.md` for comprehensive documentation
- **Interactive Examples** - Live examples in Storybook stories
- **Best Practices** - Real-world patterns and techniques

### Features Demonstrated
- ✅ Basic story writing
- ✅ Advanced args and controls
- ✅ Multiple component variants
- ✅ Interactive documentation
- ✅ Accessibility testing
- ✅ Responsive design testing
- ✅ Custom styling and theming
- ✅ Component composition
- ✅ PropTypes documentation

## 🛠 Available Scripts

### Development
```bash
npm run dev          # Start React development server
npm run storybook    # Start Storybook development server
```

### Building
```bash
npm run build        # Build React app for production
npm run build-storybook  # Build Storybook for deployment
```

### Testing & Quality
```bash
npm run lint         # Run ESLint
npm run preview      # Preview production build
```

## 📁 Project Structure

```
storybook-react-guide/
├── .storybook/          # Storybook configuration
│   ├── main.js         # Main Storybook config
│   └── preview.js      # Global decorators and parameters
├── src/
│   ├── components/     # React components
│   │   ├── Button/     # Button component
│   │   │   ├── Button.jsx
│   │   │   ├── Button.css
│   │   │   └── Button.stories.js
│   │   └── Card/       # Card component
│   │       ├── Card.jsx
│   │       ├── Card.css
│   │       └── Card.stories.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── STORYBOOK_GUIDE.md  # Complete A-Z documentation
├── package.json
└── README.md
```

## 🎯 Learning Objectives

This project teaches you how to:

### Basics
- Set up Storybook with React and Vite
- Write your first component stories
- Use args and controls for interactivity
- Configure Storybook addons

### Intermediate
- Create complex component variations
- Use decorators and parameters
- Implement responsive design testing
- Document components effectively

### Advanced
- Build interaction tests
- Create custom addons
- Deploy Storybook to production
- Integrate with CI/CD pipelines
- Implement accessibility testing

## 🔧 Configuration

### Storybook Configuration
The project uses:
- **@storybook/react-vite** - React + Vite framework
- **addon-essentials** - Core addons bundle
- **addon-interactions** - Interaction testing
- **addon-links** - Story navigation

### Customizations
- Dark theme configuration
- Centered layout for component stories
- Automatic documentation generation
- Custom viewport configurations

## 📚 Documentation

### Complete Guide
See [`STORYBOOK_GUIDE.md`](./STORYBOOK_GUIDE.md) for:
- Detailed installation instructions
- Step-by-step tutorials
- Advanced techniques
- Best practices
- Troubleshooting guide
- Deployment strategies

### Component Examples
Each component includes:
- Multiple story variations
- Interactive controls
- Accessibility considerations
- Responsive behavior
- Usage documentation

## 🌐 Deployment

### Build Storybook
```bash
npm run build-storybook
```

### Deploy Options
- **Netlify**: Drag & drop the `storybook-static` folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Use the provided GitHub Action
- **Custom Server**: Serve the static files

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Add or improve components and stories
4. Update documentation
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🔗 Resources

- [Storybook Documentation](https://storybook.js.org/docs)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)

## 💡 Tips

- Start Storybook with `npm run storybook`
- Components are in `src/components/`
- Stories end with `.stories.js`
- Check the complete guide for advanced techniques
- Use the Controls panel to interact with components

Happy coding! 🚀
