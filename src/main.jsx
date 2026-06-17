import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Provider } from 'react-redux';
import './index.css';
import App from './App.jsx';
import { store } from './store/index.js';
import { NotificationProvider } from './context/NotificationContext.jsx';
import { AdminAuthProvider } from './context/AdminAuthContext.jsx';

const theme = createTheme({
  palette: {
    primary: {
      main: '#db4444',
    },
  },
  typography: {
    fontFamily: '"Poppins", "Inter", system-ui, sans-serif',
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <NotificationProvider>
          <AdminAuthProvider>
            <Provider store={store}>
              <App />
            </Provider>
          </AdminAuthProvider>
        </NotificationProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
