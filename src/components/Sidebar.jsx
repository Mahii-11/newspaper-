import { mockTrending } from "../data/mockData";
import { Link } from "wouter";

export function Sidebar() {
  return (
    <aside className="w-full space-y-8">
      {/* Trending Section */}
      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        <div className="bg-secondary text-secondary-foreground py-3 px-4">
          <h3 className="font-serif text-lg font-bold flex items-center">
            <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            Trending Now
          </h3>
        </div>
        <div className="p-4">
          <ul className="space-y-4">
            {mockTrending.map((title, idx) => (
              <li key={idx} className="flex items-start group cursor-pointer">
                <span className="font-serif text-3xl font-black text-muted-foreground/30 mr-4 group-hover:text-primary transition-colors leading-none">
                  {idx + 1}
                </span>
                <Link
                  href={`/article/trend-${idx}`}
                  className="font-semibold text-sm group-hover:text-primary transition-colors leading-tight pt-1"
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-muted rounded-xl p-6 text-center">
        <h3 className="font-serif text-xl font-bold mb-2">Daily Briefing</h3>
        <p className="text-muted-foreground text-sm mb-4">
          Get the top stories delivered to your inbox every morning.
        </p>
        <form
          className="flex flex-col space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            console.log("Subscribed");
          }}
        >
          <input
            type="email"
            placeholder="Your email address"
            required
            className="px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm w-full transition-all"
          />
          <button
            type="submit"
            className="bg-primary text-primary-foreground font-semibold py-2.5 rounded-lg hover:bg-primary/90 transition-colors shadow-md shadow-primary/20 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            Subscribe
          </button>
        </form>
      </div>

      {/* Ad Placeholder */}
      <div className="w-full aspect-square bg-muted flex items-center justify-center border border-border rounded-xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-muted-foreground/5 to-muted-foreground/10"></div>
        <span className="text-muted-foreground text-xs uppercase font-bold tracking-widest relative z-10">
          Advertisement
        </span>
      </div>
    </aside>
  );
}