import { useState } from "react";

const ProductCard = ({ item }) => {
  const [showFull, setShowFull] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
      <img
        src={item.image}
        alt={item.title}
        className="h-40 w-full object-contain mb-4"
      />

      <h2 className="text-sm font-semibold mb-1">{item.title}</h2>

      <p className="text-slate-500 text-xs mb-2">
        {showFull ? item.description : item.description.slice(0, 60) + "..."}
      </p>

      <button
        className="text-blue-500 text-xs mb-3"
        onClick={() => setShowFull(!showFull)}
      >
        {showFull ? "Read less" : "Read more"}
      </button>

      <div className="flex justify-between items-center">
        <span className="text-lg font-bold text-green-600">${item.price}</span>

        <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
