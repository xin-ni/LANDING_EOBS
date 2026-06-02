import { useEffect, useRef, useState } from "react";

function CountUp({
  end,
  prefix = "",
  suffix = "",
  duration = 1800,
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started.current) return;

      started.current = true;
      let startTime: number | null = null;

      const animate = (time: number) => {
        if (!startTime) startTime = time;
        const progress = Math.min((time - startTime) / duration, 1);
        setCount(Math.floor(progress * end));

        if (progress < 1) requestAnimationFrame(animate);
        else setCount(end);
      };

      requestAnimationFrame(animate);
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString("es-PE")}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <section className="stats-bar">
      <div className="stats-bar__inner">
        <div>
          <strong className="stats-bar__number">
            <CountUp end={15000} prefix="+" />
          </strong>
          <span className="stats-bar__label">Alumnos graduados</span>
        </div>

        <div>
          <strong className="stats-bar__number">
            <CountUp end={12} suffix=" Años" />
          </strong>
          <span className="stats-bar__label">Formando líderes</span>
        </div>

        <div>
          <strong className="stats-bar__number">24/7</strong>
          <span className="stats-bar__label">Acompañamiento</span>
        </div>

        <div>
          <strong className="stats-bar__number">
            <CountUp end={100} suffix="%" />
          </strong>
          <span className="stats-bar__label">Aplicabilidad real</span>
        </div>
      </div>
    </section>
  );
}