export default function Hero() {
  return (
    <section
      className="relative w-full h-[80vh] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://your-hero-image-link.com/hero.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>

      {/* Text */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white">
        <h2 className="text-4xl md:text-6xl font-bold">Sneaker Edit</h2>
        <p className="mt-4 text-lg md:text-2xl">Fall ‘25 Collection</p>
        <button className="mt-6 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
}
