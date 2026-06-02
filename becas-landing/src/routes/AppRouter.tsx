import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import MbaPage from "../pages/MbaPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mba" element={<MbaPage />} />
      </Routes>
    </BrowserRouter>
  );
}