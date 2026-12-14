import { lazy, Suspense, useEffect, useRef } from "react";

const Sun = lazy(() => import("./Sun.jsx"));

const facts = [
    [
        "Star classification",
        <>
            G-type main-sequence star <small>G2V</small>
        </>,
    ],
    [
        "Age",
        <>
            4.6 billion <small>years</small>
        </>,
    ],
    ["Primary elements", "Hydrogen and helium"],
    ["Energy source", "Nuclear fusion"],
];
const stats = [
    [
        "Diameter",
        "SIZE",
        <>
            1.39<small>M</small> <small>km</small>
        </>,
        "Approximately 109 times Earth’s diameter",
    ],
    [
        "Mass",
        "SOLAR MASS",
        <>
            1.989 <small>× 10³⁰</small> <small>kg</small>
        </>,
        "About 333,000 times the mass of Earth.",
    ],
    [
        "Share of Solar System mass",
        "SYSTEM SHARE",
        <>
            99.86<small>%</small>
        </>,
        "The Sun contains 99.86% of the Solar System’s total mass",
    ],
    [
        "Sunlight to Earth",
        "LIGHT DELAY",
        <>
            8<small> min</small> 20<small> sec</small>
        </>,
        "Time for sunlight to reach Earth",
    ],
];
const layers = [
    [
        "photosphere",
        "VISIBLE LAYER",
        "Photosphere",
        "Photosphere",
        <>
            The visible plasma layer, at about <b>5,500°C</b>.
        </>,
    ],
    [
        "chromo",
        "REDDISH LAYER",
        "Chromosphere",
        "Chromosphere",
        "A thin, reddish layer above the photosphere.",
    ],
    [
        "transition",
        "RAPID HEATING",
        "Transition region",
        "Transition Region",
        "A narrow region where temperature rises rapidly.",
    ],
    [
        "corona",
        "OUTERMOST ATMOSPHERE",
        "Corona",
        "Corona",
        <>
            Up to <b>2 million °C</b>. Releases charged particles as solar wind.
        </>,
    ],
];
const features = [
    [
        "01 · SUNSPOTS",
        "spot",
        "Sunspots",
        "Cooler magnetic regions, darker than the surrounding plasma.",
    ],
    [
        "02 · SOLAR FLARES",
        "flare",
        "Solar flares",
        "Sudden energy bursts that can affect space weather.",
    ],
    [
        "03 · PROMINENCES",
        "prominence",
        "Prominences",
        "Giant plasma arches held aloft by magnetic fields.",
    ],
];
const artwork = {
    spot: {
        src: "/images/solar/sunspots.webp",
        alt: "NASA image showing sunspots across the orange solar surface",
        credit: "NASA / SDO · HMI + AIA",
    },
    flare: {
        src: "/images/solar/flare.webp",
        alt: "NASA image showing a bright solar flare erupting from the Sun",
        credit: "NASA / SDO · AIA 131 Å",
    },
    prominence: {
        src: "/images/solar/prominence.webp",
        alt: "NASA image showing a plasma prominence above the solar limb",
        credit: "NASA / SDO · AIA 304 Å",
    },
};
const milestones = [
    [
        "01 — NEBULA",
        "◌",
        "Cloud gathers",
        "A giant cloud of gas and dust begins to collapse under gravity.",
    ],
    [
        "02 — COLLAPSE",
        "◎",
        "Gravitational collapse",
        "Material gathers at the center as the young Sun grows hotter and denser.",
    ],
    [
        "03 — FUSION",
        "✳",
        "Fusion ignites",
        "Once its core grows hot and dense enough, hydrogen fusion begins.",
    ],
    [
        "04 — WORLDS",
        "⊙",
        "Worlds take shape",
        "Leftover material gradually gathers into planets and other Solar System objects.",
    ],
];
const motions = [
    [
        "GALACTIC ORBIT",
        "225–250 million",
        "years",
        "Approximate time to orbit the center of the Milky Way.",
    ],
    [
        "EQUATORIAL ROTATION",
        "About 25",
        "days",
        "Approximate rotation period at the solar equator.",
    ],
    [
        "POLAR ROTATION",
        "About 35",
        "days",
        "Approximate rotation period at the solar poles.",
    ],
    [
        "DIFFERENTIAL ROTATION",
        "Differential",
        "rotation",
        "Different latitudes rotate at different speeds; this is differential rotation.",
    ],
];
const sources = [
    [
        "01",
        "Our Sun",
        "NASA · Our Sun: Facts",
        "https://science.nasa.gov/sun/facts/",
    ],
    [
        "02",
        "Solar structure",
        "NASA · Layers of the Sun",
        "https://science.nasa.gov/sun/structure/",
    ],
    [
        "03",
        "Solar Dynamics Observatory",
        "NASA · Solar Dynamics Observatory",
        "https://sdo.gsfc.nasa.gov/",
    ],
    [
        "04",
        "Parker Solar Probe",
        "NASA · Parker Solar Probe",
        "https://science.nasa.gov/mission/parker-solar-probe/",
    ],
];
function Kicker({ index, children, meta }) {
    return (
        <div className="section-kicker">
            <span>
                {index} / {children}
            </span>
            <span className="mono">{meta}</span>
        </div>
    );
}
function App() {
    const progressRef = useRef(null);
    const mainRef = useRef(null);

    useEffect(() => {
        const updateProgress = () => {
            const scrollable =
                document.documentElement.scrollHeight - window.innerHeight;
            if (progressRef.current) {
                progressRef.current.style.width =
                    (scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0) +
                    "%";
            }
        };
        const observer = new ResizeObserver(updateProgress);
        if (mainRef.current) observer.observe(mainRef.current);
        window.addEventListener("scroll", updateProgress, { passive: true });
        window.addEventListener("resize", updateProgress);
        updateProgress();
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", updateProgress);
            window.removeEventListener("resize", updateProgress);
        };
    }, []);

    useEffect(() => {
        const canvas = document.getElementById("starfield");
        const context = canvas?.getContext("2d");
        if (!context) return undefined;
        let animationFrame;
        let stars = [];
        let width = 0;
        let height = 0;
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        let seed = 17463;
        const random = () => {
            seed = (seed * 16807) % 2147483647;
            return (seed - 1) / 2147483646;
        };
        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
            stars = Array.from(
                { length: Math.min(150, Math.floor((width * height) / 7500)) },
                () => ({
                    x: random() * width,
                    y: random() * height,
                    radius: random() * 0.9 + 0.2,
                    opacity: random() * 0.42 + 0.12,
                    speed: random() * 0.0018 + 0.0004,
                    phase: random() * 8,
                }),
            );
        };
        let start;
        const draw = (time) => {
            if (!start) start = time;
            context.clearRect(0, 0, width, height);
            for (const star of stars) {
                const shimmer = reduceMotion
                    ? 1
                    : 0.77 + Math.sin(time * star.speed + star.phase) * 0.23;
                context.beginPath();
                context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                context.fillStyle = `rgba(228,218,211,${star.opacity * shimmer})`;
                context.fill();
            }
            if (!reduceMotion) animationFrame = requestAnimationFrame(draw);
        };
        resize();
        draw(0);
        window.addEventListener("resize", resize);
        if (reduceMotion) draw(0);
        else animationFrame = requestAnimationFrame(draw);
        return () => {
            cancelAnimationFrame(animationFrame);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <>
            <div className="progress" aria-hidden="true">
                <span id="reading-progress" ref={progressRef} />
            </div>
            <canvas id="starfield" aria-hidden="true" />
            <header className="topbar">
                <a className="brand" href="#home">
                    <span className="brand-mark">✳</span>
                    <span>
                        SOLAR <span className="muted">/</span> SYSTEM
                    </span>
                </a>
                <nav className="nav" aria-label="Page navigation">
                    <a href="#overview">Overview</a>
                    <a href="#structure">Structure</a>
                    <a href="#activity">Solar activity</a>
                    <a href="#mysteries">Open questions</a>
                </nav>
            </header>
            <main ref={mainRef}>
                <section className="hero" id="home">
                    <div className="hero-copy">
                        <span className="eyebrow">
                            <span className="live-dot" />A journey to the heart
                            of a star{" "}
                            <span className="mono">· SOLAR STUDY 001</span>
                        </span>
                        <h1>
                            Meet our <br />
                            STAR<span className="title-period">.</span>
                            <span className="hero-english">THE SUN</span>
                        </h1>
                        <p className="hero-description">
                            An ordinary star at the heart of our Solar System.
                            <br />{" "}
                            Its story began in a cloud of dust. It is still
                            unfolding.
                        </p>
                        <a className="explore-link" href="#overview">
                            <span className="explore-icon">↓</span>Explore the
                            Sun <span className="mono">SCROLL TO DISCOVER</span>
                        </a>
                    </div>
                    <div
                        className="sun-scene"
                        aria-label="Real-time 3D model of the Sun">
                        <div className="orbit orbit-one" />
                        <div className="orbit orbit-two" />
                        <div className="orbit orbit-three" />
                        <div className="sun-halo" />
                        <Suspense fallback={<div className="sun-loading" />}>
                            <Sun />
                        </Suspense>
                        <span className="scene-label scene-label-top mono">
                            G2V · MAIN-SEQUENCE STAR
                        </span>
                        <span className="scene-label scene-label-bottom mono">
                            SOL · 4.6 BILLION YEARS
                        </span>
                        <span className="scene-coordinate mono">
                            OUR SOLAR NEIGHBORHOOD
                        </span>
                    </div>
                    <div className="hero-foot">
                        <span className="mono">THE LOCAL STAR</span>
                        <span>149.6 million km from Earth</span>
                        <span className="mono">01 / 11</span>
                    </div>
                </section>
                <section className="intro section-pad" id="overview">
                    <Kicker index="01" meta="STELLAR PROFILE">
                        Stellar profile
                    </Kicker>
                    <div className="intro-grid">
                        <div>
                            <h2>
                                Not a planet.
                                <br />
                                <span className="text-muted">
                                    The beginning of countless worlds.
                                </span>
                            </h2>
                            <p className="body-copy">
                                The Sun is the center of our Solar System and
                                the closest star to Earth. Its hot plasma
                                releases light and heat as hydrogen fuses into
                                helium in the core.
                            </p>
                        </div>
                        <div className="profile-card">
                            <div className="card-heading">
                                <span>STELLAR PROFILE</span>
                                <span className="mono">SOL / G2V</span>
                            </div>
                            {facts.map(([label, value]) => (
                                <div className="profile-row" key={label}>
                                    <span>
                                        {label === "Main composition"
                                            ? "Primary elements"
                                            : label === "Star classification"
                                              ? "Classification"
                                              : label}
                                    </span>
                                    <strong>{value}</strong>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="stat-grid">
                        {stats.map(([label, eng, value, unit]) => (
                            <article className="stat" key={eng}>
                                <span className="stat-label">
                                    <span>{label}</span>
                                </span>
                                <strong>{value}</strong>
                                {unit && (
                                    <span className="stat-unit">{unit}</span>
                                )}
                            </article>
                        ))}
                    </div>
                    <p className="radius-note">
                        <span className="mono">RADIUS</span>
                        <span>
                            Average radius: <strong>696,000 km</strong>
                        </span>
                    </p>
                </section>
                <section className="distance-section section-pad" id="distance">
                    <Kicker index="02" meta="THE SUN · EARTH">
                        DISTANCE FROM EARTH
                    </Kicker>
                    <div className="distance-layout">
                        <div>
                            <span className="eyebrow mono">
                                OUR PLACE IN SPACE
                            </span>
                            <h2>
                                A beam of light
                                <br />
                                takes{" "}
                                <span className="accent">
                                    8 minutes and 20 seconds
                                </span>
                            </h2>
                            <p className="body-copy">
                                The average Earth–Sun distance defines the
                                Astronomical Unit, one of astronomy’s
                                fundamental measurements.
                            </p>
                            <div className="distance-data">
                                <span>AVERAGE DISTANCE</span>
                                <strong>
                                    149.6 million <span>km</span>
                                </strong>
                                <span className="mono">
                                    1 ASTRONOMICAL UNIT · AU
                                </span>
                            </div>
                        </div>
                        <div className="distance-diagram">
                            <div className="distance-track">
                                <span className="mini-sun" />
                                <span className="beam" />
                                <span className="mini-earth" />
                            </div>
                            <div className="distance-caption mono">
                                <span>SUN</span>
                                <span>LIGHT TRAVEL TIME · 08:20</span>
                                <span>EARTH</span>
                            </div>
                            <span className="diagram-note">
                                DISTANCES NOT TO SCALE
                            </span>
                        </div>
                    </div>
                </section>
                <section className="formation section-pad" id="formation">
                    <Kicker index="03" meta="A STAR IS BORN">
                        A STAR IS BORN
                    </Kicker>
                    <div className="formation-head">
                        <h2>
                            It all began
                            <br />
                            in a nebula.
                        </h2>
                        <p className="body-copy">
                            About 4.6 billion years ago, gravity pulled a vast
                            cloud of gas and dust inward. The Sun formed at its
                            heart. Leftover material gathered into planets,
                            comets and other worlds.
                        </p>
                    </div>
                    <div className="timeline">
                        {milestones.map(([step, symbol, title, copy]) => (
                            <article className="timeline-step" key={step}>
                                <span className="step-number mono">{step}</span>
                                <span className="step-symbol">{symbol}</span>
                                <h3>{title}</h3>
                                <p>{copy}</p>
                            </article>
                        ))}
                    </div>
                </section>
                <section
                    className="structure-section section-pad"
                    id="structure">
                    <Kicker index="04" meta="SOLAR ATMOSPHERE · 1 OF 2">
                        FROM THE INSIDE OUT
                    </Kicker>
                    <div className="structure-heading">
                        <h2>No solid surface.</h2>
                        <p className="body-copy">
                            The Sun is made of hot plasma. Its visible “surface”
                            is the photosphere, with three more atmospheric
                            layers above it.
                        </p>
                    </div>
                    <div className="anatomy">
                        <div
                            className="anatomy-art"
                            role="img"
                            aria-label="Diagram of the Sun’s photosphere, chromosphere, transition region and corona">
                            <div className="anatomy-corona" />
                            <div className="anatomy-transition" />
                            <div className="anatomy-chromo" />
                            <div className="anatomy-photosphere" />
                            <div className="anatomy-core" />
                            <span className="anatomy-orbit" />
                            <span className="anatomy-art-label mono">
                                SOLAR ATMOSPHERE
                                <br />
                                NOT TO SCALE
                            </span>
                        </div>
                        <div className="layer-list">
                            {layers.map(
                                ([color, eng, name, en, description]) => (
                                    <article className="layer-item" key={color}>
                                        <span
                                            className={`layer-marker marker-${color}`}
                                        />
                                        <div>
                                            <span className="mono layer-en">
                                                {eng}
                                            </span>
                                            <h3>{name}</h3>
                                            <p>{description}</p>
                                        </div>
                                    </article>
                                ),
                            )}
                        </div>
                    </div>
                </section>
                <section className="activity-section section-pad" id="activity">
                    <Kicker index="05" meta="SOLAR ACTIVITY · 2 OF 2">
                        SURFACE ACTIVITY
                    </Kicker>
                    <div className="structure-heading">
                        <h2>A restless star.</h2>
                        <p className="body-copy">
                            Magnetic fields shape the Sun’s surface and
                            atmosphere.
                        </p>
                    </div>
                    <div className="feature-grid">
                        {features.map(([eng, kind, name, description]) => (
                            <article className="feature-card" key={eng}>
                                <span className="mono">{eng}</span>
                                <div className={`feature-illustration ${kind}-illustration`}>
                                    <img
                                        className="activity-photo"
                                        src={artwork[kind].src}
                                        alt={artwork[kind].alt}
                                        loading="lazy"
                                    />
                                    <span className="activity-credit">{artwork[kind].credit}</span>
                                </div>
                                <h3>{name}</h3>
                                <p>{description}</p>
                            </article>
                        ))}
                    </div>
                </section>
                <section className="motion-section section-pad" id="motion">
                    <Kicker index="06" meta="IN MOTION">
                        THE SUN IN MOTION
                    </Kicker>
                    <div className="motion-grid">
                        <div>
                            <h2>
                                The Sun is
                                <br />
                                going places.
                            </h2>
                            <p className="body-copy">
                                The Sun carries the Solar System around the
                                Milky Way and rotates on its axis. Its plasma
                                spins at different speeds at different
                                latitudes.
                            </p>
                        </div>
                        <div className="motion-cards">
                            {motions.map(([eng, value, unit, copy]) => (
                                <article className="motion-card" key={eng}>
                                    <span className="mono">{eng}</span>
                                    <strong>
                                        {value} <span>{unit}</span>
                                    </strong>
                                    <p>{copy}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                    <div className="gravity-strip">
                        <span className="gravity-icon">◎</span>
                        <p>
                            The Sun{" "}
                            <strong>
                                has no natural moons or planetary rings
                            </strong>
                            .
                            <br />
                            Its gravity keeps planets, asteroids and comets in
                            orbit.
                        </p>
                        <span className="mono">GRAVITY HOLDS US TOGETHER</span>
                    </div>
                </section>
                <section className="mystery-section section-pad" id="mysteries">
                    <Kicker index="07" meta="QUESTIONS THAT REMAIN">
                        OPEN QUESTIONS
                    </Kicker>
                    <div className="mystery-heading">
                        <h2>
                            The closer we look,
                            <br />
                            the more we ask.
                        </h2>
                        <p>
                            Some questions about the Sun remain unanswered.
                            Exploring them helps us understand the universe we
                            call home.
                        </p>
                    </div>
                    <div className="mystery-grid">
                        <article className="mystery-card">
                            <span className="mono">
                                MYSTERY 001 · CORONAL HEATING
                            </span>
                            <span className="mystery-symbol">?</span>
                            <h3>
                                Why is the corona hotter than the photosphere?
                            </h3>
                            <p>
                                The corona reaches millions of degrees—far
                                hotter than the photosphere at roughly 5,500°C.
                                How the Sun heats its corona remains an open
                                scientific question.
                            </p>
                        </article>
                        <article className="mystery-card">
                            <span className="mono">
                                MAGNETIC CYCLE · ~11 YEARS
                            </span>
                            <span className="mystery-symbol">↻</span>
                            <h3>
                                Why do the magnetic poles reverse every 11
                                years?
                            </h3>
                            <p>
                                The Sun’s north and south magnetic poles swap
                                places about every 11 years. Researchers
                                continue to study what drives this cycle.
                            </p>
                        </article>
                        <article className="mystery-card parker-card">
                            <span className="mono">
                                FIELD NOTE · PARKER SOLAR PROBE
                            </span>
                            <span className="parker-icon">✳</span>
                            <h3>
                                A spacecraft
                                <br />
                                flew through the corona.
                            </h3>
                            <p>
                                NASA’s Parker Solar Probe became the first
                                spacecraft to fly through the solar corona,
                                allowing researchers to study it and the solar
                                wind up close.
                            </p>
                            <a
                                href="https://science.nasa.gov/mission/parker-solar-probe/"
                                target="_blank"
                                rel="noreferrer">
                                Explore Parker Solar Probe <span>↗</span>
                            </a>
                        </article>
                    </div>
                </section>
                <section className="future-section section-pad" id="future">
                    <Kicker index="08" meta="THE FUTURE OF OUR STAR">
                        THE FUTURE OF THE SUN
                    </Kicker>
                    <div className="future-content">
                        <div className="future-glow">
                            <span className="future-sphere" />
                            <span className="future-art-credit">ARTIST’S IMPRESSION</span>
                        </div>
                        <div className="future-copy">
                            <span className="eyebrow mono">
                                IN ABOUT 5 BILLION YEARS
                            </span>
                            <h2>
                                A star’s
                                <br />
                                long farewell.
                            </h2>
                            <p>
                                In about 5 billion years, the Sun will run low
                                on core hydrogen and expand into a red giant. It
                                will later shed its outer layers, leaving behind
                                a slowly cooling white dwarf.
                            </p>
                            <div className="future-flow">
                                <span>
                                    MAIN SEQUENCE{" "}
                                    <span className="mono">NOW</span>
                                </span>
                                <i>→</i>
                                <span className="future-red">
                                    RED GIANT{" "}
                                    <span className="mono">
                                        ~ 5 BILLION YEARS
                                    </span>
                                </span>
                                <i>→</i>
                                <span>
                                    WHITE DWARF{" "}
                                    <span className="mono">THE AFTERGLOW</span>
                                </span>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="references section-pad" id="references">
                    <Kicker index="09" meta="NASA · SCIENCE & MISSIONS">
                        FURTHER READING
                    </Kicker>
                    <div className="references-heading">
                        <h2>Keep exploring.</h2>
                        <span className="mono">NASA · OFFICIAL SOURCES</span>
                    </div>
                    <div className="reference-list">
                        {sources.map(([number, title, subtitle, href]) => (
                            <a
                                href={href}
                                key={number}
                                target="_blank"
                                rel="noreferrer">
                                <span className="reference-number mono">
                                    {number}
                                </span>
                                <span>
                                    <strong>{title}</strong>
                                    <span>{subtitle}</span>
                                </span>
                                <span className="reference-arrow">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-arrow-up-right preview-icon">
                                        <path d="M7 7h10v10" />
                                        <path d="M7 17 17 7" />
                                    </svg>
                                </span>
                            </a>
                        ))}
                    </div>
                </section>
                <section className="closing" id="closing">
                    <span className="closing-sun">✳</span>
                    <span className="eyebrow mono">OUR STAR. OUR STORY.</span>
                    <p>
                        We are all
                        <br />
                        made of ancient starlight.
                    </p>
                    <a href="#home">BACK TO THE BEGINNING ↑</a>
                </section>
            </main>
            <footer className="footer">
                <a className="brand" href="#home">
                    <span className="brand-mark">✳</span>
                    <span>
                        SOLAR <span className="muted">/</span> SYSTEM
                    </span>
                </a>
                <span>For the curious.</span>
                <span className="mono">
                    AN EXPLORATION OF OUR NEAREST STAR · 01
                </span>
            </footer>
        </>
    );
}

export default App;
