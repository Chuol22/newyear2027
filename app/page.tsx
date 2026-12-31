const SPARKLES = [
  { left: "10%", top: "14%", size: 4, delay: "0s", duration: "6s" },
  { left: "22%", top: "78%", size: 3, delay: "1.4s", duration: "7.5s" },
  { left: "44%", top: "10%", size: 5, delay: "0.8s", duration: "6.8s" },
  { left: "58%", top: "20%", size: 3, delay: "2.2s", duration: "5.8s" },
  { left: "78%", top: "12%", size: 4, delay: "0.4s", duration: "7.2s" },
  { left: "89%", top: "38%", size: 3, delay: "1.9s", duration: "6.4s" },
  { left: "92%", top: "84%", size: 4, delay: "2.7s", duration: "7.8s" },
  { left: "50%", top: "90%", size: 3, delay: "1.1s", duration: "6.2s" },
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

      {/* Main layout: big clear portrait + separate gold-bordered message */}
      <section className="showcase" aria-label="Happy New Year 2027 greeting">
        <figure className="gold-frame portrait-frame">
          <div className="frame-inner portrait-inner">
            <img
              src="/chuoon.jpg"
              alt="Chuoon portrait"
              className="portrait-image"
            />
          </div>
          <span className="frame-ornament orn-tl" aria-hidden="true" />
          <span className="frame-ornament orn-tr" aria-hidden="true" />
          <span className="frame-ornament orn-bl" aria-hidden="true" />
          <span className="frame-ornament orn-br" aria-hidden="true" />
        </figure>

        <div className="gold-frame message-frame">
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
          </div>
          <span className="frame-ornament orn-tl" aria-hidden="true" />
          <span className="frame-ornament orn-tr" aria-hidden="true" />
          <span className="frame-ornament orn-bl" aria-hidden="true" />
          <span className="frame-ornament orn-br" aria-hidden="true" />
        </div>
      </section>
    </main>
  );
}
