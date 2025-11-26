export default function Hero() {
  return (
    <div className="relative w-full py-8 pt-24">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/contact/banner.png"
          alt="Contact Us"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-70"></div>
      </div>

      {/* Content on top of the image */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4 text-center py-10 md:py-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch With Us</h1>
        <p className="text-lg md:text-xl max-w-2xl">
          We&apos;re here to answer your questions and help you find the perfect aviation solutions
        </p>
      </div>
    </div>
  )
}
