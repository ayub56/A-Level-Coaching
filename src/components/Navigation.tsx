import { Link, useLocation } from "react-router-dom";
import { GraduationCap, Search, Plus, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: GraduationCap },
    { path: "/search", label: "Search", icon: Search },
    { path: "/add-coaching", label: "Add Coaching", icon: Plus },
    { path: "/about", label: "About", icon: Info },
  ];

  return (
    <nav className="bg-white shadow-soft border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-education-blue">
            <GraduationCap className="h-8 w-8" />
            A-Level Finder
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                  location.pathname === path
                    ? "bg-education-blue text-white"
                    : "text-foreground hover:bg-education-light-blue"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </div>

          <div className="md:hidden">
            <Button variant="outline" size="sm">
              Menu
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}