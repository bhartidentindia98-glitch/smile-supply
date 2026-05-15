import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);

  const whatsappNumber = "919211053154"; // yahan apna WhatsApp number daalna

  const products = [
    {
      id: 1,
      name: "Dental Chair",
      price: 85000,
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5",
    },
    {
      id: 2,
      name: "LED Curing Light",
      price: 4500,
      image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
    },
    {
      id: 3,
      name: "Dental Compressor",
      price: 18000,
      image: "https://images.unsplash.com/photo-1588771930296-88c2cb03f386",
    },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const sendWhatsAppOrder = () => {
    if (cart.length === 0) {
      alert("Please add products to cart first.");
      return;
    }

    const orderText = cart
      .map((item, index) => `${index + 1}. ${item.name} - ₹${item.price}`)
      .join("%0A");

    const message = `Hello, I want to order:%0A%0A${orderText}%0A%0ATotal: ₹${total}`;

    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-700 text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Smile Supply</h1>

        <div className="bg-white text-blue-700 px-4 py-2 rounded-xl font-bold">
          Cart: {cart.length}
        </div>
      </nav>

      <div className="p-8">
        <h2 className="text-4xl font-bold mb-2">Dental Equipment Store</h2>

        <p className="text-gray-600 mb-8">
          Premium Dental Products for Clinics & Hospitals
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                <h3 className="text-2xl font-semibold">{product.name}</h3>

                <p className="text-blue-700 text-xl mt-2 font-bold">
                  ₹{product.price}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="mt-4 w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl"
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold mb-4">Cart Summary</h2>

          {cart.length === 0 ? (
            <p>No products added.</p>
          ) : (
            <div>
              {cart.map((item, index) => (
                <div key={index} className="flex justify-between border-b py-2">
                  <span>{item.name}</span>
                  <span>₹{item.price}</span>
                </div>
              ))}

              <h3 className="text-2xl font-bold mt-4">Total: ₹{total}</h3>

              <button
                onClick={sendWhatsAppOrder}
                className="mt-5 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold"
              >
                Order on WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;