import React from "react";
import { CircularProgress } from "@mui/material";

const Loading = () => {
  return (
    <div className="w-full h-full flex items-center justify-center text-primary">
      <CircularProgress color="inherit" />
    </div>
  );
};

export default Loading;
