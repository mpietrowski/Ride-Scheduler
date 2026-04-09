import { StrictMode } from 'react' // Importing StrictMode for better React debugging
import { createRoot } from 'react-dom/client' // This is used to render the app to the DOM
import './index.css' // Global CSS file
import App from './Frontend/App.jsx' // Importing App from Frontend folder (per instructor structure)

// This connects React to the root div in index.html
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App /> {/* This renders the main App component */}
  </StrictMode>,
)