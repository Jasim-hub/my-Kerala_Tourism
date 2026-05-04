
import './App.css';
import { BrowserRouter as Router,Routes,Route, } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css'
import Webpage from './components/web';
import Login from './components/login';
import Kerala from './components/kerala ';
import Allapye from './components/allapye';
import Hill from './components//hill';



function App() {
  return (
    <div>
      

  <Router>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/main'element={<Webpage/>}/>
      <Route path='/ker'element={<Kerala/>}/>
      <Route path='/all'element={<Allapye/>}/>
      <Route path='/hill'element={<Hill/>}/>
    </Routes>
  </Router>
 
  {/* // <div><Con/></div> */}




    </div>
  );
}

export default App;
