import { useEffect, useRef, useState } from "react";
import NumberFlow from "@number-flow/react";

const FancyStat = ({ value, prefix = "", suffix = "", className }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDisplayValue(value);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className={className}>
      <NumberFlow
        value={displayValue}
        prefix={prefix}
        suffix={suffix}
        transformTiming={{
          duration: 900,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        spinTiming={{ duration: 900, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }}
      />
    </span>
  );
};

export default FancyStat;
