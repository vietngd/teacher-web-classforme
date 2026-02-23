import { Checkbox, FormControlLabel } from "@mui/material";

import React from "react";

type Props = {
  label?: React.ReactNode | React.ReactElement;
  checkbox: boolean;
  onClickCheckBox: any;
  disable?: boolean;
  alignItems?: any;
  borderColor?: string;
};

const CustomCheckbox = (props: Props) => {
  const {
    label,
    checkbox,
    onClickCheckBox,
    disable = false,
    alignItems = "start",
    borderColor = "#252EAE",
  } = props;
  return (
    <FormControlLabel
      sx={{
        m: 0,
        alignItems: alignItems,
        '&.MuiFormControlLabel-root .MuiFormControlLabel-label.Mui-disabled': {
          color: '#000'
        }
      }}
      control={
        <Checkbox
          value={checkbox}
          disabled={disable}
          checked={checkbox}
          onClick={onClickCheckBox}
          sx={{
            p: 0,
            mr: 1,
            color: borderColor,
            "&.Mui-disabled": { color: "#888888" },
            "& .MuiSvgIcon-root": { fontSize: 28 },
          }}
        />
      }
      label={label}
    />
  );
};

export default CustomCheckbox;
