

export default function Routinepage() {
  return (
    <section className="relative bg-[#f3f3f3] overflow-hidden py-24">
      <div className="max-w-7xl mx-auto px-6 relative">

        {/* Top Content */}
        <div className="grid md:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <div>
            <h2 className="text-5xl font-light leading-tight text-black">
              Tomorrow should
              <br />
              be better than today
            </h2>

            <p className="mt-6 text-gray-600 max-w-md">
              We are a team of strategists, designers, communicators,
              researchers. Together, we believe that progress only happens
              when you refuse to play things safe.
            </p>

            <button className="mt-8 flex items-center gap-4 text-sm font-medium">
              Read more
              <span className="w-16 h-[1px] bg-black"></span>
            </button>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center">
            <div className="absolute top-8 right-16 w-20 h-20 bg-[#ff6b6b] rotate-12"></div>

            <div className="relative w-72 h-72 rounded-full overflow-hidden">
                            <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                alt="Team Meeting"
                fill
                className="object-cover"
                />
                            </div>
          </div>
        </div>

        {/* Middle Section */}
        <div className="grid md:grid-cols-2 gap-20 items-center mt-24">
          {/* Image */}
          <div className="relative flex justify-center">
            <div className="absolute left-10 top-5 w-20 h-20 bg-[#ff6b6b] rotate-12"></div>

            <div className="relative w-72 h-72 rounded-full overflow-hidden">
              <img
  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
  alt="Work Team"
  fill
  className="object-cover"
/>
            </div>

            <div className="absolute bottom-0 right-16 w-20 h-20 bg-[#ff6b6b]"></div>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-5xl font-light leading-tight">
              See how we can
              <br />
              help you <span className="font-semibold">progress</span>
            </h2>

            <p className="mt-6 text-gray-600 max-w-md">
              We add a layer of fearless insight and advice that allow
              change-makers to accelerate their progress in areas such as
              brand, design, digital, commerce and social research.
            </p>

            <button className="mt-8 flex items-center gap-4 text-sm font-medium">
              Read more
              <span className="w-16 h-[1px] bg-black"></span>
            </button>
          </div>
        </div>

        {/* Floating Badge */}
        <div className="absolute left-1/2 top-[60%] -translate-x-1/2">
          <div className="w-20 h-20 rounded-full bg-black shadow-xl flex items-center justify-center text-white font-bold">
            FX
          </div>
        </div>

        {/* Bottom Title */}
        <div className="mt-32">
          <h2 className="text-6xl font-light leading-none">
            What we <span className="bg-green-100 px-2">can</span>
            <br />
            offer you!
          </h2>
        </div>

        {/* Decorative Curves */}
        <div className="absolute top-40 left-1/3 w-[500px] h-[250px] border-t-2 border-[#ff6b6b] rounded-[100%] opacity-70"></div>

        <div className="absolute bottom-10 right-0 w-[350px] h-[150px] border-t-2 border-[#ff6b6b] rounded-[100%] opacity-70"></div>
      </div>
    </section>
  );
}