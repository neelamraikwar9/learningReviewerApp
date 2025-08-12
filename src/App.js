//We are making reviewer App
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import './App.css';
import { ReviewProvider } from "./contexts/ReviewContext";


import Report from './pages/Report';
import Pending from "./pages/Pending";
import Review from "./pages/Review2";
import Nav from "./components/Nav";


function App() {
  


  return ( // Here we rapped the entire app in ReviewContext Provider. We have to give value that's why provider.
    <ReviewProvider>
    <Router>
    <Nav/>
    <Routes>
      <Route path="/" element={<Report />}></Route>
      <Route path="/pending" element={<Pending />}></Route>
      <Route path="/review" element={<Review />}></Route>
    </Routes>
    </Router> 
    </ReviewProvider>
  );
}

export default App;
