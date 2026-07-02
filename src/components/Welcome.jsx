import dish2 from "../assets/dish2.png";
export default function Welcome() {
  return (
    <section id="about" className="bg-secondary-light py-16 lg:py-24">
      <div className="section-x grid lg:grid-cols-2 gap-10 items-center max-w-7xl mx-auto">
        {/* Left image */}
        <div className="flex justify-center lg:justify-start">
          <img
            src={dish2}
            alt="Fresh green salad served on a white plate"
            className="w-full max-w-md rounded-[3rem] object-cover aspect-[4/5] shadow-xl"
          />
        </div>

        {/* Right copy */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark leading-tight mb-5">
            Welcome to
            <br />
            <span className="text-primary">delizioso</span>
          </h2>
          <p className="text-dark/60 max-w-md mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Facilisis
            ultricies at eleifend proin. Congue nibh nulla ultricies nec quam.
          </p>
          <a
            href="#menu"
            className="inline-block bg-primary text-white text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-primary-600 transition-colors"
          >
            See our menu
          </a>
        </div>
      </div>
    </section>
  )
}
