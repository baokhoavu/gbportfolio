import PropTypes from "prop-types";
import React from "react";

const Xing = ({ color }) => {
	return (
		<svg
			role="img"
			aria-label="Xing"
			fill={color}
			viewBox="0 0 24 24"
			width="24"
			height="24"
		>
			<path d="M18.901 1.153h3.68l-7.83 8.545 7.83 8.545h-3.68l-7.83-8.545 7.83-8.545zM1 1.153h3.68l7.83 8.545-7.83 8.545H1l7.83-8.545L1 1.153z" />
		</svg>
	);
};

Xing.propTypes = {
	color: PropTypes.string,
};

Xing.defaultProps = {
	color: "#000000",
};

export default Xing;
