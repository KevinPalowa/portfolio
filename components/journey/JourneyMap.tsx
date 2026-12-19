import { useEffect, useRef } from "react";
import {
  journeyPath,
  journeyStops,
  stationColors,
  stationPoints,
  stationTextColors,
} from "../../data/journey-content";
import styles from "./RequestJourney.module.css";

interface JourneyMapProps {
  activeIndex: number | null;
}

const SURFACE = "#FBF8EF";
const INK = "#1B1A17";

export default function JourneyMap({ activeIndex }: JourneyMapProps) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const packetRef = useRef<SVGCircleElement | null>(null);
  const lengthsRef = useRef<number[] | null>(null);
  const prevRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    const packet = packetRef.current;
    if (!path || !packet) return;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (activeIndex === null) {
      packet.setAttribute("opacity", "0");
      prevRef.current = null;
      return;
    }

    if (!lengthsRef.current) {
      const total = path.getTotalLength();
      lengthsRef.current = stationPoints.map((point) => {
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i <= 600; i += 1) {
          const len = (total * i) / 600;
          const pt = path.getPointAtLength(len);
          const dx = pt.x - point.x;
          const dy = pt.y - point.y;
          const dist = dx * dx + dy * dy;
          if (dist < bestDist) {
            bestDist = dist;
            best = len;
          }
        }
        return best;
      });
    }

    const lengths = lengthsRef.current;
    const from = prevRef.current === null ? 0 : lengths[prevRef.current];
    const to = lengths[activeIndex];
    prevRef.current = activeIndex;

    const place = (len: number) => {
      const pt = path.getPointAtLength(len);
      packet.setAttribute("cx", String(pt.x));
      packet.setAttribute("cy", String(pt.y));
    };

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    packet.setAttribute("opacity", "1");

    if (reduce || from === to) {
      place(to);
      return;
    }

    const start = performance.now();
    const duration = 780;

    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      place(from + (to - from) * eased);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(frame);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [activeIndex]);

  return (
    <svg
      className={styles.mapSvg}
      viewBox="0 0 1000 620"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-labelledby="jr-map-title jr-map-desc"
    >
      <title id="jr-map-title">Request route map</title>
      <desc id="jr-map-desc">
        A packet travels from the browser through DNS, edge, cluster, and
        database stops, then reaches the homelab.
      </desc>
      <defs>
        <pattern
          id="jr-grid"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M40 0 H0 V40"
            fill="none"
            stroke="#1B1A17"
            strokeOpacity="0.07"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="1000" height="620" fill="url(#jr-grid)" />

      <path
        d="M40 90 C 170 40, 320 70, 420 130 C 520 190, 560 300, 480 380 C 400 460, 250 490, 160 440 C 70 390, 20 250, 40 90 Z"
        fill="#E7E0CC"
        opacity="0.55"
      />
      <path
        d="M600 60 C 760 30, 940 100, 960 240 C 980 380, 900 520, 760 560 C 640 595, 560 490, 560 360 C 560 240, 520 100, 600 60 Z"
        fill="#EAE3CF"
        opacity="0.5"
      />

      <text x="60" y="70" className={styles.regionLabel}>
        PUBLIC INTERNET
      </text>
      <text x="620" y="104" className={styles.regionLabel}>
        CLOUD PLATFORM REGION
      </text>
      <text x="762" y="588" className={styles.regionLabel}>
        HOMELAB
      </text>

      <path
        d={journeyPath}
        fill="none"
        stroke="#1B1A17"
        strokeOpacity="0.13"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        ref={pathRef}
        id="journey-path"
        d={journeyPath}
        fill="none"
        stroke="#F0642D"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {stationPoints.map((point, index) => {
        const active = activeIndex === index;
        const done = activeIndex !== null && index < activeIndex;
        const fill = active ? stationTextColors[index] : done ? INK : SURFACE;
        const numberFill = active || done ? SURFACE : stationTextColors[index];
        const labelY = point.y > 300 ? point.y - 27 : point.y + 34;

        return (
          <g key={journeyStops[index].id}>
            {active ? (
              <circle
                cx={point.x}
                cy={point.y}
                r="24"
                fill="none"
                stroke={stationColors[index]}
                strokeWidth="2.5"
                opacity="0.55"
              />
            ) : null}
            <circle
              cx={point.x}
              cy={point.y}
              r="17"
              fill={fill}
              stroke={stationColors[index]}
              strokeWidth="4"
            />
            <text
              x={point.x}
              y={point.y + 1}
              className={styles.stationNum}
              style={{ fill: numberFill }}
            >
              {index + 1}
            </text>
            <text x={point.x} y={labelY} className={styles.stationLabel}>
              {journeyStops[index].mapLabel}
            </text>
          </g>
        );
      })}

      <circle
        ref={packetRef}
        className={styles.packet}
        r="9"
        cx={stationPoints[0].x}
        cy={stationPoints[0].y}
        fill="#2B4CF2"
        stroke={SURFACE}
        strokeWidth="3"
        opacity="0"
      />
    </svg>
  );
}
