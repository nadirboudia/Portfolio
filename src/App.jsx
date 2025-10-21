import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components/components";
import hero from "./assets/assets/herobg.png";
import { BrowserRouter } from "react-router-dom";
const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-[#050816]">
        <div
          className="bg-cover bg-no-repeat bg-center h-screen "
          style={{ backgroundImage: `url(${hero})` }}
        >
          <Navbar />
          <Hero  />
        </div>
        <About />
        <Experience />
        <Tech />
        <Works />
        <Feedbacks />
        <div className="relative z-0 ">
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
