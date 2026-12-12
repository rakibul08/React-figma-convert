import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RootLayOut from "./loyouts/RootLayOut";
import About from "./pages/About";
import Error from "./pages/Error";
import Skills from "./pages/Skills";
import Work from "./pages/Work";
import Experience from "./loyouts/Experience";
import Contact from "./loyouts/Contact";



function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<RootLayOut />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="skills" element={<Skills />} />
          <Route path="work" element={<Work />} />
          <Route path="Experience" element={<Experience />} />
          <Route path="Contact" element={<Contact />} />
         
          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
