
import {Route,Routes } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import Aboutus from './Aboutus';
import Contact from './Contact';
import CreateRequest from './createRequest';
import Myrequest from "./Myrequest"
function App() {
  return (
    <div>
      
      
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="/aboutus" element={<Aboutus/>}></Route>
       <Route path="/create" element={<CreateRequest/>}></Route>
       <Route path="/my-orders" element={<Myrequest/>}></Route>
      </Routes>
  
    </div>
  );
}

export default App;
