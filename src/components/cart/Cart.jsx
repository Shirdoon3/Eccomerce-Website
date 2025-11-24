import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../../featurs/cartSlice';
import { AiOutlineDelete } from 'react-icons/ai';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { products, total } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (products.length === 0) return toast.error("Cart-ku waa madhan!");

    toast.success('Thanks for your purchase! 🎉', {
      onClose: () => {
        // Clear cart
        dispatch(clearCart());
        // Redirect to products page
        navigate('/product'); // <-- bedel '/products' haddii page kale uu yahay
      },
      autoClose: 3000, // Toast-ka 3 ilbiriqsi ayuu muuqanayaa
    });
  };

  return (
    <div className="max-w-4xl mx-auto mt-28">
      <div className="flex space-x-6">
        {/* Cart Items */}
        <div className="w-3/4">
          <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
          {products.length === 0 ? (
            <p className="text-gray-500">Cartku waa madhan 😢</p>
          ) : (
            products.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white p-4 mb-3 shadow rounded"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1 ml-4">
                  <h2 className="font-semibold">{item.name}</h2>
                  <p className="text-gray-600">${item.price}</p>
                </div>
                <div className="text-lg font-bold">x{item.quantity}</div>
                <button
                  className="text-red-600 hover:text-red-800 text-xl ml-6"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  <AiOutlineDelete size={22} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Total */}
        <div className="w-1/4 bg-gray-100 p-4 shadow rounded h-fit">
          <h2 className="text-xl font-bold mb-4">Total</h2>
          <p className="text-lg font-semibold">${total.toFixed(2)}</p>
          <button
            className="mt-4 w-full py-2 bg-green-600 text-white rounded"
            onClick={handleCheckout}
          >
            Checkout
          </button>
        </div>
      </div>

      <ToastContainer position="top-right" />
    </div>
  );
};

export default Cart;
