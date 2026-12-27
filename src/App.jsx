import "./App.css";

import Home from "./SitePages/homePage";
import CompSci from "./SitePages/compsciPage";
import Skills from "./SitePages/skillsPage";
import PhotoVideo from "./SitePages/photovideoPage";
import AboutMe from "./SitePages/aboutmePage";
import Resume from "./SitePages/resumePage";

import NavBar from "./UIComponents/navBar";
import ScrollToTop from "./UIComponents/scrollToTop";
import ContactFooter from "./UIComponents/contactFooter";

import { Route, Routes } from "react-router-dom";

export default function App() {
  return (
    // Fill the screen (minus the body's 15px bottom margin) so the footer sits at the bottom
    <div className="container m-auto flex min-h-[calc(100svh-15px)] flex-col">
      <ScrollToTop />
      <NavBar />
      <main className="flex flex-1 flex-col pt-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<CompSci />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/photovideo" element={<PhotoVideo />} />
          <Route path="/aboutme" element={<AboutMe />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </main>
      <ContactFooter />
    </div>
  );
}
