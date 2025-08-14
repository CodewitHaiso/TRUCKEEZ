import './css/all.min.css';
import './css/fontawesome.min.css';
import './global.css';
import './function.js';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './pages/Home.jsx';
import ResponsiveNavbar from './pages/Navbar.jsx';
import Footer from "./pages/footer.jsx";
 

const App = () => {
  return (
    <Router basename="/TRUCKEEZ">
      <ResponsiveNavbar />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      <Footer/>  
    </Router>
  );
};

export default App;
