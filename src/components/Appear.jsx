import { useInView } from "../hooks/useInView.js";

// Pembungkus animasi scroll.
// props: dir = "up" | "left" | "right" | "zoom", delay = ms
export default function Appear({ children, dir = "up", delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={`fx fx-${dir} ${visible ? "fx-shown" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
