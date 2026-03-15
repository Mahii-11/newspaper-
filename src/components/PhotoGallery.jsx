import { mockGallery } from "../data/mockData";
import { Camera } from "lucide-react";

export function PhotoGallery() {
  return (
    <section className="mb-12">
      <div className="flex items-center mb-6 border-b-2 border-border pb-2">
        <h2 className="font-serif text-2xl font-bold flex items-center">
          <span className="w-3 h-6 bg-primary mr-3 inline-block"></span>
          In Pictures
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-4">
        {mockGallery.map((img, idx) => (
          <div
            key={idx}
            className={`relative overflow-hidden rounded-xl group cursor-pointer ${idx === 0 ? "col-span-2 row-span-2" : ""}`}
          >
            <div className={`w-full ${idx === 0 ? "h-full min-h-[300px]" : "aspect-square"}`}>
              <img
                src={img}
                alt="Gallery item"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <Camera className="text-white w-6 h-6 mb-2" />
              <p className="text-white text-sm font-medium leading-snug transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                View Full Gallery
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}