function Footer() {
  return (
    <footer className="bg-slate-800 text-white mt-12">
      <div className="max-w-6xl mx-auto p-6">

        <h2 className="text-2xl font-bold mb-4">
          🏠 Real Estate
        </h2>

        <p className="text-gray-300 mb-4">
          Find your dream home with the best properties across India.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div>
            <h3 className="font-bold mb-2">
              Quick Links
            </h3>

            <p>Home</p>
            <p>Search</p>
            <p>About</p>
            <p>Contact</p>
          </div>

          <div>
            <h3 className="font-bold mb-2">
              Contact
            </h3>

            <p>📧 support@realestate.com</p>
            <p>📞 +91 9876543210</p>
            <p>📍 Chennai, India</p>
          </div>

          <div>
            <h3 className="font-bold mb-2">
              Follow Us
            </h3>

            <p>Facebook</p>
            <p>Instagram</p>
            <p>LinkedIn</p>
          </div>

        </div>

        <hr className="my-4" />

        <p className="text-center text-gray-400">
          © 2026 Real Estate. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;