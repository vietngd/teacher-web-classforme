import { InputAdornment, TextField } from "@mui/material";
import CheckIcon from "@mfc/assests/icons/ic_check_gray.svg";
import CheckedIcon from "@mfc/assests/icons/ic_checked_green.svg";
import { formatNumber, formatPrice } from "@mfc/helpers/utils/common";
import { ExchangeItem } from "@mfc/helpers/interfaces/exchangePoint";
import clsx from "clsx";
import { useTranslations } from "next-intl";

interface Props {
  data: ExchangeItem;
  selectedItem: ExchangeItem | null;
  onSelectedItem: Function;
}

export const ExchangePointItem = ({ data, selectedItem, onSelectedItem }: Props) => {
  const t = useTranslations()
  return (
    <div
      onClick={() => onSelectedItem(data)}
      className={clsx(
        data?.id == selectedItem?.id ? "bg-[#ECF3FF] border-[2px] border-[#7593FF]" : 'border-[1px] border-[#C2D7FF]',
        "p-4 flex flex-col rounded-lg items-center"
      )}
    >
      <span className={"text-14-20 md:text-16-24 font-inter-700 text-primary text-center"}>{`+${formatPrice(data.changeToAmount, " VND")} ${t('IDS_TO_WALLET')}`}</span>
      <span className={"text-12-16 md:text-16-24 font-inter-400 text-sec-7"}>{`${formatNumber(data.changeFromAmount)} ${t('IDS_POINTS')?.toLowerCase()}`}</span>
    </div>
  );
};
