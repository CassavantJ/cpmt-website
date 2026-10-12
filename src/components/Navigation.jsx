import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { LuSun, LuMoon, LuChevronDown, LuArrowRight, LuPhone } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import siteConfig from "../siteConfig";
import machineData from "../machines.json";
import automationData from "../automation.json";

const Navigation = () => {
  const { isDark, setIsDark, t } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [hoveredDropdownItem, setHoveredDropdownItem] = useState(null);
  const dropdownTimeout = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const machineCategories = machineData.categories.filter((c) => c.id !== "all");
  const automationCategories = automationData.categories;

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.search]);

  // Lock page scroll and allow Escape to close while the mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const navItems = [
    {
      label: "Machines",
      to: "/machines",
      dropdown: {
        columns: 2,
        minWidth: 400,
        items: machineCategories.map((cat) => ({ id: cat.id, label: cat.label, to: `/machines/category/${cat.id}` })),
        viewAll: { label: "View All Machines", to: "/machines" },
      },
    },
    {
      label: "Automation",
      to: "/automation",
      dropdown: {
        columns: 1,
        minWidth: 250,
        items: automationCategories.map((cat) => ({ id: `auto-${cat.id}`, label: cat.label, to: `/automation?category=${cat.id}` })),
        viewAll: { label: "View All Automation", to: "/automation" },
      },
    },
    { label: "Services", to: "/services" },
    { label: "Industries", to: "/industries" },
    { label: "Support", to: "/support" },
    { label: "About Us", to: "/about" },
  ];

  const scrolled = scrollY > 40;
  // Over the home page hero photo, use light text and the light logo
  const onDark = isHome && !scrolled && !menuOpen;

  const openMenu = (label) => {
    clearTimeout(dropdownTimeout.current);
    setOpenDropdown(label);
  };
  const closeMenuSoon = () => {
    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  const renderDropdown = (item) => {
    const { dropdown } = item;
    const isOpen = openDropdown === item.label;
    const isActive = location.pathname.startsWith(item.to);

    return (
      <div
        key={item.label}
        onMouseEnter={() => openMenu(item.label)}
        onMouseLeave={closeMenuSoon}
        onFocus={() => openMenu(item.label)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) closeMenuSoon(); }}
        style={{ position: "relative" }}
      >
        <Link
          to={item.to}
          className={`nav-link${isActive ? " active" : ""}`}
          aria-haspopup="true"
          aria-expanded={isOpen}
          style={{ display: "flex", alignItems: "center", gap: 4 }}
        >
          {item.label}
          <LuChevronDown size={14} style={{ opacity: 0.6, transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
        </Link>
        {isOpen && (
          <div className="nav-dropdown" style={{
            position: "absolute",
            top: "calc(100% + 14px)",
            left: "50%",
            transform: "translateX(-50%)",
            background: t.bgCard,
            border: `1px solid ${t.borderPrimary}`,
            borderRadius: 14,
            padding: 8,
            display: "grid",
            gridTemplateColumns: `repeat(${dropdown.columns}, 1fr)`,
            gap: 2,
            minWidth: dropdown.minWidth,
            boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
            zIndex: 1000,
            animation: "menuIn 0.18s ease-out",
          }}>
            {/* Hover bridge so the menu doesn't close crossing the gap */}
            <div style={{ position: "absolute", top: -14, left: 0, right: 0, height: 14 }} />
            {dropdown.items.map((link) => (
              <Link
                key={link.id}
                to={link.to}
                onMouseEnter={() => setHoveredDropdownItem(link.id)}
                onMouseLeave={() => setHoveredDropdownItem(null)}
                style={{
                  padding: "10px 14px",
                  fontSize: 14,
                  color: hoveredDropdownItem === link.id ? t.textPrimary : t.textSecondary,
                  textDecoration: "none",
                  borderRadius: 8,
                  background: hoveredDropdownItem === link.id ? t.bgSection : "transparent",
                  transition: "all 0.15s",
                  whiteSpace: "nowrap",
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={dropdown.viewAll.to}
              onMouseEnter={() => setHoveredDropdownItem(`${item.label}-all`)}
              onMouseLeave={() => setHoveredDropdownItem(null)}
              style={{
                gridColumn: "1 / -1",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 14px",
                marginTop: 4,
                fontSize: 14,
                fontWeight: 600,
                color: "#C12033",
                textDecoration: "none",
                borderRadius: 8,
                borderTop: `1px solid ${t.borderPrimary}`,
                background: hoveredDropdownItem === `${item.label}-all` ? t.accentSoft : "transparent",
                transition: "all 0.15s",
              }}
            >
              {dropdown.viewAll.label}
              <LuArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    );
  };

  const renderNavLink = (item) => {
    if (item.dropdown) return renderDropdown(item);
    return (
      <NavLink key={item.label} to={item.to} className="nav-link">
        {item.label}
      </NavLink>
    );
  };

  const themeToggle = (
    <button
      type="button"
      className="icon-btn"
      onClick={() => setIsDark(!isDark)}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <LuSun size={18} /> : <LuMoon size={18} />}
    </button>
  );

  return (
    <nav className={onDark ? "nav-on-dark" : undefined} aria-label="Main" style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 999,
      padding: "0 clamp(16px, 4vw, 48px)",
      height: 76,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: scrolled ? t.navBgScroll : "transparent",
      backdropFilter: scrolled ? "saturate(180%) blur(20px)" : "none",
      WebkitBackdropFilter: scrolled ? "saturate(180%) blur(20px)" : "none",
      borderBottom: `1px solid ${scrolled ? t.borderPrimary : "transparent"}`,
      transition: "background 0.3s, border-color 0.3s",
    }}>
      <Link to="/" aria-label="CPMT home" style={{ display: "flex", alignItems: "center", position: "relative", zIndex: 1002 }}>
        <img
          src={onDark ? "/images/CPMTLogoLight.svg" : t.logo}
          alt="CPMT - Cassavant Precision Machine Tools"
          style={{ height: 40, width: "auto" }}
        />
      </Link>

      <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {navItems.map(renderNavLink)}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginLeft: 4 }}>
          {themeToggle}
          <Link to="/contact" className="cta-primary btn-sm">
            Contact Us
          </Link>
        </div>
      </div>

      <button
        type="button"
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
      >
        <span style={{ transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
        <span style={{ opacity: menuOpen ? 0 : 1 }} />
        <span style={{ transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
      </button>

      {menuOpen && (
        <div id="mobile-menu" className="mobile-menu">
          {navItems.map((item) => (
            <NavLink key={item.label} to={item.to} className="nav-link">
              {item.label}
              <LuArrowRight size={20} style={{ opacity: 0.4 }} />
            </NavLink>
          ))}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 32 }}>
            <Link to="/contact" className="cta-primary" style={{ width: "100%" }}>
              Contact Us <LuArrowRight size={18} />
            </Link>
            <a href={siteConfig.phone.href} className="cta-outline" style={{ width: "100%" }}>
              <LuPhone size={18} /> {siteConfig.phone.label}
            </a>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 28, color: t.textTertiary, fontSize: 14 }}>
            {themeToggle}
            {isDark ? "Dark mode" : "Light mode"}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
