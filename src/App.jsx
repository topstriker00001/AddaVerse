import Messages from "./pages/Messages";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Profile from "./pages/Profile";

import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <div
      style={{
        background: "#0f172a",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>

      <Footer />
    </div>
  );
}