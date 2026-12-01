// Navbar.jsx
import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Header } from "./Header";
import { Button } from "../components/common/Button";
import { navigationLinks } from "../constants/navigation";

const HEADER_OFFSET = 80; // matches the anchor's scrollMarginTop

// Smooth scroll with header offset
const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top, behavior: "smooth" });
};

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  // When arriving from another page (e.g. Login / Sign Up), scroll to the requested section
  useEffect(() => {
    const target = location.state?.scrollTo;
    if (location.pathname === "/" && target) {
      scrollToId(target);
      navigate("/", { replace: true, state: null });
    }
  }, [location, navigate]);

  const scrollToSection = (id) => (e) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      return;
    }
    scrollToId(id);
  };

  return (
    <Header
      rightContent={
        <>
          <Link
            to="/login"
            className="text-sm font-semibold text-[#374151] hover:text-blue-600 transition-colors"
          >
            Log In
          </Link>
          <Link to="/register">
            <Button
              variant="primary"
              className="rounded-full px-6 py-2.5 text-sm font-semibold bg-[#F97316] hover:bg-orange-600 text-white border-none transition-transform hover:scale-105 shadow-sm"
            >
              Get Started
            </Button>
          </Link>
        </>
      }
    >
      {navigationLinks.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          onClick={scrollToSection(link.id)}
          className="relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#2563EB] after:transition-all after:duration-300 hover:after:w-full cursor-pointer"
        >
          {link.label}
        </a>
      ))}
    </Header>
  );
}
