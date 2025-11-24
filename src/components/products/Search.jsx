import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSearchTerm } from "../../featurs/searchSlice";

const Search = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.search.searchTerm);

  const handleChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  const handleSearch = () => {
    // Halkan waxaad ku dari kartaa filter ama navigation
    console.log("Search for:", searchTerm);
  };

  return (
    <div className="max-w-4xl mx-auto mt-20">
      <div className="flex items-center space-x-3">
        <input
          type="text"
          placeholder="Search products"
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
          value={searchTerm}
          onChange={handleChange}
        />
        <button
          className="px-4 py-2 bg-green-500 hover:bg-green-700 text-white rounded-md"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default Search;
