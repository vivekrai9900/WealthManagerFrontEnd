import React from "react";
import PropTypes from "prop-types";

export const Skeleton = ({ className }) => {
  return (
    <div
      className={`bg-gray-200 dark:bg-gray-700 animate-pulse rounded ${className}`}
    ></div>
  );
};

Skeleton.propTypes = {
  className: PropTypes.string,
};

export default Skeleton;