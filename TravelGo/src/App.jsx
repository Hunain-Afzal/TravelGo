import { useEffect } from "react";
import Home from "./Pages/Home";
import Destinations from "./Pages/Destinations";
import Packages from "./Pages/Packages";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Footer from "./Components/Footer";
import "./Styles/Responsive.css";

function normalizePath(pathname) {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1).toLowerCase();
  }
  return pathname.toLowerCase();
}

function App() {
  const currentPath = normalizePath(window.location.pathname);

  useEffect(() => {
    if (currentPath === "/destinations") {
      document.title = "Destinations | TravelGo";
    } else if (currentPath === "/packages") {
      document.title = "Packages | TravelGo";
    } else if (currentPath === "/about") {
      document.title = "About | TravelGo";
    } else if (currentPath === "/contact") {
      document.title = "Contact | TravelGo";
    } else {
      document.title = "TravelGo";
    }
  }, [currentPath]);

  let page = <Home />;
  if (currentPath === "/destinations") {
    page = <Destinations />;
  } else if (currentPath === "/packages") {
    page = <Packages />;
  } else if (currentPath === "/about") {
    page = <About />;
  } else if (currentPath === "/contact") {
    page = <Contact />;
  }

  return (
    <>
      {page}
      <Footer />
    </>
  );
}

export default App;
