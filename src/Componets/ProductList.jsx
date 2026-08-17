function ProductList({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-2xl shadow-md hover:shadow-xl 
                     transition duration-300 overflow-hidden 
                     border border-gray-100 hover:-translate-y-1"
        >
          <div className="h-40 bg-blue-50 flex items-center justify-center">
            <span className="text-7xl">{product.emoji}</span>
          </div>

          <div className="p-6">
            <span className="inline-block bg-blue-100 text-blue-600 
                             text-sm font-medium px-3 py-1 rounded-full mb-3">
              {product.category}
            </span>

            <h2 className="text-xl font-bold text-gray-800 mb-2">
              {product.name}
            </h2>

            <div className="flex items-center justify-between mt-5">
              <p className="text-2xl font-bold text-blue-600">
                ₹{product.price}
              </p>

              <button
                className="bg-blue-600 hover:bg-blue-700 text-white 
                           font-semibold px-4 py-2 rounded-lg 
                           transition duration-200"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;