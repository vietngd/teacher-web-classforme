import { isEmpty } from "@mfc/helpers/utils/common";
import { TextFieldProps } from "@mui/material";
import React from "react";

type Props = TextFieldProps & {
  label: string;
  attribute: string;
  data: any;
  isRequired?: boolean;
  dataAttribute?: any;
  fixedWidth?: boolean;
  textEdit?: string;
  onClickText?: () => void;
  noDataText?: string;
};

const TextCommon = ({
  attribute,
  data,
  isRequired,
  label,
  dataAttribute,
  fixedWidth = true,
  textEdit,
  onClickText,
  noDataText,
  ...props
}: Props) => {
  const [value, setValue] = React.useState<string>("");

  React.useEffect(() => {
    setValue(dataAttribute || "");
  }, [dataAttribute]);

  return (
    <div className="flex flex-col md:flex-row gap-1 md:gap-5">
      <div
        className={`${fixedWidth ? "w-[180px]" : ""
          } label flex items-center md:text-16-24 text-14-20 font-inter-500 whitespace-nowrap`}
      >
        {label}
        {isRequired && <span className="ml-1 text-red">*</span>}
      </div>

      <div className={"flex flex-col flex-1"}>
        <div className={"flex flex-col flex-1"}>
          <div className="flex justify-between">
            <p className="overflow-hidden text-ellipsis md:text-16-24 text-14-20 flex-1">{isEmpty(value) ? noDataText : value}</p>
            {/* <button
              onClick={onClickText}
              className="text-primary text-14-20 underline cursor-pointer "
            >
              {!value || attribute !== "referenceCode" ? textEdit : ""}
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextCommon;
