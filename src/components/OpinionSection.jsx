import { mockOpinions } from "../data/mockData";
import { Link } from "wouter";

export function OpinionSection() {
  return (
    <section className="py-10 bg-secondary/5 rounded-2xl px-6 lg:px-10 my-10 border border-border/50 shadow-inner">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-serif text-3xl font-bold">Opinion & Analysis</h2>
        <Link href="/opinion" className="text-sm font-semibold text-primary hover:underline">
          View All Opinions
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {mockOpinions.map((opinion) => (
          <Link
            key={opinion.id}
            href={`/opinion/${opinion.id}`}
            className="group bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-all hover:-translate-y-1"
          >
            <div className="flex items-center mb-5">
              <img
                src={opinion.avatar}
                alt={opinion.author}
                className="w-14 h-14 rounded-full border-2 border-primary object-cover"
              />
              <div className="ml-3">
                <h4 className="font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                  {opinion.author}
                </h4>
                <p className="text-xs text-muted-foreground mt-0.5">{opinion.role}</p>
              </div>
            </div>

            <h3 className="font-serif text-lg font-bold mb-3 leading-snug group-hover:text-primary transition-colors">
              "{opinion.title}"
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-3">
              {opinion.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}