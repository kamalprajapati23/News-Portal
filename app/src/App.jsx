import React from "react";
import { BrowserRouter , Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";       // ✅ Sahi path diya gaya
import Login from "./components/Login";
import Home from "./components/Home";
import LatestVideo from "./components/LetestVideo";

// import About from "./components/About";
import NewsCategory from "./components/NewsCotegory";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <footer/>
    
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/News" element={<NewsCategory />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
