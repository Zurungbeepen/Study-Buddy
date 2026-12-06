import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import LandingPage from "./Page/LandingPage";
import About from "./Page/About";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Explore from "./Page/Explore";
import Contact from "./Page/Contact";
import Login from "./Page/Login";
import Signup from "./Page/Signup";
import AdminDashboard from "./Page/AdminDashboard"; 
import { Toaster } from "react-hot-toast";


import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />

            {/* <Route path="/signup" element={<Signup />} /> */}

            {/*  */}
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
