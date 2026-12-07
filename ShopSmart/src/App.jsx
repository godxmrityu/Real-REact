import { useState, useEffect, useContext } from "react";
import { CartProvider, CartContext } from "./CartContext";
import ProductDetails from "./ProductDetails";
import Cart from "./Cart";
import "./App.css";

function MainApp() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [showCart, setShowCart] = useState(false);

  const { addToCart, totalItems } = useContext(CartContext);
  const limit = 12;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  useEffect(() => {
    setLoading(true);
    const skip = (page - 1) * limit;
    let url = "";

    if (debouncedSearch !== "") {
      url = `https://dummyjson.com/products/search?q=${debouncedSearch}&limit=${limit}&skip=${skip}`;
    } else if (category !== "all") {
      url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
    } else {
      url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
    }

    if (sort !== "") {
      const parts = sort.split("-");
      url = url + `&sortBy=${parts[0]}&order=${parts[1]}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (page === 1) {
          setProducts(data.products);
        } else {
          setProducts((prev) => [...prev, ...data.products]);
        }
        setHasMore(skip + data.products.length < data.total);
        setLoading(false);
      });
  }, [page, debouncedSearch, category, sort]);

  useEffect(() => {
    function handleScroll() {
      const nearBottom =
        window.innerHeight + document.documentElement.scrollTop + 100 >=
        document.documentElement.scrollHeight;

      if (nearBottom && !loading && hasMore && !showCart && !selectedId) {
        setPage((prev) => prev + 1);
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore, showCart, selectedId]);

  return (
    <div className="container">
      <div className="header">
        <h1
          onClick={() => {
            setSelectedId(null);
            setShowCart(false);
          }}
        >
          ShopSmart
        </h1>
        <button onClick={() => setShowCart(!showCart)}>
          Cart ({totalItems})
        </button>
      </div>

      {showCart ? (
        <Cart closeCart={() => setShowCart(false)} />
      ) : selectedId ? (
        <ProductDetails
          productId={selectedId}
          goBack={() => setSelectedId(null)}
        />
      ) : (
        <div>
          <div className="filters">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCategory("all");
              }}
            />

            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setSearch("");
                setPage(1);
              }}
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
            >
              <option value="">Sort By</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Rating: High to Low</option>
              <option value="rating-asc">Rating: Low to High</option>
            </select>
          </div>

          <div className="grid">
            {products.map((item) => (
              <div key={item.id} className="card">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  onClick={() => setSelectedId(item.id)}
                />
                <h3 onClick={() => setSelectedId(item.id)}>{item.title}</h3>
                <p>${item.price}</p>
                <p>Rating: {item.rating}</p>
                <button onClick={() => addToCart(item)}>Add to Cart</button>
              </div>
            ))}
          </div>

          {loading && (
            <p className="status-msg">
              {page === 1 ? "Loading products..." : "Loading more products..."}
            </p>
          )}

          {!loading && products.length === 0 && (
            <p className="status-msg">No products found.</p>
          )}

          {!loading && !hasMore && products.length > 0 && (
            <p className="status-msg end-msg">No more products to show.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MainApp />
    </CartProvider>
  );
}