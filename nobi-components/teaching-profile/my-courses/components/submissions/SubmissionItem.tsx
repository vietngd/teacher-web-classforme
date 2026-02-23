import { Collapse, Icon } from "@mui/material";
import IcCaretDown from "@mfc/assests/icons/CaretDownBlack.svg";
import { format } from "date-fns";
import { DateTimeFormat, SUBMISSION_STATUS } from "@mfc/helpers/constants/constants";
import { StatusSubmission } from "@mfc/nobi-components/teaching-profile/my-courses/components/submissions/StatusSubmission";
import Image from "next/image";

interface Props {
  reviewAt: string;
  submitAt: string;
  updatedAt: string;
  status: string;
  descriptionReviewAt: string;
  descriptionSubmitAt: string;
  descriptionUpdateAt: string;
  children?: React.ReactNode;
  isOpen: boolean;
  setIsOpen: Function;
  index?: number;
}

export const SubmissionItem = (props: Props) => {
  const { reviewAt, submitAt, updatedAt, status, descriptionReviewAt, descriptionSubmitAt, descriptionUpdateAt, children, isOpen, setIsOpen, index } = props;
  return (
    <div>
      <div className="flex justify-between">
        <div className={"flex flex-row gap-2 md:gap-4"}>
          <p className="text-14-20 md:text-16-24 font-inter-500 text-primary w-[86px] md:w-[120px]">
            {reviewAt ? format(new Date(reviewAt), DateTimeFormat.DAY_MONTH_YEAR) : format(new Date(submitAt), DateTimeFormat.DAY_MONTH_YEAR)}
          </p>
          <div className={"flex flex-col items-start gap-2"}>
            <StatusSubmission status={status} />
            {
              reviewAt && status != SUBMISSION_STATUS.CANCELED ?
                <div className={"flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4"}>
                  <p className="text-12-16 font-inter-400 text-gray-5c5c5c w-[104px]">
                    {format(new Date(reviewAt), DateTimeFormat.HOUR_MIN_DAY_MONTH_YEAR)}
                  </p>
                  <p className="text-14-20 lg:text-16-24 font-inter-500 flex-1">
                    {descriptionReviewAt}
                  </p>
                </div>
                : null
            }
            {
              updatedAt && status == SUBMISSION_STATUS.CANCELED ?
                <div className={"flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4"}>
                  <p className="text-12-16 font-inter-400 text-gray-5c5c5c w-[104px]">
                    {format(new Date(updatedAt), DateTimeFormat.HOUR_MIN_DAY_MONTH_YEAR)}
                  </p>
                  <p className="text-14-20 lg:text-16-24 font-inter-500 flex-1">
                    {descriptionUpdateAt}
                  </p>
                </div>
                : null
            }
            {
              submitAt ?
                <div className={"flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4"}>
                  <p className="text-12-16 font-inter-400 text-gray-5c5c5c w-[104px]">
                    {format(new Date(submitAt), DateTimeFormat.HOUR_MIN_DAY_MONTH_YEAR)}
                  </p>
                  <p className="text-14-20 lg:text-16-24 font-inter-500 flex-1">
                    {descriptionSubmitAt}
                  </p>
                </div>
                : null
            }
          </div>
        </div>
        <Image
          src={IcCaretDown.src}
          width={24} height={24} alt=""
          className="cursor-pointer"
          onClick={() => {
            if (isOpen) {
              setIsOpen(-1);
              return;
            }
            setIsOpen(index);
          }}
          style={{
            transform: `${isOpen ? "rotate(180deg)" : "rotate(0deg)"}`,
            transition: "transform .2s ease-out",
          }}
        />

      </div>
      <Collapse
        in={isOpen}
        sx={{
          textAlign: "left",
        }}
        timeout={750}
      >
        {children}
      </Collapse>
    </div>
  );
};