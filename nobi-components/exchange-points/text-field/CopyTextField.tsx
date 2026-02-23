import { InputAdornment, TextField } from "@mui/material";
import CopyIcon from "@mfc/assests/icons/ic_copy_code.svg";
interface Props {
  value?: string;
  onCopy: Function;
}

const CopyTextField = ({ value, onCopy }: Props) => {
  return (
    <TextField
      value={value}
      margin="normal"
      size="small"
      disabled={false}
      fullWidth
      sx={{
        mt: 0,
        mb: 0,
        "&:hover fieldset": {
          border: "1px solid #C2D7FF !important",
        },
        ".Mui-disabled:hover fieldset": {
          border: "1px solid !important",
        },
      }}
      className={"bg-blue-100 border-blue-200 text-14-20 font-inter-700 flex-1"}
      InputProps={{
        endAdornment: <InputAdornment position="end">
          <img className="cursor-pointer md:hidden" src={CopyIcon?.src} alt="" width={"32px"} height={"32px"} onClick={() => onCopy()} />
        </InputAdornment>,
      }}
    />

  );
};

export default CopyTextField;
