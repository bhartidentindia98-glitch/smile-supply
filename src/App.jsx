import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const whatsappNumber = "91XXXXXXXXXX";

  const products = [
    {
      id: 1,
      name: "Dental Chair",
      price: 85000,
      description: "Premium hydraulic dental chair for clinics.",
      image:
        "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5",
    },
    {
      id: 2,
      name: "LED Curing Light",
      price: 4500,
      description: "High power LED curing light for dentists.",
      image:
        "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
    },
    {
      id: 3,
      name: "Dental Compressor",
      price: 18000,
      description: "Silent dental compressor machine.",
      image:
        "https://images.unsplash.com/photo-1588771930296-88c2cb03f386",
    },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const sendWhatsAppOrder = () => {
    if (cart.length === 0) {
      alert("Please add products first.");
      return;
    }

    const items = cart
      .map((item, index) => `${index + 1}. ${item.name} - ₹${item.price}`)
      .join("%0A");

    const message = `Hello,%0AI want to order:%0A%0A${items}%0A%0ATotal: ₹${total}`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${message}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-blue-700 text-white px-8 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold">
          Smile Supply
        </h1>

        <div className="bg-white text-blue-700 px-4 py-2 rounded-xl font-bold">
          Cart: {cart.length}
        </div>
      </nav>

      {/* Hero */}
      <div className="bg-blue-100 p-10 text-center">
        <h2 className="text-5xl font-bold mb-4">
          Dental Equipment Store
        </h2>

        <p className="text-gray-700 text-lg">
          Premium Dental Products for Clinics & Hospitals
        </p>
      </div>

      {/* Products */}
      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-60 object-cover"
            />

            <div className="p-5">

              <h3 className="text-2xl font-semibold">
                {product.name}
              </h3>

              <p className="text-blue-700 text-xl font-bold mt-2">
                ₹{product.price}
              </p>

              <div className="flex gap-3 mt-4">

                <button
                  onClick={() => addToCart(product)}
                  className="flex-1 bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl"
                >
                  Add To Cart
                </button>

                <button
                  onClick={() => setSelectedProduct(product)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 py-3 rounded-xl"
                >
                  Details
                </button>

              </div>
            </div>
          </div>
        ))}

      </div>

      {/* Cart Section */}
      <div className="p-8">

        <div className="bg-white p-6 rounded-2xl shadow-lg">

          <h2 className="text-3xl font-bold mb-4">
            Cart Summary
          </h2>

          {cart.length === 0 ? (
            <p>No products added.</p>
          ) : (
            <div>

              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b py-3"
                >
                  <div>
                    <h3 className="font-semibold">
                      {item.name}
                    </h3>

                    <p>₹{item.price}</p>
                  </div>

                  <button
                    onClick={() => removeFromCart(index)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                  >
                    Remove
                  </button>
                </div>
              ))}

              <h3 className="text-2xl font-bold mt-5">
                Total: ₹{total}
              </h3>

              <button
                onClick={sendWhatsAppOrder}
                className="mt-5 w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg"
              >
                Order on WhatsApp
              </button>

            </div>
          )}

        </div>

      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-5">

          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative">

            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-3 right-3 text-xl"
            >
              ✕
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-60 object-cover rounded-xl"
            />

            <h2 className="text-3xl font-bold mt-4">
              {selectedProduct.name}
            </h2>

            <p className="text-blue-700 text-2xl font-bold mt-2">
              ₹{selectedProduct.price}
            </p>

            <p className="text-gray-600 mt-4">
              {selectedProduct.description}
            </p>

            <button
              onClick={() => addToCart(selectedProduct)}
              className="mt-6 w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl"
            >
              Add To Cart
            </button>

          </div>

        </div>
      )}

      {/* Footer */}
      <footer className="bg-blue-700 text-white text-center p-5 mt-10">
        © 2026 Smile Supply | Dental Products Online
      </footer>

    </div>
  );
}

export default App;