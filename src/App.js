import './App.css';
import Aboutus from './components/Aboutus';
import Navbar from './components/Navbar';
import TextForm from './components/textform';
import{
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
  Routes
} from "react-router-dom";

function App() {
  return ( 
  <>
  <Router>
  <Navbar title = "textUtils" aboutText = "About us"/>
  {/* <Navbar title = "TextUtils"/> */}
  {/* <Navbar/> */}
  <div className="container my-3">
    <Routes>
      <Route exact path="/Aboutus" element={<Aboutus/>}>
      </Route>
      <Route exact path='/' element={<TextForm heading = "Enter The Text To Analyze Below"/>}>
      </Route>
    </Routes>
  {/* <TextForm heading = "Enter The Text To Analyze Below"/> */}
  {/* <Aboutus/> */}
  </div>
  </Router>
    </>  
  );
}

export default App;
