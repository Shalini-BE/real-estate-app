import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-2xl font-bold">
          🏠 Real Estate
        </h1>

        <nav className="flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/search">Search</Link>
          <Link to="/login">Sign In</Link>
          <Link to="/signup">Sign Up</Link>
          <Link to="/create-listing">Create Listing</Link>
          
        </nav>

      </div>
    </header>
  );
}

export default Header;