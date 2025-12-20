import PropTypes from "prop-types";
import React from "react";

const External = ({ color = "#000000" }) => {
	return (
		<svg
			role="img"
			aria-label="External"
			fill={color}
			viewBox="0 0 24 24"
			width="24"
			height="24"
		>
			<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H5a5 5 0 0 0-5 5v11a5 5 0 0 0 5 5h11a5 5 0 0 0 5-5v-6a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2z" />
			<path d="M14 3l5 5-5 5V7h-5V5h5z" />
		</svg>
	);
};

External.propTypes = {
	color: PropTypes.string,
};

export default External;
