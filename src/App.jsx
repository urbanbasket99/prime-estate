function App() {
  const properties = [
    {
      title: "Luxury Sky Villa",
      location: "Palm Jumeirah Inspired, Hyderabad",
      price: "₹8.5 Cr",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0c?q=80&w=1600&auto=format&fit=crop",
    },
    {
      title: "Premium Penthouse",
      location: "Financial District",
      price: "₹5.2 Cr",
      image:
        "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?q=80&w=1600&auto=format&fit=crop",
    },
    {
      title: "Luxury Apartment",
      location: "Gachibowli",
      price: "₹2.9 Cr",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    },
  ];

  return (
    <div className="bg-[#0a0a0a] text-white overflow-hidden">

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-xl border-b border-white/10">
        <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <div>
            <h1 className="text-3xl font-bold tracking-wide">
              PRIME
              <span className="text-blue-400">
                ESTATE
              </span>
              <p className="text-xs text-zinc-400 tracking-[3px]">
  LUXURY REAL ESTATE
</p>
            </h1>
          </div>

          <div className="hidden md:flex gap-10 text-zinc-300">
            <a href="#properties" className="hover:text-blue-400 transition">
              Properties
            </a>

            <a href="#about" className="hover:text-blue-400 transition">
              About
            </a>

            <a href="#contact" className="hover:text-blue-400 transition">
              Contact
            </a>
          </div>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="bg-blue-500 hover:bg-blue-400 transition text-black px-6 py-3 rounded-full font-semibold"
          >
            Book Visit
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section
        className="relative min-h-[90vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=2000&auto=format&fit=crop')"
        }}
      >
        <div className="absolute inset-0 bg-black/65"></div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
  <div className="absolute left-1/2 top-20 -translate-x-1/2 w-[450px] h-[450px] bg-blue-500/10 blur-[140px] rounded-full"></div>

          <span className="border border-blue-400/30 px-6 py-3 rounded-full text-cyan-300 bg-black/20 backdrop-blur-sm">
            Dubai Inspired Luxury Living
          </span>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mt-8">
            Discover
            <span className="block text-blue-400">
              Luxury Living
            </span>
          </h1>

          <p className="text-zinc-300 text-xl mt-8 max-w-3xl mx-auto leading-9">
            Exclusive villas, luxury apartments,
            penthouses and premium investment
            properties in prime locations.
          </p>

          <div className="flex flex-wrap justify-start pt-10 gap-5 mt-10 mb-20">

            <a
              href="#properties"
              className="bg-blue-500 text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition"
            >
              Explore Properties
            </a>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="border border-white/30 hover:border-blue-400/30 hover:text-blue-400 transition px-8 py-4 rounded-full font-semibold"
            >
              WhatsApp Inquiry
            </a>
          </div>
        </div>

        {/* Floating Search Box */}
        <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl bg-[#0B1120]/85 backdrop-blur-3xl backdrop-blur-2xl border border-white/10 rounded-[40px] p-8 shadow-2xl shadow-[0_0_80px_rgba(59,130,246,0.15)]">

          <div className="grid md:grid-cols-4 gap-5">

            <div>
              <p className="text-zinc-400 mb-2">
                Location
              </p>

              <select className="w-full bg-[#111] border border-white/10 rounded-xl p-4 text-white">
                <option>Hyderabad</option>
                <option>Gachibowli</option>
                <option>Banjara Hills</option>
              </select>
            </div>

            <div>
              <p className="text-zinc-400 mb-2">
                Property Type
              </p>

              <select className="w-full bg-[#111] border border-white/10 rounded-xl p-4 text-white">
                <option>Villa</option>
                <option>Apartment</option>
                <option>Penthouse</option>
              </select>
            </div>

            <div>
              <p className="text-zinc-400 mb-2">
                Budget
              </p>

              <select className="w-full bg-[#111] border border-white/10 rounded-xl p-4 text-white">
                <option>₹1Cr - ₹3Cr</option>
                <option>₹3Cr - ₹5Cr</option>
                <option>₹5Cr+</option>
              </select>
            </div>

            <button className="bg-blue-500 text-black rounded-2xl font-bold text-lg hover:bg-blue-400 transition">
              Search Property
            </button>

          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {[
            ["500+", "Luxury Properties"],
            ["1000+", "Happy Clients"],
            ["20+", "Premium Locations"],
            ["15+", "Years Experience"],
          ].map((item, index) => (
            <div
              key={index}
              className="bg-[#111] border border-white/10 rounded-[30px] p-10 text-center"
            >
              <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                {item[0]}
              </h2>

              <p className="text-zinc-400 mt-3">
                {item[1]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROPERTIES */}
      <section
        id="properties"
        className="max-w-7xl mx-auto px-6 py-24"
      >
        <div className="mb-16">
          <p className="text-blue-400 uppercase tracking-[4px]">
            Featured Properties
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-4">
            Luxury Listings
          </h2>
        </div>

        <div className="space-y-10">
          {properties.map((property, index) => (
            <div
              key={index}
              className="grid md:grid-cols-2 bg-[#111] border border-white/10 rounded-[40px] overflow-hidden hover:border-blue-400/30 transition"
            >
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-[400px] object-cover"
              />

              <div className="p-10 flex flex-col justify-center">
                <h3 className="text-4xl font-bold">
                  {property.title}
                </h3>

                <p className="text-zinc-400 mt-4 text-lg">
                  📍 {property.location}
                </p>

                <p className="text-blue-400 text-4xl font-bold mt-6">
                  {property.price}
                </p>

                <button className="mt-8 bg-blue-500 text-black px-8 py-4 rounded-full font-bold w-fit hover:scale-105 transition">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default App;