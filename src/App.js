// react
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Link,
  useLocation,
} from "react-router-dom";

// components
import ProductsPage from "./pages/ProductsPage";
import PricesPage from "./pages/PricesPage";
import MinRecentPage from "./pages/MinRecentPage";

// styles
import "./App.css";

function Sidebar() {
  const location = useLocation();
  return (
    <aside className="sidebar">
      <span className="header-icon" role="img" aria-label="price tag">
        💲
      </span>
      <div className="sidebar-title">PriceWatch Lite</div>
      <nav className="sidebar-nav">
        <Link
          to="/"
          className={`sidebar-link${
            location.pathname === "/" ? " active" : ""
          }`}
        >
          Produtos
        </Link>
        <Link
          to="/prices"
          className={`sidebar-link${
            location.pathname === "/prices" ? " active" : ""
          }`}
        >
          Preços
        </Link>
        <Link
          to="/recent"
          className={`sidebar-link${
            location.pathname === "/recent" ? " active" : ""
          }`}
        >
          Menores Preços
        </Link>
      </nav>
    </aside>
  );
}

function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/prices" element={<PricesPage />} />
          <Route path="/recent" element={<MinRecentPage />} />
        </Routes>
        <footer>
          &copy; {new Date().getFullYear()} PriceWatch Lite &mdash; Sistema de
          cadastro de produtos e preços
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
