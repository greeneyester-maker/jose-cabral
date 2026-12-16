import { Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import Analyses from "./pages/analises";
import Livros from "./pages/livros";
import Glossario from "./pages/glossario";
import NotFound from "./pages/not-found";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/analises" element={<Analyses />} />
      <Route path="/livros" element={<Livros />} />
      <Route path="/glossario" element={<Glossario />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}