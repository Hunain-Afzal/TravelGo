
  
  import BookingHistory from "./Pages/BookingHistory";
  import { useEffect } from "react";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Booking from "./Pages/Booking";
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
    if (currentPath === "/about") {
      document.title = "About | TravelGo";
    } else if (currentPath === "/contact") {
      document.title = "Contact | TravelGo";
    } else if (currentPath === "/booking") {
      document.title = "Booking | TravelGo";
    } else {
      document.title = "TravelGo";
    }
  }, [currentPath]);

  let page = <Home />;

  if (currentPath === "/about") {
    page = <About />;
  } else if (currentPath === "/contact") {
    page = <Contact />;
  } else if (currentPath === "/booking") {
    page = <Booking />;
  }
  else if (currentPath === "/booking-history") {
  page = <BookingHistory />;
}

  return (
    <>
      {page}
      <Footer />
    </>
  );
}

export default App;
