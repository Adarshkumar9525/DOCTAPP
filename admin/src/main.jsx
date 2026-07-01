
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import {BrowserRouter} from 'react-router-dom'
// import AdminContextProvider from './context/AdminContext.jsx'
// import DoctorContextProvider from './context/DoctorContext.jsx'

// createRoot(document.getElementById('root')).render(
//   <BrowserRouter>
//   <AdminContextProvider>
//     <DoctorContextProvider>
//     <App />
//     </DoctorContextProvider>
//    </AdminContextProvider>
//   </BrowserRouter>
// )

import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

import AdminContextProvider from './context/AdminContext.jsx'
import DoctorContextProvider from './context/DoctorContext.jsx'
import AppContextProvider from './context/AppContext.jsx'   // ⭐ add this

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppContextProvider>      {/* ⭐ ADD THIS */}
      <AdminContextProvider>
        <DoctorContextProvider>
          <App />
        </DoctorContextProvider>
      </AdminContextProvider>
    </AppContextProvider>
  </BrowserRouter>
)
