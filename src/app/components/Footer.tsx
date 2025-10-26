export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <p className="text-center text-sm">
        © {new Date().getFullYear()} ShopBrand. All rights reserved.
      </p>
    </footer>
  );
}
