import { FiSearch } from "react-icons/fi";

export default function SearchBox({ value, onChange }) {
  return (
    <label className="flex w-full items-center gap-2 rounded-md border border-gray-200 px-3 py-2 sm:w-72">
      <span className="sr-only">Cari berita</span>
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder="Cari disini..."
        className="w-full text-sm outline-none"
      />
      <FiSearch className="text-gray-400" aria-hidden="true" />
    </label>
  );
}
