import React from "react";

const Card = ({product, del}) => {
    
  return (
    <div>
      <div className="max-w-sm rounded overflow-hidden shadow-lg flex flex-col">
        <img
          className="w-full"
          src= {product.image}
          alt="Sunset in the mountains"
        />
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2">Product Name: {product.title.substring(0,10)}</div>
          <h4 className="text-gray-700 text-base mb-2">Category: {product.category}</h4>

          <p className="text-gray-700 text-base">Price: ${product.price}</p>

          <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded mt-10" onClick={() => del(product.id)}>
            DELETE
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
