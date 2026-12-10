import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import './index.css'
import App from './App.jsx'
import { ClerkProvider } from '@clerk/react';
import { GlobalStyles, StyledEngineProvider } from '@mui/material';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ClerkProvider>
      <StyledEngineProvider enableCssLayer>
        <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
        <App />
      </StyledEngineProvider>
    </ClerkProvider>
  </BrowserRouter>
)
