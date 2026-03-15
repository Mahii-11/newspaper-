import { Search, Menu, Facebook, Twitter, Instagram, Youtube, CloudSun } from "lucide-react";
import { Link } from "wouter";
import { mockCategories } from "../data/mockData";

export function Header() {
  return (
    <header className="bg-background w-full">
      {/* Top Bar */}
      <div className="border-b border-border hidden md:block">
        <div className="max-w-7xl mx-auto px-4 h-10 flex items-center justify-between text-xs text-muted-foreground font-medium">
          <div className="flex items-center space-x-6">
            <span>Thursday, March 12, 2026</span>
            <div className="flex items-center space-x-1">
              <CloudSun className="w-4 h-4" />
              <span>Dhaka 32°C</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-primary transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Youtube className="w-4 h-4" /></a>
          </div>
        </div>
      </div>

      {/* Main Branding */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-center relative">
        <button className="absolute left-4 md:hidden" onClick={() => console.log("Open Menu")}>
          <Menu className="w-6 h-6 text-foreground" />
        </button>

        <Link href="/" className="text-center group">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground group-hover:opacity-90 transition-opacity">
            The Daily <span className="text-primary">Bangladesh</span>
          </h1>
        </Link>

        <button className="absolute right-4 md:hidden" onClick={() => console.log("Open Search")}>
          <Search className="w-6 h-6 text-foreground" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="bg-secondary text-secondary-foreground sticky top-0 z-50 shadow-md hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
          <ul className="flex items-center space-x-1 lg:space-x-4 h-full">
            {mockCategories.map((cat, idx) => (
              <li key={idx} className="h-full">
                <Link
                  href={`/category/${cat.toLowerCase()}`}
                  className="h-full flex items-center px-2 lg:px-3 text-sm font-semibold uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors border-t-4 border-transparent hover:border-primary-foreground"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center space-x-4">
            <button
              className="text-secondary-foreground hover:text-primary transition-colors"
              onClick={() => console.log("Open Search Desktop")}
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              className="text-secondary-foreground hover:text-primary transition-colors lg:hidden"
              onClick={() => console.log("Open Menu Desktop")}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}