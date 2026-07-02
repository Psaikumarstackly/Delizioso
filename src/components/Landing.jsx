import dish1 from "../assets/dish1.png";
export default function Landing() {
  return (
    <section id="home" className="section-x py-12 lg:py-20">
      <div className="grid lg:grid-cols-2 gap-10 items-center max-w-7xl mx-auto">
        {/* Left copy */}
        <div>
          <span className="inline-block bg-primary-100 text-primary-600 text-xs font-semibold px-4 py-2 rounded-full mb-5">
            Restaurant
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark leading-tight mb-5">
            Italian
            <br />
            Cuisine
          </h1>
          <p className="text-dark/60 max-w-md mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Lorem sectetus dictum arcu eit tristique
            donec eget.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#order"
              className="bg-primary text-white text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-primary-600 transition-colors"
            >
              Order now
            </a>
            <a
              href="#reservation"
              className="bg-secondary text-white text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-secondary/90 transition-colors"
            >
              Reservation
            </a>
          </div>
        </div>

        {/* Right image */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md aspect-square rounded-full bg-primary-50 flex items-center justify-center overflow-hidden">
            
            <img
  src={dish1}
  alt="Plate of Italian spaghetti garnished with basil and mozzarella"
  className="w-[85%] h-[85%] object-cover rounded-full shadow-2xl"
/>
          </div>
        </div>
      </div>
    </section>
  )
}
