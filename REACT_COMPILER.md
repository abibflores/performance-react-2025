# React Compiler Setup Guide

## Overview

React Compiler is an experimental compiler that automatically optimizes React components by memoizing values and callbacks, reducing the need for manual `useMemo`, `useCallback`, and `React.memo` optimizations.

## Installation

### 1. Install Dependencies

```bash
npm install react-compiler-runtime@rc
```

### 2. Install Dev Dependencies

```bash
npm install --save-dev babel-plugin-react-compiler@rc
```

## Configuration

### Babel Configuration

Create or update your `babel.config.js`:

```javascript
module.exports = {
  plugins: [
    [
      "babel-plugin-react-compiler",
      {
        target: "18", // React 18 compatibility
      },
    ],
    // ... other plugins
  ],
};
```

### Vite Configuration

For Vite projects, add the Babel configuration to your `vite.config.js`:

```javascript
export default {
  // ... other config
  esbuild: {
    // Disable esbuild for JSX to use Babel instead
    jsx: "automatic",
  },
  babel: {
    plugins: [
      [
        "babel-plugin-react-compiler",
        {
          target: "18",
        },
      ],
    ],
  },
};
```

## Package.json Dependencies

### Dependencies

```json
{
  "react-compiler-runtime": "rc"
}
```

### Dev Dependencies

```json
{
  "babel-plugin-react-compiler": "rc"
}
```

## Usage

Once configured, React Compiler will automatically optimize your components. No code changes are required - the compiler works behind the scenes to:

- Automatically memoize expensive calculations
- Optimize re-renders
- Reduce bundle size through dead code elimination

## Important Notes

- This is currently a **Release Candidate (RC)** version
- React Compiler is experimental and may have breaking changes
- Always test thoroughly in your development environment
- Consider using feature flags for gradual rollout in production

## Troubleshooting

If you encounter issues:

1. Ensure you're using React 18 or later
2. Check that Babel is properly configured
3. Verify all dependencies are installed correctly
4. Check the browser console for compilation errors
