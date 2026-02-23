import { FormControlLabel, Radio } from "@mui/material";

import React from "react";

type Props = {
  label?: React.ReactNode | React.ReactElement;
  checked: boolean;
  onClickRadio: any;
  color?: string;
};

const CustomRadio = (props: Props) => {
  const { label, checked, onClickRadio, color = "#252EAE" } = props;
  return (
    <FormControlLabel
      sx={{
        m: 0,
        alignItems: "start",
      }}
      control={<Radio
        checked={checked}
        onClick={onClickRadio}
        sx={{
          color: color,
          p: 0, mr: 1,
          "&.Mui-checked": { color: color },
        }} />
      }
      label={label}
    />
  );
};

export default CustomRadio;
