import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";

export const Skeleton = ({ className, circle = false, animation = "shimmer" }) => {
  // Animation variants
  const animations = {
    shimmer: {
      background: [
        "linear-gradient(90deg, #f3f4f6 0%, #e5e7eb 50%, #f3f4f6 100%)",
        "linear-gradient(90deg, #f3f4f6 0%, #e5e7eb 80%, #f3f4f6 100%)",
        "linear-gradient(90deg, #f3f4f6 0%, #e5e7eb 50%, #f3f4f6 100%)",
      ],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    pulse: {
      opacity: [0.6, 1, 0.6],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div
      className={`${circle ? "rounded-full" : "rounded-lg"} ${
        animation === "shimmer" 
          ? "bg-gray-200 dark:bg-gray-700" 
          : "bg-gray-100 dark:bg-gray-700/70"
      } overflow-hidden relative ${className}`}
      variants={animations[animation]}
      animate={animation}
    >
      {animation === "shimmer" && (
        <motion.div
          className="absolute inset-0"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)"
          }}
        />
      )}
    </motion.div>
  );
};

Skeleton.propTypes = {
  className: PropTypes.string,
  circle: PropTypes.bool,
  animation: PropTypes.oneOf(["shimmer", "pulse"]),
};

Skeleton.defaultProps = {
  circle: false,
  animation: "shimmer"
};

export default Skeleton;