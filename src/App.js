import Navbar from "./Components/Navbar/Navbar";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from "./Components/Navbar/Home";
import Products from "./Components/Navbar/Products";
import Clearance from "./Components/Navbar/Clearance";
import Signup from "./Components/Navbar/Signup";
import Contact from "./Components/Navbar/Contact";
import Login from "./Components/Navbar/Login";
function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/products" element={<Products/>}></Route>
        <Route path="/clearance" element={<Clearance/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path="/signup" element={<Signup/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
