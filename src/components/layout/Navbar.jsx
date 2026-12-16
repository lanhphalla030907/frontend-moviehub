import {
  Clapperboard,
  LogOut,
  Menu,
  Search,
  Shield,
  UserRound,
  X,
} from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../../constants/app.constants";
import { useAuth } from "../../hooks/useAuth";
import { useLanguage } from "../../i18n";
import LanguageSwitcher from "../common/LanguageSwitcher";

const navItem =
  "flex items-center gap-1.5 px-2.5 py-2 text-sm text-muted transition-colors hover:text-copy [&.active]:text-copy";
const button =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-brand bg-brand px-4 text-sm font-extrabold text-white transition-colors hover:bg-brand-light focus-visible:outline-none";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isAdmin = user?.roles?.includes("ADMIN");
  const { t } = useLanguage();

  const isHome = location.pathname === "/";
  // Fully transparent ONLY at top of home page
  const transparent = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setScrolled(window.scrollY > 16);
    setOpen(false);
  }, [location.pathname]);

  async function handleLogout() {
    await logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        transparent
          ? "border-transparent bg-transparent shadow-none backdrop-blur-none"
          : "border-b border-white/6 bg-ink/90 shadow-lg shadow-black/25 backdrop-blur-xl"
      }`}
    >
      <nav
        className="relative mx-auto flex h-[68px] w-[calc(100%-2rem)] max-w-[1180px] items-center justify-between gap-4 sm:w-[calc(100%-3rem)]"
        aria-label="Main navigation"
      >
        <Link
          className="flex items-center gap-2 text-lg font-extrabold"
          to="/"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-7 place-items-center rounded-lg bg-brand text-ink">
            <Clapperboard size={19} />
          </span>
          <span>
            Siev<span className="text-brand-light">Flex</span>
          </span>
        </Link>

        <button
          className="p-2 text-copy md:hidden"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <div
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-[68px] flex-col gap-4 border-b border-line bg-surface p-4 shadow-2xl shadow-black/40 md:static md:flex md:flex-1 md:flex-row md:items-center md:justify-between md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <div className="flex flex-col md:flex-row md:items-center">
            {NAV_ITEMS.map((item) => (
              <NavLink
                end={item.to === "/"}
                className={navItem}
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
              >
                {t(item.label)}
              </NavLink>
            ))}
          </div>
          <div className="flex flex-col md:flex-row md:items-center">
            {user ? (
              <>
                <LanguageSwitcher />
                {isAdmin && (
                  <NavLink
                    className={navItem}
                    to="/admin"
                    title={t("nav.admin")}
                  >
                    <Shield size={17} />
                    <span>{t("nav.admin")}</span>
                  </NavLink>
                )}
                <NavLink
                  className={navItem}
                  to="/profile"
                  onClick={() => setOpen(false)}
                >
                  <UserRound size={17} />
                  <span>{user.name.split(" ")[0]}</span>
                </NavLink>
                <button
                  className={navItem}
                  type="button"
                  onClick={handleLogout}
                >
                  <LogOut size={16} />
                  {t("nav.logout")}
                </button>
              </>
            ) : (
              <>
                <LanguageSwitcher />
                <NavLink className={navItem} to="/search">
                  <Search size={17} />
                  <span>{t("nav.explore")}</span>
                </NavLink>
                <NavLink className={navItem} to="/login">
                  {t("nav.login")}
                </NavLink>
                <NavLink
                  className={`${button} min-h-[34px] px-3 text-xs`}
                  to="/register"
                >
                  {t("nav.register")}
                </NavLink>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}