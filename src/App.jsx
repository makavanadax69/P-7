import ProductList from "./Componets/ProductList";

function App() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 2499,
      category: "Electronics",
      emoji: "🎧",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 3999,
      category: "Electronics",
      emoji: "⌚",
    },
    {
      id: 3,
      name: "Running Shoes",
      price: 2999,
      category: "Fashion",
      emoji: "👟",
    },
    {
      id: 4,
      name: "Backpack",
      price: 1499,
      category: "Accessories",
      emoji: "🎒",
    },
    {
      id: 5,
      name: "Coffee Mug",
      price: 599,
      category: "Home",
      emoji: "☕",
    },
    {
      id: 6,
      name: "Sunglasses",
      price: 1999,
      category: "Fashion",
      emoji: "🕶️",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Our Products
          </h1>

          <p className="text-gray-500">
            Products displayed dynamically using map()
          </p>
        </div>

        <ProductList products={products} />
      </div>
    </div>
  );
}

export default App;