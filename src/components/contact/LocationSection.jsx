import React from "react";
import { Location09Icon } from "@hugeicons/core-free-icons/index";
import { HugeiconsIcon } from "@hugeicons/react";

const LocationSection = () => {
  return (
    <section className="py-16 md:py-20 ">
      <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-10 items-center">
        
        {/* MAP LEFT */}
        <div className="rounded-2xl overflow-hidden border border-gray-200 bg-purple-50 p-6 h-[300px] sm:h-[400px] md:h-[450px]">
          <iframe
            src="https://www.google.com/maps?q=10-16%20Homefield%20Road%2C%20Worthing%2C%20West%20Sussex%20BN11%202HZ&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* ADDRESS RIGHT */}
        <div className="max-w-md">
          
          <h3 className="text-3xl md:text-4xl  text-gray-900 mb-6">
            Visit Us
          </h3>

          <p className="text-gray-600 text-base md:text-lg mb-8 leading-relaxed">
  Seeing a home for yourself makes all the difference. Come and visit The New Grange, meet Emma and the team, have a cup of tea and get a real feel for daily life. We are close to Worthing seafront and the main hospital.
</p>

          {/* Address Block */}
          <div className="space-y-3">
            <p className="text-sm text-gray-500 uppercase tracking-wider">
              Address
            </p>

            <div className="border-b border-gray-300 pb-4">
              <p className="text-lg md:text-xl text-gray-900 font-medium leading-relaxed">
  10–16 Homefield Road, Worthing,<br />
  West Sussex BN11 2HZ,<br />
  United Kingdom
</p>
            </div>
          </div>

          {/* Optional CTA */}
          <div className="mt-8">
            <a
              href="https://maps.google.com/?q=10-16+Homefield+Road+Worthing+West+Sussex+BN11+2HZ" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C3AED] font-medium text-sm hover:underline flex gap-2 items-center"
            >
             <HugeiconsIcon icon={Location09Icon} />   Get Directions 
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default LocationSection;
