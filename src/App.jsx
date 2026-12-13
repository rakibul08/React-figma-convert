import { useLayoutEffect } from "react";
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

if (typeof window !== "undefined") {
  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }
  if (
    window.location.pathname !== "/" ||
    window.location.hash !== "" ||
    window.history.state !== null
  ) {
    window.history.replaceState(null, "", "/");
  }
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

function App() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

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
