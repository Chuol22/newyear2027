const SPARKLES = [
  { left: "8%", top: "14%", size: 4, delay: "0s", duration: "6s" },
  { left: "18%", top: "36%", size: 3, delay: "1.6s", duration: "7.2s" },
  { left: "24%", top: "78%", size: 3, delay: "1.2s", duration: "7.5s" },
  { left: "38%", top: "10%", size: 5, delay: "0.8s", duration: "6.8s" },
  { left: "54%", top: "20%", size: 3, delay: "2.2s", duration: "5.8s" },
  { left: "66%", top: "8%", size: 4, delay: "0.5s", duration: "6.6s" },
  { left: "78%", top: "14%", size: 4, delay: "0.4s", duration: "7.2s" },
  { left: "89%", top: "38%", size: 3, delay: "1.9s", duration: "6.4s" },
  { left: "92%", top: "84%", size: 4, delay: "2.7s", duration: "7.8s" },
  { left: "50%", top: "90%", size: 3, delay: "1.1s", duration: "6.2s" },
  { left: "32%", top: "54%", size: 3, delay: "2.9s", duration: "6.9s" },
  { left: "74%", top: "68%", size: 3, delay: "1.4s", duration: "7.4s" },
];

const FIREWORKS = [
  { left: "14%", top: "16%", delay: "0.6s", duration: "5.4s" },
  { left: "36%", top: "22%", delay: "2.8s", duration: "6.2s" },
  { left: "84%", top: "18%", delay: "1.7s", duration: "5.8s" },
];

export default function NewYearPage() {
  return (
    <main className="new-year-page">
      {/* Ambient blurred fill behind full background so edges match seamlessly */}
      <img
        src="/hny.jpg"
        alt=""
        aria-hidden="true"
        className="backdrop-blur"
      />

      {/* Full, uncropped Happy New Year 2027 background image */}
      <img
        src="/hny.jpg"
        alt="Happy New Year 2027 celebration with golden fireworks"
        className="background-full"
      />
      <div className="background-vignette" aria-hidden="true" />

      {/* Soft blooming firework bursts */}
      <div className="fireworks" aria-hidden="true">
        {FIREWORKS.map((fw, index) => (
          <span
            key={index}
            className="firework-burst"
            style={{
              left: fw.left,
              top: fw.top,
              animationDelay: fw.delay,
              animationDuration: fw.duration,
            }}
          />
        ))}
      </div>

      {/* Ornamental double gold page border */}
      <div className="page-border" aria-hidden="true">
        <span className="corner corner-tl" />
        <span className="corner corner-tr" />
        <span className="corner corner-bl" />
        <span className="corner corner-br" />
      </div>

      <div className="sparkles" aria-hidden="true">
        {SPARKLES.map((sparkle, index) => (
          <span
            key={index}
            className="sparkle"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              animationDelay: sparkle.delay,
              animationDuration: sparkle.duration,
            }}
          />
        ))}
      </div>

      {/* Main layout: portrait & message gracefully orbiting a spinning gold ring */}
      <section className="showcase" aria-label="Happy New Year 2027 greeting">
        <div className="ring-stage">
          {/* Spinning double gold orbital ring */}
          <div className="gold-ring" aria-hidden="true">
            <span className="gold-ring-inner" />
            <span className="ring-gem gem-1" />
            <span className="ring-gem gem-2" />
            <span className="ring-gem gem-3" />
            <span className="ring-gem gem-4" />
          </div>

          {/* Orbit arm 1: Portrait (counter-rotates to stay upright) */}
          <div className="orbit-arm orbit-arm-portrait">
            <div className="orbit-upright orbit-upright-portrait">
              <figure className="gold-frame portrait-frame">
                <div className="frame-shimmer" aria-hidden="true" />
                <div className="frame-inner portrait-inner">
                  <img
                    src="/chuoon.jpg"
                    alt="Chuoon portrait"
                    className="portrait-image"
                  />
                  <div className="card-sheen" aria-hidden="true" />
                </div>
                <span className="frame-ornament orn-tl" aria-hidden="true" />
                <span className="frame-ornament orn-tr" aria-hidden="true" />
                <span className="frame-ornament orn-bl" aria-hidden="true" />
                <span className="frame-ornament orn-br" aria-hidden="true" />
              </figure>
            </div>
          </div>

          {/* Orbit arm 2: Message (opposite side, counter-rotates to stay upright) */}
          <div className="orbit-arm orbit-arm-message">
            <div className="orbit-upright orbit-upright-message">
              <div className="gold-frame message-frame">
                <div className="frame-shimmer frame-shimmer-delayed" aria-hidden="true" />
                <div className="frame-inner message-inner">
                  <div className="message-divider" aria-hidden="true">
                    <span className="divider-line" />
                    <span className="divider-diamond" />
                    <span className="divider-line" />
                  </div>

                  <h1 className="message-headline">
                    Cheers to 2027! <span aria-hidden="true">🎆</span>
                  </h1>
                  <p className="message-body">
                    Wishing my favorite people a bright, healthy, and joyful new year.
                    So grateful for you all!
                  </p>
                  <span className="message-signature">
                    With love to family &amp; friends
                  </span>
                  <div className="card-sheen" aria-hidden="true" />
                </div>
                <span className="frame-ornament orn-tl" aria-hidden="true" />
                <span className="frame-ornament orn-tr" aria-hidden="true" />
                <span className="frame-ornament orn-bl" aria-hidden="true" />
                <span className="frame-ornament orn-br" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
