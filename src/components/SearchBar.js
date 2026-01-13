export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search diplomas..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
