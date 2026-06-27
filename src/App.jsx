import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Homepage from "./pages/homepage";
import Work from "./pages/workpage";
import NavBar from "./components/Navbar";
import CursorFollower from "./components/CursorFollower";
import About from "./pages/aboutpage";
import Contact from "./pages/contactpage";
import WorkDetails from "./pages/detailsPage";

function Layout() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <>
      {!isHome && <NavBar />}
      <main>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<WorkDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CursorFollower />
      <Layout />
    </BrowserRouter>
  );
}
