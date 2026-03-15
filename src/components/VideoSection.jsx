import { Play } from "lucide-react";
import { mockVideos } from "../data/mockData";

export function VideoSection() {
  return (
    <section className="mb-10">
      <div className="flex items-center mb-6 border-b-2 border-border pb-2">
        <h2 className="font-serif text-2xl font-bold flex items-center">
          <span className="w-3 h-6 bg-primary mr-3 inline-block"></span>
          Video News
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockVideos.map((video) => (
          <div key={video.id} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-xl aspect-video mb-3 shadow-md">
              <img
                src={video.image}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-primary/90 rounded-full flex items-center justify-center text-white shadow-lg backdrop-blur-sm group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 ml-1 fill-current" />
                </div>
              </div>

              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-md">
                {video.duration}
              </div>
            </div>

            <h3 className="font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
              {video.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}