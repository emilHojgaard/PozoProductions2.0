import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function CursorFollower() {
  const dotRef = useRef(null);
  const hideTimeout = useRef(null);
  const isHome = useLocation().pathname === "/";

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;

    if (isHome || window.matchMedia("(pointer: coarse)").matches) {
      dot.style.opacity = "0";
      return;
    }

    const onMove = (e) => {
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      dot.style.opacity = "1";
      clearTimeout(hideTimeout.current);
      hideTimeout.current = setTimeout(() => {
        dot.style.opacity = "0";
      }, 150);
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      clearTimeout(hideTimeout.current);
    };
  }, [isHome]);

  return (
    <div
      ref={dotRef}
      className="fixed top-0 left-0 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full pointer-events-none z-[1070] opacity-0 transition-opacity duration-500"
      style={{
        backgroundColor: "transparent",
        boxShadow: "0 0 55px 26px rgba(0, 255, 0, 0.5)",
        filter: "blur(4px)",
      }}
    />
  );
}
