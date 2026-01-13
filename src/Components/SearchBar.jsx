import { memo } from "react";

const SearchBar = ({ text, setText }) => {
  return (
    <div className="mb-6 flex justify-center">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        type="text"
        placeholder="Search products..."
        className="w-full max-w-md px-4 py-2 border rounded-xl
                   focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
};

export default memo(SearchBar);
