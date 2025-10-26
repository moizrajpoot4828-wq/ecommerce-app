export default function ContactPage() {
  return (
    <section className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Contact Us</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Name" className="w-full p-2 border rounded" />
        <input type="email" placeholder="Email" className="w-full p-2 border rounded" />
        <textarea placeholder="Message" rows={4} className="w-full p-2 border rounded"></textarea>
        <button className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700 w-full">
          Send Message
        </button>
      </form>
    </section>
  );
}
