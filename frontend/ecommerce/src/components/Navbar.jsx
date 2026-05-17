import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, User, Menu, X, Search } from "lucide-react";

function Navbar({ onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");

  // only update state here
  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  // debounce API call
  useEffect(() => {
    const delay = setTimeout(() => {
      onSearch?.(search);
    }, 500);

    return () => clearTimeout(delay);
  }, [search, onSearch]);

  return (
    <nav className="bg-zinc-800 text-white px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link to="/">
          <h1 className="text-xl font-semibold tracking-tight">TreoStore</h1>
        </Link>
        

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
        </div>

        {/* Search */}
        <div className="hidden md:flex items-center bg-white rounded overflow-hidden">
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search products..."
            className="px-3 py-1 text-black outline-none"
          />

          <button
            onClick={() => onSearch?.(search)}
            className="px-3 text-black"
          >
            <Search size={18} />
          </button>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="hidden md:block bg-white text-black px-4 py-1 rounded"
          >
            Login
          </Link>

          {/* User Dropdown */}
          <div className="relative">
            <button onClick={() => setDropdownOpen(!dropdownOpen)}>
              <User />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 bg-white text-black w-40 rounded shadow">
                <Link
                  to="/profile"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Profile
                </Link>
                <Link
                  to="/orders"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Orders
                </Link>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
                  login
                </button>
              </div>
            )}
          </div>

          {/* Cart */}
          <Link to="/cart" className="relative">
            <ShoppingCart />
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-1 rounded-full">
              2
            </span>
          </Link>

          {/* Mobile Menu */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>

          <Link to="/login">Login</Link>

          <div className="flex bg-white rounded overflow-hidden mt-2">
            <input
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder="Search..."
              className="px-3 py-2 w-full text-black outline-none"
            />
            <button className="px-3 text-black">
              <Search size={18} />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
