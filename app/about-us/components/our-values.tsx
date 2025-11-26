"use client";

export default function OurValuesSection() {
  return (
    <section className="w-full bg-background text-foreground py-20 px-6 md:px-20 flex flex-col md:flex-row items-start justify-between gap-12">
      {/* --- Left Side: Quote --- */}
      <div className="md:w-1/2">
        <p className="uppercase text-sm font-semibold tracking-wider text-muted-foreground mb-4">
          Our Values
        </p>
        <h2 className="text-2xl md:text-3xl font-bold leading-relaxed">
          “We believe in a healthy partnership, and strive to find the most
          beneficial solution to satisfy both our customers and ourselves”.
        </h2>
      </div>

      {/* --- Right Side: Value Items --- */}
      <div className="md:w-1/2 space-y-8">
        {/* Value 1 */}
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-primary mt-1" />
          <div>
            <h3 className="font-semibold text-lg">Value 1</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              At Aerosys Aviation, we are redefining industries through the
              power of cutting-edge drone technology. Established with a mission
              to innovate, our drones provide precise, efficient, and safe
              solutions across a range of sectors.
            </p>
          </div>
        </div>

        {/* Value 2 */}
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-primary mt-1" />
          <div>
            <h3 className="font-semibold text-lg">Value 2</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              At Aerosys Aviation, we are redefining industries through the
              power of cutting-edge drone technology. Established with a mission
              to innovate, our drones provide precise, efficient, and safe
              solutions across a range of sectors.
            </p>
          </div>
        </div>

        {/* Value 3 */}
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-primary mt-1" />
          <div>
            <h3 className="font-semibold text-lg">Value 3</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              At Aerosys Aviation, we are redefining industries through the
              power of cutting-edge drone technology. Established with a mission
              to innovate, our drones provide precise, efficient, and safe
              solutions across a range of sectors.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
