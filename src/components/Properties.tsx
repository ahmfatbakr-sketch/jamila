import React from 'react';
import { Bed, Bath, Square } from 'lucide-react';

const listings = [
  {
    id: 1,
    title: "Desert Modern Oasis",
    address: "Paradise Valley, AZ",
    price: "₦4,250,000,000",
    beds: 5,
    baths: 6,
    sqft: "6,100",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Camelback Mountain Estate",
    address: "Scottsdale, AZ",
    price: "₦6,800,000,000",
    beds: 4,
    baths: 4.5,
    sqft: "5,400",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Minimalist Canyon Retreat",
    address: "Sedona, AZ",
    price: "₦3,100,000,000",
    beds: 3,
    baths: 3,
    sqft: "3,200",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
  }
];

export default function Properties() {
  return (
    <section id="properties" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div>
          <div className="flex items-center gap-4 text-theme-muted uppercase tracking-[0.15em] text-[10px] md:text-xs font-medium mb-6">
            <span className="w-10 h-[1px] bg-theme-line"></span>
            <span>Current Portfolio</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-theme-text tracking-tight">Featured <span className="italic text-theme-accent">Listings.</span></h2>
        </div>
        <a href="#contact" className="text-sm uppercase tracking-widest border-b border-theme-accent pb-1 hover:text-theme-accent transition-colors">View All Properties</a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
         {listings.map(listing => (
           <div key={listing.id} className="group cursor-pointer">
              <div className="overflow-hidden aspect-[4/5] mb-6 relative">
                 <img src={listing.image} alt={listing.title} className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out" />
              </div>
              <h3 className="font-serif text-2xl mb-2">{listing.title}</h3>
              <p className="text-theme-muted mb-4">{listing.address}</p>
              <p className="text-xl text-theme-accent font-light mb-6">{listing.price}</p>
              <div className="flex items-center gap-6 text-sm text-theme-muted font-light">
                 <span className="flex items-center gap-2"><Bed size={16} strokeWidth={1.5} /> {listing.beds}</span>
                 <span className="flex items-center gap-2"><Bath size={16} strokeWidth={1.5} /> {listing.baths}</span>
                 <span className="flex items-center gap-2"><Square size={16} strokeWidth={1.5} /> {listing.sqft} sqft</span>
              </div>
           </div>
         ))}
      </div>
    </section>
  );
}
