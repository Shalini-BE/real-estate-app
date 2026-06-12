import Header from "../components/Header";

function About() {
  return (
    <div>
      <Header />

      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-4xl font-bold mb-4">
          About Us
        </h1>

        <p className="text-lg">
          We help users buy, sell and rent properties
          across India with ease.
        </p>
      </div>
    </div>
  );
}

export default About;