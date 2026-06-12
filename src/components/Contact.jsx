function Contact() {
  return (
    <div className="border rounded-lg p-4">
      <h2 className="text-xl font-bold mb-3">
        Contact Landlord
      </h2>

      <textarea
        placeholder="Enter your message..."
        className="border p-2 w-full"
      />

      <button className="bg-blue-500 text-white px-4 py-2 mt-3 rounded">
        Send Message
      </button>
    </div>
  );
}

export default Contact;