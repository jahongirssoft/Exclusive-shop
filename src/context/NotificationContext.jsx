import { createContext, useCallback, useContext, useState } from 'react'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'

const NotificationContext = createContext(null)

export function NotificationProvider({ children }) {
  const [message, setMessage] = useState(null)

  const notify = useCallback((text) => {
    setMessage(text)
  }, [])

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      <Snackbar
        open={Boolean(message)}
        autoHideDuration={2500}
        onClose={() => setMessage(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setMessage(null)}>
          {message}
        </Alert>
      </Snackbar>
    </NotificationContext.Provider>
  )
}

export function useNotify() {
  return useContext(NotificationContext)
}
