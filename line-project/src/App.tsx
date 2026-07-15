import type { ReactNode } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
import CatalogPage from "./components/catalog/CatalogPage";
import CategoryPage from "./components/catalog/CategoryPage";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ContatoPage from "./components/pages/ContatoPage";
import OrcamentoPage from "./components/pages/OrcamentoPage";
import PedidosPage from "./components/pages/PedidosPage";
import HomePage from "./components/home/HomePage";

const HomeLayout = () => (
  <div className="min-h-screen bg-[#f7ebe8]">
    <Header />
    <main>
      <HomePage />
    </main>
    <Footer />
  </div>
);

const InteriorLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-[#fceee8]">
    {children}
    <Footer />
  </div>
);

/** Subcategorias ainda caem na página da categoria-pai */
const CategorySubRedirect = () => {
  const { slug } = useParams();
  return <Navigate to={`/catalogo/${slug ?? ""}`} replace />;
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeLayout />} />
        <Route
          path="/catalogo"
          element={
            <InteriorLayout>
              <CatalogPage />
            </InteriorLayout>
          }
        />
        <Route
          path="/catalogo/:slug"
          element={
            <InteriorLayout>
              <CategoryPage />
            </InteriorLayout>
          }
        />
        <Route
          path="/catalogo/:slug/:sub"
          element={<CategorySubRedirect />}
        />
        <Route
          path="/pedidos"
          element={
            <InteriorLayout>
              <PedidosPage />
            </InteriorLayout>
          }
        />
        <Route
          path="/orcamento"
          element={
            <InteriorLayout>
              <OrcamentoPage />
            </InteriorLayout>
          }
        />
        <Route
          path="/contato"
          element={
            <InteriorLayout>
              <ContatoPage />
            </InteriorLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
