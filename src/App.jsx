import { Routes, Route, Navigate } from "react-router-dom";
import Starter from "./components/starter/Starter";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Starter />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}