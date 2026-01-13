import { useEffect, useMemo, useState } from "react";
import ProductList from "./Components/ProductList";
import SearchBar from "./Components/SearchBar";
import CategoryFilter from "./Components/CategoryFilter";
import SortByPrice from "./Components/SortByPrice";

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [text, setText] = useState("");
  const [category, setCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("none");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // ✅ ONE useMemo for ALL derived logic
  const filteredProducts = useMemo(() => {
    let result = products;

    // category filter
    if (category !== "all") {
      result = result.filter((item) => item.category === category);
    }

    // search filter
    if (text) {
      const query = text.toLowerCase();
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
    }

    // sort
    if (sortOrder === "low-high") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "high-low") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, category, text, sortOrder]);

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">
          Products Explorer
        </h1>

        <SearchBar text={text} setText={setText} />
        <CategoryFilter category={category} setCategory={setCategory} />
        <SortByPrice sortOrder={sortOrder} setSortOrder={setSortOrder} />

        <ProductList products={filteredProducts} />
      </div>
    </div>
  );
};

export default App;
