import ReservationDish2 from "../assets/ReservationDish2.png";
import ReservationDish1 from "../assets/ReservationDish1.png";
import ReservationDish3 from "../assets/ReservationDish3.png";
export default function Reservation() {
  return (
    <section id="reservation" className="bg-primary-50/60 py-16 lg:py-24">
      <div className="section-x grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        {/* Image collage */}
        <div className="relative flex justify-center">
          <div className="relative w-full max-w-sm">
            <img
              src={ReservationDish2}
              alt="Table set with a spread of Italian dishes"
              className="w-full aspect-square object-cover rounded-full border-8 border-white shadow-xl"
            />
            <img
              src={ReservationDish1}
              alt="Chef plating a dish"
              className="hidden sm:block absolute -top-6 -right-2 w-24 h-24 rounded-full border-4 border-white object-cover shadow-lg"
            />
            <img
              src={ReservationDish3}
              alt="Close-up of a cooked dish"
              className="hidden sm:block absolute -bottom-4 -left-6 w-20 h-20 rounded-full border-4 border-white object-cover shadow-lg"
            />
          </div>
        </div>

        {/* Copy */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark leading-tight mb-5">
            Let's reserve
            <br />
            <span className="text-primary">a table</span>
          </h2>
          <p className="text-dark/60 max-w-md mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Facilisis
            ultricies at eleifend proin. Congue nibh nulla ultricies nec quam.
          </p>
          <a
            href="#contact"
            className="inline-block bg-primary text-white text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-primary-600 transition-colors"
          >
            Reservation
          </a>
        </div>
      </div>
    </section>
  )
}
