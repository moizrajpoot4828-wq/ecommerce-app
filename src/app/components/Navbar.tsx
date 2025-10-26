import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black shadow-md py-4">
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* Brand */}
        <Link href="/" className="text-xl font-bold text-white">
          ShopBrand
        </Link>

        {/* Nav Links */}
        <div className="flex gap-6">
          <Link href="/" className="text-white hover:text-yellow-400">
            Home
          </Link>
          <Link href="/products" className="text-white hover:text-yellow-400">
            Products
          </Link>
          <Link href="/cart" className="text-white hover:text-yellow-400">
            Cart
          </Link>
          <Link href="/about" className="text-white hover:text-yellow-400">
            About
          </Link>
          <Link href="/contact" className="text-white hover:text-yellow-400">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

