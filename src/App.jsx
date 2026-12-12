import { BrowserRouter, Routes, Route } from "react-router";

import "./App.css";

import Layout from "./components/template/Layout";
import Books from "./pages/Books";
import Bag from "./pages/Bag";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <h1>Livraria Marcador</h1>
                <p>Teste parágrafo</p>
              </>
            }
          />
          <Route path="/livros" element={<Books />} />
          <Route path="/sacola" element={<Bag />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
