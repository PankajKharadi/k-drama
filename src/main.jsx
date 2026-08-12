import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import {App} from './App.jsx'
//import {WebSeries} from './WebSeries.jsx'
// import {ToggleSwitch} from '../toggle-switch/toggleSwitch.jsx'
// import {ToDo} from '../src/toDo/toDo.jsx'
// import { UseReff } from './useRef/home.jsx'
// import {ForwardRef} from './useRef/forwardRef.jsx'
import { DramaApi } from './pages/k-drama.jsx'
import { SearchProvider } from './pages/SearchData.jsx'

//import {Pokemon} from '../src/apiProject/Card.jsx'

createRoot(document.getElementById('root')).render(
  <SearchProvider>
    <StrictMode>
        <App  />
    </StrictMode>
  </SearchProvider>
)