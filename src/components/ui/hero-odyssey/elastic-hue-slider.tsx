"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ElasticHueSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
}

const ElasticHueSlider: React.FC<ElasticHueSliderProps> = ({
  value,
  onChange,
  min = 0,
  max = 360,
  step = 1,
  label = "Adjust Hue",
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const progress = (value - min) / (max - min);
  const thumbPosition = progress * 100;

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  return (
    <div
      className="relative flex w-full max-w-xs flex-col items-center"
      ref={sliderRef}
    >
      {label && (
        <label
          htmlFor="hue-slider-native"
          className="mb-1 text-sm text-gray-300"
        >
          {label}
        </label>
      )}
      <div className="relative flex h-5 w-full items-center">
        <input
          id="hue-slider-native"
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchEnd={handleMouseUp}
          className="absolute inset-0 z-20 h-full w-full cursor-pointer appearance-none bg-transparent"
          style={{ WebkitAppearance: "none" }}
        />

        {/* Custom Track */}
        <div className="absolute left-0 z-0 h-1 w-full rounded-full bg-gray-700" />

        {/* Custom Fill */}
        <div
          className="absolute left-0 z-10 h-1 rounded-full bg-blue-500"
          style={{ width: `${thumbPosition}%` }}
        />

        {/* Custom Thumb */}
        <motion.div
          className="absolute top-1/2 z-30 -translate-y-1/2"
          style={{ left: `${thumbPosition}%` }}
          animate={{ scale: isDragging ? 1.2 : 1 }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: isDragging ? 20 : 30,
          }}
        >
          <div className="h-4 w-4 rounded-full bg-white shadow-lg shadow-blue-500/50" />
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={value}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 5 }}
          transition={{ duration: 0.2 }}
          className="mt-2 text-xs text-gray-500"
        >
          {value}°
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ElasticHueSlider;
