import { mockHeroNews } from "../data/mockData";
import { NewsCard } from "./NewsCard";

export function HeroSection() {
  return (
    <section className="py-6 border-b border-border">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-8">
        {/* Main Featured */}
        <div className="lg:col-span-2">
          <NewsCard
            id={mockHeroNews.featured.id}
            image={mockHeroNews.featured.image}
            category={mockHeroNews.featured.category}
            title={mockHeroNews.featured.title}
            excerpt={mockHeroNews.featured.excerpt}
            author={mockHeroNews.featured.author}
            time={mockHeroNews.featured.time}
            large
          />
        </div>

        {/* Secondary Vertical Stack */}
        <div className="flex flex-col gap-6 lg:border-l lg:border-border lg:pl-8">
          {mockHeroNews.secondary.map((news) => (
            <div key={news.id} className="flex-1">
              <NewsCard
                id={news.id}
                image={news.image}
                category={news.category}
                title={news.title}
                time={news.time}
              />
              <div className="h-px w-full bg-border mt-6 last:hidden"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Tertiary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-border">
        {mockHeroNews.tertiary.map((news) => (
          <NewsCard
            key={news.id}
            id={news.id}
            image={news.image}
            category={news.category}
            title={news.title}
            time={news.time}
          />
        ))}
      </div>
    </section>
  );
}