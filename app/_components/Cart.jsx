import React, { useContext } from 'react';
import { CartContext } from '../_context/CartContext';
import Link from 'next/link';

function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <div className="h-[300px] w-[250px] bg-gray-100 z-10 rounded-md border shadow-sm absolute mx-10 right-10 top-12 p-5 overflow-auto">
      <ul className="space-y-4">
        {cart.map((item, index) => {
          const product = item.product; // تأكد أن item فيه product
          const imageUrl = product?.image?.formats?.medium?.url
            ? `http://localhost:1337${product.image.formats.medium.url}`
            : '/fallback.jpg';

          return (
            <li key={`${item.id}-${index}`} className="flex items-center gap-4">
              <img
                src={imageUrl}
                alt={product?.title || "Product"}
                className="size-16 rounded-sm object-cover"
              />
              <div>
                <h3 className="text-sm text-gray-900">{product?.title || "No Title"}</h3>
                <dl className="mt-0.5 space-y-px text-[10px] text-gray-600">
                  <div>
                    <dt className="inline">category:</dt>
                    <dd className="inline">{product.catagory}</dd>
                  </div>
                  <div>
                    <dt className="inline">price:</dt>
                    <dd className="inline">{product.price}</dd>
                  </div>
                </dl>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="space-y-4 text-center mt-5">
        <Link
          href="/cart"
          className="block rounded-sm border bg-black border-gray-600 px-5 py-3 text-sm text-white transition hover:ring-1 hover:ring-gray-400"
        >
          View my cart ({cart.length})
        </Link>
        <a
          href="#"
          className="inline-block text-sm text-gray-500 underline underline-offset-4 transition hover:text-gray-600"
        >
          Continue shopping
        </a>
      </div>
    </div>
  );
}

export default Cart;
