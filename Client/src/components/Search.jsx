
import "./Search.css";

function Search({ search, setSearch }) {
  return (
    <div className="search-box">
      <input
        type="search"
        placeholder="Search products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button type="button">
        <span className="material-symbols-outlined">
          search
        </span>
      </button>
    </div>
  );
}

export default Search;
