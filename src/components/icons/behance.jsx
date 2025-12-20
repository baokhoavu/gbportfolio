import PropTypes from "prop-types";
import React from "react";

const Behance = ({ color }) => {
	return (
		<svg
			role="img"
			aria-label="Behance"
			fill={color}
			viewBox="0 0 24 24"
			width="24"
			height="24"
		>
			<rect x="2" y="2" width="20" height="20" rx="2" />
		</svg>
	);
};

Behance.propTypes = {
	color: PropTypes.string,
};

Behance.defaultProps = {
	color: "#000000",
};

export default Behance;
