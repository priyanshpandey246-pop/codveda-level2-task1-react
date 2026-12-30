import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

const API_URL = "https://dummyjson.com/products?limit=30";

function App() {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadProducts() {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data.products);
    } catch (err) {
      setError("Products load nahi hue. Internet check karke dobara try karo.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const text = `${product.title} ${product.description} ${product.category}`.toLowerCase();
    return text.includes(searchText.trim().toLowerCase());
  });

  return (
    <div className="page">
      <header className="site-header">
        <h1>Product Explorer</h1>
        <p>Browse products loaded from a demo API.</p>
      </header>

      <section className="toolbar">
        <input
          type="search"
          placeholder="Search products..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <button onClick={loadProducts} disabled={isLoading}>
          Reload products
        </button>
      </section>

      {isLoading && <p className="status">Loading products...</p>}

      {error && <p className="status error">{error}</p>}

      {!isLoading && !error && (
        <>
          <p className="status">
            Showing {filteredProducts.length} of {products.length} products.
          </p>

          <section className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        </>
      )}
    </div>
  );
}

export default App;