import Link from "next/link";
import { useRouter } from "next/router";
import axios from "axios";
import { useState } from "react";

export default function Topbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  const isActive = (path) => {
    return router.pathname === path || router.pathname.startsWith(`${path}/`);
  };

  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout");
      router.push("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <aside className="side">
      <Link href="/dashboard" className="side-brand">
        <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12h4l3-8 6 16 3-8h4" />
        </svg>
        UptimeGuard
      </Link>
      <button className="side-toggle" aria-label="Toggle menu" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)}>
        ☰
      </button>
      <nav className={`side-nav ${isMenuOpen ? "open" : ""}`}>
        {[["/dashboard", "Dashboard"], ["/monitors", "Monitors"], ["/incidents", "Incidents"]].map(([path, label]) => (
          <Link key={path} href={path} className={isActive(path) ? "active" : ""}>{label}</Link>
        ))}
        <button onClick={handleLogout}>Logout</button>
      </nav>
    </aside>
  );
}
