# Netflix Sign-In Page Clone

A pixel-perfect recreation of the Netflix sign-in page built with React and Tailwind CSS.

## Features

- **Exact Visual Replication**: Matches the Netflix sign-in page design with dark theme, red accents, and proper typography
- **Responsive Design**: Works on desktop and mobile devices
- **Interactive Elements**: Form validation, hover effects, and focus states
- **Modern React**: Built with functional components and hooks
- **Tailwind CSS**: Utility-first styling for maintainable code

## Screenshots

The component replicates the Netflix sign-in page with:
- Netflix logo in the top-left corner
- Dark semi-transparent form overlay
- Email and password input fields
- Red "Sign In" button
- "Remember me" checkbox and "Need help?" link
- "New to Netflix? Sign up now" section
- reCAPTCHA notice at the bottom

## Installation

1. Clone the repository or download the files
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to `http://localhost:5173`

3. The Netflix sign-in page will be displayed

## Project Structure

```
├── src/
│   ├── App.jsx              # Main app component
│   ├── NetflixSignIn.jsx    # Netflix sign-in component
│   ├── main.jsx             # React entry point
│   └── index.css            # Tailwind CSS imports
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── vite.config.js           # Vite configuration
└── index.html               # HTML template
```

## Customization

The component is fully customizable through Tailwind CSS classes. Key styling features:

- **Background**: Dark gradient with subtle pattern overlay
- **Form Container**: Semi-transparent black with backdrop blur
- **Input Fields**: Dark gray with focus states
- **Button**: Netflix red with hover effects
- **Typography**: White text with proper hierarchy

## Technologies Used

- **React 18**: Modern React with hooks
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast build tool and dev server
- **PostCSS**: CSS processing

## License

This project is for educational purposes only. Netflix is a registered trademark of Netflix, Inc.