export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: { container: "w-8 h-8", text: "text-lg" },
    md: { container: "w-10 h-10", text: "text-xl" },
    lg: { container: "w-12 h-12", text: "text-2xl" },
  };

  const s = sizes[size];

  return (
    <div
      className={`${s.container} rounded-full bg-gradient-to-br from-rose-400 to-rose-600 flex items-center justify-center shadow-sm relative`}
    >
      <span
        className={`text-white font-bold ${s.text} absolute`}
        style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: "italic",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          lineHeight: 1,
        }}
      >
        M
      </span>
    </div>
  );
}
