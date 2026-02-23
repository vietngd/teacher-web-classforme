import { InputAdornment, TextField } from "@mui/material";
import CheckIcon from "@mfc/assests/icons/ic_check_gray.svg";
import CheckedIcon from "@mfc/assests/icons/ic_checked_green.svg";
import { formatPrice } from "@mfc/helpers/utils/common";
import { useTranslations } from "next-intl";

interface Props {
  value: number;
  point: number;
  isSelected: boolean;
  onSelect: Function;
}

const ExchangePointTextField = ({ value, point, isSelected, onSelect }: Props) => {
  const t = useTranslations();
  return (
    <TextField
      onClick={() => onSelect()}
      value={formatPrice(value)}
      margin="normal"
      size="small"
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
        '& .MuiInputBase-input': {
          color: "#252EAE",
        },
        '& .MuiInputBase-root': {
          cursor: 'pointer',
        },
        input: { cursor: 'pointer' },
      }}
      className={"border-blue-200 text-14-20 md:text-16-24 font-inter-500 flex-1"}
      InputProps={{
        readOnly: true,
        endAdornment: <InputAdornment position="end">
          <p className="text-12-16 md:text-14-20 text-gray-5c5c5c font-inter-400 px-1 ">{point}&nbsp;{t("IDS_POINTS")?.toLowerCase()} </p>
          {
            isSelected
              ? <img src={CheckedIcon?.src} className="" alt="" width={"32px"} height={"32px"} />
              : <img src={CheckIcon?.src} className="" alt="" width={"32px"} height={"32px"} />
          }
        </InputAdornment>,
      }}
    />
  );
};

export default ExchangePointTextField;
