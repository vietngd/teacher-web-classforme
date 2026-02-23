import { Link } from "@mui/material";

import React from "react";

const CustomLink = ({ label = "", color = "#004EDA", ...props }) => {
  return (
    <a {...props}>
      {label}
    </a>
  );
};

export default CustomLink;
