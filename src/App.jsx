import { BrowserRouter, Routes, Route, Navigate } from "react-router";

import "./App.css";

import Layout from "./components/template/Layout";
import Books from "./pages/Books";
import Bag from "./pages/Bag";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to={"/livros"} replace />} />
          <Route path="/livros" element={<Books />} />
          <Route path="/sacola" element={<Bag />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
