const FundedBy = () => {
  return (
    <div className="text-white mb-6 sm:mb-8 md:mb-12">
      <h2 className="text-lg sm:text-xl md:text-2xl font-light mb-8 sm:mb-4 md:mb-6">
        Funded & Supported by
      </h2>
      <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-10 h-auto sm:h-16 md:h-20">
        {/* IIT Kanpur Logo */}
        <img
          src="/images/home/iitk-logo.svg"
          alt="IIT Kanpur Logo"
          className="h-12 sm:h-full w-auto object-contain"
        />

        {/* Incubation and Innovation Logo */}
        <div className="flex flex-col justify-between items-center h-12 sm:h-full">
          <img
            src="/images/home/incubation.png"
            alt="Incubation and Innovation Logo"
            className="h-8 sm:h-10 md:h-12 w-auto object-contain"
          />
          <p className="text-xs sm:text-sm font-medium mt-1 sm:mt-2">INCUBATION & INNOVATION</p>
        </div>

        {/* SIIC Logo */}
        <div className="text-white h-12 sm:h-full flex flex-col justify-center">
          <p className="text-xs sm:text-sm font-bold leading-tight">STARTUP</p>
          <p className="text-xs sm:text-sm font-bold leading-tight">INCUBATION AND</p>
          <p className="text-xs sm:text-sm font-bold leading-tight">INNOVATION</p>
          <p className="text-xs sm:text-sm font-bold leading-tight">CENTRE</p>
          <p className="text-xs sm:text-sm font-normal leading-tight">IIT KANPUR</p>
        </div>
      </div>
    </div>
  )
}

export default FundedBy
