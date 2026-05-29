import { BrowserRouter, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.css'; 
import './Components/Design_Sheet.css';
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import ImageSlider from "./Components/ImageSlider";
import Form from "./Pages/Contact";
import Info from "./Components/Info";
import Info_2 from "./Components/Info_2";
import About from "./Pages/About";
import Footer from "./Components/Footer";
import FullImage from "./Components/FullImage";
import HeroVideo from "./Components/HeroVideo";
import Projects from "./Pages/Projects";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";


function App() {
  return (
    <>
    <BrowserRouter>
    <Header/>
    
    <Routes>
          {/* For Home Page */}
          <Route path="/" element={<> 
          <Hero/> 
          <Info/>
          <FullImage/>
          <Info_2/>
          <ImageSlider images={["/Images/B.webp","/Images/G.webp","/Images/C.webp","/Images/D.webp" ]}/>
          <br></br>
          <br></br>
          <HeroVideo/>
          <Footer/> 
          </>
          }/>
          
          {/* For Other Pages */}
          <Route path="/Projects" element={<Projects/>}/>
          <Route path="/Contact" element={<Form/>} />
          <Route path="/About" element={<About/>} />
          <Route path="/Login" element={<Login/>}/>
          <Route path="/Dashboard" element={<Dashboard/>}/>
    </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;


