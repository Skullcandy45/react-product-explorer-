import { memo } from "react";

const SortByPrice = ({ sortOrder, setSortOrder }) => {
  return (
    <div className="flex justify-center mb-6">
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="none">Sort by price</option>
        <option value="low-high">Price: Low → High</option>
        <option value="high-low">Price: High → Low</option>
      </select>
    </div>
  );
};

export default memo(SortByPrice);
