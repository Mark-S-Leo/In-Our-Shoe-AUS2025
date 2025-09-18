import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "../ui/ThemeToggle";

// ✅ Import Lucide icons
import { FiHome, FiInfo, FiUsers, FiCalendar, FiPhone } from "react-icons/fi";

interface DraggableSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const DraggableSidebar = ({ isOpen, onToggle }: DraggableSidebarProps) => {
  const { t } = useTranslation("navigation");
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [sidebarPosition, setSidebarPosition] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const lastPositionRef = useRef(0);
  const lastTimeRef = useRef(0);

  const SIDEBAR_WIDTH = 320;
  const DRAG_THRESHOLD = 50;
  const VELOCITY_THRESHOLD = 0.3;

  // ✅ Replace emojis with proper icons
  const navLinks = [
  { name: t("main.home"), href: "#home", icon: <FiHome className="w-5 h-5" /> },
  { name: t("main.about"), href: "#about", icon: <FiInfo className="w-5 h-5" /> },
  { name: t("main.team"), href: "#team", icon: <FiUsers className="w-5 h-5" /> },
  { name: t("main.events"), href: "#events", icon: <FiCalendar className="w-5 h-5" /> },
  { name: t("main.contact"), href: "#contact", icon: <FiPhone className="w-5 h-5" /> },
  ];

  // --- Drag logic (same as yours, unchanged) ---
  const handleDragStart = useCallback(
    (clientX: number) => {
      setIsDragging(true);
      setDragStartX(clientX);
      lastPositionRef.current = sidebarPosition;
      lastTimeRef.current = Date.now();
    },
    [sidebarPosition]
  );

  const handleDragMove = useCallback(
    (clientX: number) => {
      if (!isDragging) return;
      const deltaX = clientX - dragStartX;
      const newPosition = isOpen
        ? Math.min(0, Math.max(-SIDEBAR_WIDTH, deltaX))
        : Math.min(0, Math.max(-SIDEBAR_WIDTH, -SIDEBAR_WIDTH + deltaX));
      setSidebarPosition(newPosition);

      const now = Date.now();
      const timeDelta = now - lastTimeRef.current;
      if (timeDelta > 0) {
        const positionDelta = newPosition - lastPositionRef.current;
        setVelocity(positionDelta / timeDelta);
      }
      lastPositionRef.current = newPosition;
      lastTimeRef.current = now;
    },
    [isDragging, dragStartX, isOpen]
  );

  const handleDragEnd = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);
    const shouldOpen = isOpen
      ? sidebarPosition > -DRAG_THRESHOLD || velocity > VELOCITY_THRESHOLD
      : sidebarPosition > -SIDEBAR_WIDTH + DRAG_THRESHOLD || velocity > VELOCITY_THRESHOLD;
    if (shouldOpen !== isOpen) {
      onToggle();
    }
    setSidebarPosition(0);
    setVelocity(0);
  }, [isDragging, sidebarPosition, velocity, isOpen, onToggle]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleDragStart(e.clientX);
  };
  const handleMouseMove = useCallback(
    (e: MouseEvent) => handleDragMove(e.clientX),
    [handleDragMove]
  );
  const handleMouseUp = useCallback(() => handleDragEnd(), [handleDragEnd]);
  const handleTouchStart = (e: React.TouchEvent) => handleDragStart(e.touches[0].clientX);
  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      e.preventDefault();
      handleDragMove(e.touches[0].clientX);
    },
    [handleDragMove]
  );
  const handleTouchEnd = useCallback(() => handleDragEnd(), [handleDragEnd]);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("touchmove", handleTouchMove, { passive: false });
      document.addEventListener("touchend", handleTouchEnd);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        document.removeEventListener("touchmove", handleTouchMove);
        document.removeEventListener("touchend", handleTouchEnd);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

  const getTransform = () =>
    isDragging ? `translateX(${sidebarPosition}px)` : isOpen ? "translateX(0)" : `translateX(-${SIDEBAR_WIDTH}px)`;

  const handleBackdropClick = () => {
    if (isOpen && !isDragging) onToggle();
  };

  const handleLinkClick = (e?: React.MouseEvent<HTMLAnchorElement>, href?: string) => {
    if (e && href) {
      e.preventDefault();
      if (href === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.querySelector(href);
        if (el) {
          const y = (el as HTMLElement).getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }
    }
    if (isOpen) onToggle();
  };

  return (
    <>
      {(isOpen || isDragging) && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity duration-300"
          style={{
            opacity: isDragging
              ? Math.max(0, (SIDEBAR_WIDTH + sidebarPosition) / SIDEBAR_WIDTH) * 0.5
              : isOpen
              ? 0.5
              : 0,
          }}
          onClick={handleBackdropClick}
        />
      )}

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className="fixed top-0 left-0 h-full shadow-2xl z-50 lg:hidden transition-transform duration-300 ease-out"
        style={{
          width: `${SIDEBAR_WIDTH}px`,
          transform: getTransform(),
          transitionDuration: isDragging ? "0ms" : "300ms",
          backgroundColor: "var(--color-bg)",
          borderRight: "1px solid var(--color-border)",
        }}
      >
        {/* Drag Handle */}
        <div
          className="absolute top-0 right-0 w-6 h-full bg-gradient-to-l from-transparent to-black/5 cursor-grab active:cursor-grabbing flex items-center justify-center"
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          aria-hidden
        >
          <div className="w-1 h-8 rounded-full bg-[color:var(--color-text-secondary)]" />
        </div>

        {/* Sidebar Content */}
        <div className="h-full flex flex-col">
          {/* Header */}
          <div
            className="p-6 border-b"
            style={{
              borderColor: "var(--color-border)",
              background: "linear-gradient(to right, var(--color-bg-alt), var(--color-bg))",
            }}
          >
            <Link to="/" onClick={handleLinkClick} className="flex items-center space-x-3 group">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
              >
                <img src="../assets/logo.PNG" alt="InOurShoes Logo" className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-xl font-bold transition-colors duration-300" style={{ color: "var(--color-text-primary)" }}>
                  InOurShoes
                </h1>
                <p className="text-sm font-medium" style={{ color: "var(--color-text-secondary)" }}>
                  Building Inclusive Communities
                </p>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-6 space-y-2" aria-label="Sidebar navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex items-center space-x-4 p-4 rounded-xl transition-all duration-200 group hover:bg-neutral-100 hover:text-primary-600"
                style={{ color: "var(--color-text-secondary)" }}
              >
                <span className="group-hover:scale-110 transition-transform duration-200">{link.icon}</span>
                <span className="font-medium">{link.name}</span>
              </a>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-6 border-t space-y-4" style={{ borderTop: "1px solid var(--color-border)" }}>
            <div className="flex justify-center mb-2">
              <LanguageToggle />
            </div>
            <div className="flex justify-center mb-2">
              <ThemeToggle />
            </div>

            <button
              onClick={onToggle}
              className="w-full p-3 rounded-lg transition-all duration-200 text-center font-medium hover:bg-[color:var(--color-bg-alt)]"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Close Menu
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DraggableSidebar;
