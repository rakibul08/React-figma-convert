import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RootLayOut from "./loyouts/RootLayOut";
import About from "./pages/About";
import Error from "./pages/Error";
import Skills from "./pages/Skills";
import Work from "./pages/Work";



function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<RootLayOut />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="skills" element={<Skills />} />
          <Route path="work" element={<Work />} />
         
          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
