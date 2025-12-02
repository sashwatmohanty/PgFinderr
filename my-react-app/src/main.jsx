import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Pgfinder from './PgFinder/Pgfinder.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Pgfinder/>
  </StrictMode>,
)
