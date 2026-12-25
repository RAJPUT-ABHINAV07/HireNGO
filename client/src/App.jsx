import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import OpportunitiesPage from "./pages/OpportunitiesPage";
import NGOPartnersPage from "./pages/NGOPartnersPage";
import ContactPage from "./pages/ContactPage";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import JobDirectory from "./pages/JobDirectory";
import JobDetails from "./pages/JobDetails";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/opportunities" element={<Layout><OpportunitiesPage /></Layout>} />
        <Route path="/ngo-partners" element={<Layout><NGOPartnersPage /></Layout>} />
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
        <Route path="/terms" element={<Layout><Terms /></Layout>} />
        <Route path="/privacy" element={<Layout><Privacy /></Layout>} />
        <Route path="/jobs" element={<Layout><JobDirectory /></Layout>} />
        <Route path="/jobs/:id" element={<Layout><JobDetails /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}
