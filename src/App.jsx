import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import ComponentPreview from "./pages/ComponentPreview";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        <Route path=":componentId" element={<ComponentPreview />}/>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}