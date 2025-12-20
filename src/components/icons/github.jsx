import PropTypes from "prop-types";
import React from "react";

const Github = ({ color = "#000000" }) => {
	return (
		<svg
			role="img"
			aria-label="Github"
			fill={color}
			viewBox="0 0 24 24"
			width="24"
			height="24"
		>
			<circle cx="12" cy="12" r="10" />
		</svg>
	);
};

Github.propTypes = {
	color: PropTypes.string,
};

export default Github;
