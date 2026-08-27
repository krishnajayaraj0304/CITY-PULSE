export default function ConvergencePulse({
  count = 5,
  size = 120,
  color = "var(--red-bright)",
}) {
  const dots = Array.from({
    length: count,
  });

  const radius = size * 0.38;

  return (
    <div
      className="relative flex items-center justify-center"
      style={{
        width: size,
        height: size,
      }}
    >
      {/* Outer civic pulse rings */}
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`pulse-ring absolute rounded-full ${
            i === 1
              ? "delay-1"
              : i === 2
              ? "delay-2"
              : ""
          }`}
          style={{
            width: size * 0.42,
            height: size * 0.42,

            border:
              i === 1
                ? "1px solid rgba(245,185,66,0.45)"
                : "1px solid rgba(215,25,32,0.48)",

            boxShadow:
              i === 1
                ? "0 0 18px rgba(245,185,66,0.12)"
                : "0 0 18px rgba(215,25,32,0.14)",
          }}
        />
      ))}

      {/* Inner gold ring */}
      <span
        className="absolute rounded-full"
        style={{
          width: size * 0.31,
          height: size * 0.31,

          border:
            "1px solid rgba(245,185,66,0.32)",

          background:
            "rgba(245,185,66,0.025)",

          boxShadow:
            "inset 0 0 16px rgba(245,185,66,0.05)",
        }}
      />

      {/* Core incident */}
      <span
        className="absolute rounded-full"
        style={{
          width: size * 0.20,
          height: size * 0.20,

          background:
            "radial-gradient(circle at 35% 30%, #FF686C 0%, #D71920 50%, #820A0E 100%)",

          border:
            "1px solid rgba(255,180,180,0.28)",

          boxShadow:
            "0 0 25px rgba(215,25,32,0.60), 0 0 45px rgba(215,25,32,0.20)",
        }}
      />

      {/* Core gold point */}
      <span
        className="absolute rounded-full"
        style={{
          width: size * 0.055,
          height: size * 0.055,

          background:
            "var(--gold)",

          boxShadow:
            "0 0 10px rgba(245,185,66,0.80)",
        }}
      />

      {/* Converging citizen report dots */}
      {dots.map((_, i) => {
        const angle =
          (i / count) *
          Math.PI *
          2;

        const tx =
          Math.cos(angle) *
          radius;

        const ty =
          Math.sin(angle) *
          radius;

        const isGold =
          i % 3 === 0;

        return (
          <span
            key={i}
            className="converge-dot absolute rounded-full"
            style={{
              width:
                i % 2 === 0
                  ? 8
                  : 7,

              height:
                i % 2 === 0
                  ? 8
                  : 7,

              background: isGold
                ? "var(--gold)"
                : color,

              boxShadow: isGold
                ? "0 0 10px rgba(245,185,66,0.55)"
                : "0 0 10px rgba(215,25,32,0.48)",

              "--tx": `${tx}px`,
              "--ty": `${ty}px`,

              animationDelay: `${
                (i / count) *
                1.2
              }s`,
            }}
          />
        );
      })}

      {/* subtle vertical civic signal */}
      <span
        className="absolute"
        style={{
          width: 1,
          height: size * 0.16,

          background:
            "linear-gradient(to bottom, transparent, rgba(245,185,66,0.32), transparent)",

          transform:
            `translateY(-${size * 0.24}px)`,
        }}
      />

      <span
        className="absolute"
        style={{
          width: 1,
          height: size * 0.16,

          background:
            "linear-gradient(to bottom, transparent, rgba(215,25,32,0.30), transparent)",

          transform:
            `translateY(${size * 0.24}px)`,
        }}
      />
    </div>
  );
}