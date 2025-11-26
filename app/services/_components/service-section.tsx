import Image from "next/image";
import { cn } from "@/lib/utils";

interface Benefit {
  icon: string;
  title: string;
}

interface ServiceSectionProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  benefits: Benefit[];
  imageRight?: boolean;
}

export function ServiceSection({
  title,
  description,
  imageSrc,
  imageAlt,
  benefits,
  imageRight = false,
}: ServiceSectionProps) {
  return (
    <div
      className={cn(
        "flex flex-col lg:flex-row gap-12 items-center",
        imageRight && "lg:flex-row-reverse"
      )}
    >
      {/* Image Section */}
      <div className="w-full lg:w-1/2">
        <div className="relative h-[400px] rounded-lg overflow-hidden">
          <Image src={imageSrc} alt={imageAlt} fill className="object-cover" />
        </div>
      </div>

      {/* Content Section */}
      <div className="w-full lg:w-1/2 space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
        <p className="text-gray-600 text-lg">{description}</p>

        {/* Benefits Section */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-6">Benefits:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 mb-4">
                  <Image
                    src={benefit.icon}
                    alt={benefit.title}
                    width={64}
                    height={64}
                  />
                </div>
                <h4 className="font-medium text-gray-900">{benefit.title}</h4>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-8">
          <button className="px-8 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
            GET IN TOUCH
          </button>
        </div>
      </div>
    </div>
  );
}
