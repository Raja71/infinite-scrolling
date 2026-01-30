import { use, useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const hasFetchedRef = useRef(false);
  const LIMIT = 22;
  const fetchProducts = async () => {
    if (loading) return;
    setLoading(true);
    const res = await fetch(
      `https://dummyjson.com/products?limit=${LIMIT}&skip=${page * LIMIT}`,
    );
    const products = await res.json();
    setProducts((prev) => [...prev, ...products.products]);

    if (products.products.length < LIMIT) {
      setHasMore(false);
    }
    setPage((page) => page + 1);
    setLoading(false);
  };

  useEffect(() => {
    if (hasFetchedRef.current) return;
    hasFetchedRef.current = true;
    fetchProducts();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 200 &&
        hasMore &&
        !loading
      ) {
        fetchProducts();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [hasMore, loading]);

  return (
    <div className="">
      {products.length > 0 && (
        <div className="grid grid-cols-4 gap-4">
          {products.map((product, index) => (
            <div key={index} className="shadow-md p-4">
              <img src={product.images[0]} height="100" width="100" alt="any" />
              <p className="text-black text-lg">{product.title}</p>
            </div>
          ))}
        </div>
      )}

      {loading && <p className="py-5 text-green-600 text-center">Loading...</p>}
    </div>
  );
}

export default App;
