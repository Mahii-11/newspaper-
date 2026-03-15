import { ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { NewsCard } from "./NewsCard";

export function CategorySection({ title, articles }) {
  if (!articles || articles.length === 0) return null;

  const featured = articles[0];
  const gridArticles = articles.slice(1, 5);

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-6 border-b-2 border-border pb-2">
        <h2 className="font-serif text-2xl font-bold flex items-center">
          <span className="w-3 h-6 bg-primary mr-3 inline-block"></span>
          {title}
        </h2>

        <Link
          href={`/category/${title.toLowerCase()}`}
          className="text-sm font-semibold text-primary hover:text-primary/80 flex items-center group"
        >
          See All
          <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <NewsCard
            id={featured.id}
            image={featured.image}
            category={featured.category}
            title={featured.title}
            excerpt={featured.excerpt}
            time={featured.time}
            large
          />
        </div>

        <div className="flex flex-col gap-6 justify-between">
          {gridArticles.map((article) => (
            <NewsCard
              key={article.id}
              id={article.id}
              image={article.image}
              category={article.category}
              title={article.title}
              time={article.time}
              horizontal
            />
          ))}
        </div>
      </div>
    </section>
  );
}