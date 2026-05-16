import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function FloatingPetals() {
  const [petals, setPetals] = useState<{ id: number; top: string; left: string; rotate: number; size: number; delay: number }[]>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      rotate: Math.random() * 360,
      size: 20 + Math.random() * 60,
      delay: Math.random() * 5,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="petal absolute"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size * 0.6,
          }}
          initial={{ opacity: 0, scale: 0, rotate: p.rotate }}
          animate={{
            opacity: [0, 0.4, 0],
            y: [0, 100, 200],
            x: [0, Math.random() * 100 - 50, 0],
            rotate: p.rotate + 360,
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
}
