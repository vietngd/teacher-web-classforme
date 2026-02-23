import { Collapse, Icon } from "@mui/material";
import { useState } from "react";
import IcCaretDown from "@mfc/assests/icons/CaretDownBlack.svg";

interface Props {
  name: string;
}

const CustomItemComponent = (props: Props) => {
  const { name } = props;
  return (
    <span className="border border-gray-1D bg-disabled text-gray-5c5c5c rounded text-14-20 font-inter-400 py-0.5 px-2">
      {name}
    </span>
  );
};

export default CustomItemComponent;