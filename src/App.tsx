import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import { Button } from "./components/ui/button";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import ProductDetail from "./pages/ProductDetail";

function Navbar() {
  const location = useLocation();

  // biar tombol yang aktif beda warna
  const isActive = (path: string) =>
    location.pathname.startsWith(path) ? "bg-yellow-400 text-black" : "bg-gray-200 text-gray-700";

  return (
    <nav className="sticky top-0 z-10 bg-white shadow-md w-full flex gap-4 p-4 justify-center items-center border-b">
      <Button className={`${isActive("/")} hover:bg-yellow-300 font-semibold`}>
        <Link to="/">🏠 Home</Link>
      </Button>

      <Button className={`${isActive("/products")} hover:bg-green-300 font-semibold`}>
        <Link to="/products">🛠 Products</Link>
      </Button>

      <Button className={`${isActive("/cart")} hover:bg-yellow-300 font-semibold`}>
        <Link to="/cart">🛒 Cart</Link>
      </Button>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="max-w-5xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />}>
            <Route path=":productId" element={<ProductDetail />} />
          </Route>
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
