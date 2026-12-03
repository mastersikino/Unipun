import React from "react";

const partners = [
  {
    name: "United Nature International Peace",
    role: "Strategic Partner",
    imageUrl: "/united-nature-peace-logo.png",
  },
  {
    name: "International Human Rights Council",
    role: "Global Partner",
    imageUrl: "/ihrc-logo.jpg",
  },
  {
    name: "Life Protection-Vie Canada",
    role: "Strategic Partner",
    imageUrl: "/lifeProtectionLogo.png",
  },
  {
    name: "US Institute of Diplomacy and Human Rights",
    role: "Global Partner",
    imageUrl: "/usidhr-logo.webp",
  },
];

export function Partners() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Our Global Partnerships
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto text-balance">
            Collaborating with leading international organizations to advance
            peace, defend human rights, and build resilient communities.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-12 md:gap-24 items-center">
          {partners.map((partner, idx) => (
            <div key={idx} className="flex flex-col items-center group w-64">
              <div className="w-48 h-48 flex items-center justify-center p-2 mb-6 transition-transform duration-300 group-hover:-translate-y-2 relative">
                <img
                  src={partner.imageUrl}
                  alt={partner.name}
                  className="w-full h-full object-contain drop-shadow-sm"
                />
                <div className="hidden absolute inset-0 flex items-center justify-center text-slate-400 font-semibold p-4 text-center text-sm shadow-inner bg-slate-50 rounded-full">
                  {partner.name}
                  <br />
                  (Upload Logo)
                </div>
              </div>
              <h3 className="font-semibold text-slate-900 text-center text-lg">
                {partner.name}
              </h3>
              <p className="text-secondary tracking-wide text-sm font-medium uppercase mt-1">
                {partner.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
