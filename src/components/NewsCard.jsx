import { Link } from "wouter";

export function NewsCard({ id, image, category, title, excerpt, time, author, large, horizontal }) {
  if (horizontal) {
    return (
      <Link href={`/article/${id}`} className="group flex flex-col sm:flex-row gap-4 hover:bg-muted/50 p-2 -mx-2 rounded-xl transition-colors">
        <div className="sm:w-1/3 overflow-hidden rounded-lg aspect-video sm:aspect-auto">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="sm:w-2/3 flex flex-col justify-center">
          <span className="text-primary text-xs font-bold uppercase tracking-wider mb-1">
            {category}
          </span>

          <h3 className="font-serif text-lg md:text-xl font-bold leading-tight group-hover:text-primary transition-colors mb-2">
            {title}
          </h3>

          {excerpt && (
            <p className="text-muted-foreground text-sm line-clamp-2 mb-2">
              {excerpt}
            </p>
          )}

          <div className="text-xs text-muted-foreground font-medium flex items-center space-x-2">
            {author && (
              <span>
                By <span className="text-foreground">{author}</span>
              </span>
            )}
            {author && <span>•</span>}
            <span>{time}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/article/${id}`} className="group flex flex-col space-y-3">
      <div className="overflow-hidden rounded-xl relative">
        <img
          src={image}
          alt={title}
          className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
            large ? "aspect-video" : "aspect-[3/2]"
          }`}
        />

        <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded shadow-sm">
          {category}
        </div>
      </div>

      <div>
        <h3
          className={`font-serif font-bold leading-tight group-hover:text-primary transition-colors ${
            large
              ? "text-2xl md:text-3xl lg:text-4xl mb-3"
              : "text-lg mb-2"
          }`}
        >
          {title}
        </h3>

        {excerpt && (
          <p
            className={`text-muted-foreground ${
              large ? "text-base mb-4" : "text-sm line-clamp-2 mb-2"
            }`}
          >
            {excerpt}
          </p>
        )}

        <div className="text-xs text-muted-foreground font-medium flex items-center space-x-2">
          {author && (
            <span>
              By <span className="text-foreground">{author}</span>
            </span>
          )}
          {author && <span>•</span>}
          <span>{time}</span>
        </div>
      </div>
    </Link>
  );
}