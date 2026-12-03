import React from 'react'
import ReactDOM from 'react-dom/client'
import GoogleProfile from './google/GoogleProfile.jsx'
import './styles/google.css'
import { initAnalytics } from './analytics/posthog.js'

initAnalytics()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleProfile />
  </React.StrictMode>,
)
