import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "Intake", to: "/intake" },
  { label: "Results", to: "/results" },
  { label: "Compare", to: "/compare" },
  { label: "Premium", to: "/premium" },
  { label: "Dashboard", to: "/dashboard" }
];

export const Navbar = () => (
  <header className="px-6 py-6">
    <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
      <Link to="/" className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-ink-900 text-white flex items-center justify-center font-semibold">
          IB
        </div>
        <div>
          <p className="text-lg font-semibold">IndustryBroker</p>
          <p className="text-xs text-steel-500">Asset routing intelligence</p>
        </div>
      </Link>
      <nav className="hidden items-center gap-6 text-sm font-semibold text-steel-600 md:flex">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `transition hover:text-ink-900 ${
                isActive ? "text-ink-900" : "text-steel-500"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <Link to="/intake" className="btn-primary">
        Analyse my asset
        <ArrowUpRight className="ml-2 h-4 w-4" />
      </Link>
    </div>
  </header>
);
