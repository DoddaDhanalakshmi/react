import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import Customnavbar from './components/CustomNavbar.jsx';
import Customcurosel from './components/Customcorosel.jsx';
import { Customspinner } from './components/Customspinner.jsx';
import DisplayProduct from './components/fetching.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById('root')).render(
 <StrictMode>
   <Customnavbar/>
   <Customcurosel/>
   {/* {true?<DisplayProduct/>:<Customspinner/>} */}
   <Customspinner/>
   <DisplayProduct/>
  </StrictMode>
)
