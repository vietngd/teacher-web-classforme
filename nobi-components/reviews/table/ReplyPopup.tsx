import IcStar from "@mfc/assests/icons/chat/ic_star.svg";
import { isValidTimeFormat } from "@mfc/helpers/utils/calendar";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";
import { setToast } from "@mfc/redux/slices/common";
import { Avatar, Rating } from "@mui/material";
import clsx from "clsx";
import dayjs from "dayjs";
import Image from "next/image";
import * as React from "react";
import { useDispatch } from "react-redux";
import { ButtonCommon } from "../../common/button/Button";
import { replyCommentRates } from "@mfc/helpers/api/myTeacherCourses";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { useTranslations } from "next-intl";

export interface ISetMaterialPublishTimePopupProps {
  setOpen: any;
  data: any;
  refetch: any;
}

export function ReplyPopup(props: ISetMaterialPublishTimePopupProps) {
  const t = useTranslations()
  const dispatch = useDispatch();
  const { setOpen, data, refetch } = props;
  const { open, item } = data;
  const [comment, setComment] = React.useState<string>("");

  const handleSubmit = async () => {
    try {
      await replyCommentRates(item?.id, { reply: comment });
      dispatch(
        setToast({
          message: t('IDS_SUCCESS_ANS'),
          type: "success",
          show: true,
        })
      );
      refetch();
      setOpen({});
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || t('IDS_ERROR_OCCURRED'),
          type: "error",
          show: true,
        })
      );
    }
  };

  return (
    <DialogCommon
      showCloseIcon
      handleClose={() => {
        setOpen({});
      }}
      gap="gap-4"
      noBg
      open={open}
      titleCustom={
        <p className="text-primary text-center font-inter-700 md:text-24-32">
          {t('IDS_SUBMIT_REF_REVIEW')}
        </p>
      }
      footer={
        <div className="flex flex-row gap-3 justify-center items-center">
          <div className="">
            <ButtonCommon
              bgOnHover="#049342"
              onClick={() => setOpen({})}
              size="l"
              buttonType="primary"
              title={t('IDS_CANCEL')}
              disabled={false}
            />
          </div>
          <div className="">
            <ButtonCommon
              bgOnHover="#FD7D9E"
              onClick={handleSubmit}
              size="l"
              buttonType={!comment?.trim() ? "gray" : "secondary"}
              title={t('IDS_SUBMIT_REVIEW')}
              disabled={!comment?.trim()}
            />
          </div>
        </div>
      }
    >
      <div className="flex flex-col  gap-3 sm:gap-4 w-full">
        <div className=" flex flex-col gap-2 sm:gap-4">
          <div className="flex flex-col items-start gap-1 sm:gap-2">
            <div className={`flex items-start gap-2 sm:gap-3`}>
              {item?.commenterAvatar ? (
                <Avatar
                  src={item?.commenterAvatar}
                  sx={{ width: 44, height: 44 }}
                  className=" sm:w-[44px] sm:h-[44px]"
                />
              ) : (
                <Avatar
                  sx={{ width: 44, height: 44, bgcolor: "#4D67FF" }}
                  className="uppercase  sm:w-[44px] sm:h-[44px] !text-white"
                >
                  {item?.commenterName?.substring(0, 1)}
                </Avatar>
              )}
              <div>
                <p className="text-14-18 md:text-20-28 font-inter-500">
                  {item?.commenterName}
                </p>
                <i className="text-14-18 md:text-16-22 font-inter-400 text-[#888888]">
                  (
                  {item?.type == "LESSON"
                    ? item?.objectName
                    : t('IDS_TEACHER_REVIEWS')}
                  )
                </i>
              </div>
            </div>
            <div className="flex gap-[6px]">
              <div className="flex ml-6px gap-1 items-center">
                <Rating
                  readOnly
                  sx={{
                    color: "#FB9F21",
                    fontSize: 16,
                  }}
                  name="customized-10"
                  icon={
                    <StarRoundedIcon
                      className="text-16-20 sm:text-20-24"
                      color="inherit"
                      fontSize="small"
                    />
                  }
                  emptyIcon={
                    <StarRoundedIcon
                      className="text-16-20 sm:text-20-24"
                      color="inherit"
                      fontSize="small"
                    />
                  }
                  defaultValue={0}
                  precision={0.1}
                  value={item?.rating}
                  max={5}
                />
              </div>
              <span className="text-14-20 font-inter-400">
                {dayjs(item?.commentedAt).format("DD/MM/YYYY")}
              </span>
            </div>
          </div>
          <div
            className="text-14-18 md:text-16-24 font-inter-400 text-justify"
            dangerouslySetInnerHTML={{ __html: item?.comment }}
          />
        </div>
        <div className="w-full flex flex-col">
          <p className="text-12-16 sm:text-16-24 font-inter-700 text-[#000] tracking-[0.032px] mb-1 sm:mb-2">
            {t('IDS_FEEDBACK')}
          </p>
          <textarea
            maxLength={2000}
            rows={4}
            placeholder={t('IDS_ENTER_FEEDBACK')}
            className={clsx(
              "p-3 sm:py-4 bg-white text-14-20 sm:text-16-24 font-inter-400 w-full",
              "outline-none rounded-lg border-[1px] resize-none border-[#D1D1D1] placeholder:text-[#B0B0B0]"
            )}
            value={comment}
            onChange={(event: any) => setComment(event.target.value)}
          />
        </div>
      </div>
    </DialogCommon>
  );
}
