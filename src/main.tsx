import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import Homepage from "./pages/Homepage";
import CategoryPage from "./pages/CategoryPage";
import NewsDetailPage from "./pages/NewsDetailPage";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/cnn-news/:type" element={<CategoryPage />} />
        <Route path="/cnn-news/:type/:title" element={<NewsDetailPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  </StrictMode>,
);
