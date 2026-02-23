import { isEmpty } from "@mfc/helpers/utils/common";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { Avatar, Rating } from "@mui/material";
import moment from "moment";
import { useTranslations } from "next-intl";

export const CommentItem = ({ comment }: any) => {
  const t = useTranslations()
  const colors = ["#4D67FF", "#FD7D9E", "#059341", "#F43434", "#07BAC6"];
  const bgcolor = colors[0];
  return (
    <div className=" flex flex-col gap-2 sm:gap-3">
      <div className="flex flex-col items-start gap-1 sm:gap-3">
        <div className={`flex items-start gap-2 sm:gap-3`}>
          {comment?.commenterAvatar ? (
            <Avatar
              src={comment?.commenterAvatar}
              sx={{ width: 44, height: 44 }}
              className=" sm:w-[44px] sm:h-[44px]"
            />
          ) : (
            <Avatar
              sx={{ width: 44, height: 44, bgcolor: bgcolor }}
              className="uppercase  sm:w-[44px] sm:h-[44px] !text-white"
            >
              {comment?.commenterName?.substring(0, 1)}
            </Avatar>
          )}
          <div>
            <p className="text-14-18 md:text-16-22 font-inter-500">
              {comment?.commenterName}
            </p>
            <i className="text-14-18 md:text-16-22 font-inter-400 text-[#888888]">
              ({comment?.objectOrientedName || t('IDS_FEEDBACK_TEACHER')})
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
              icon={<StarRoundedIcon color="inherit" fontSize="small" />}
              emptyIcon={<StarRoundedIcon color="inherit" fontSize="small" />}
              value={Number(comment?.rating)}
              max={5}
            />
          </div>
          <span className="text-14-20 font-inter-400">
            {moment(comment.commentedAt).format("DD/MM/YYYY")}
          </span>
        </div>
      </div>
      <div
        className="text-14-18 md:text-16-24 font-inter-400 text-justify"
        dangerouslySetInnerHTML={{ __html: comment?.comment }}
      ></div>
      {!isEmpty(comment?.reply) && (
        <div className="text-14-18 md:mt-1 md:text-16-24 py-2 px-6 sm:px-8 sm:rounded-lg mt-1 bg-[#DDE9FF] font-inter-400">
          <div className="text-16-24 lg:text-20-24 font-inter-500">
            {t('IDS_TEACHER_FEEDBACK_RESULT')}
          </div>
          <div
            className="text-14-18 md:text-16-24 font-inter-400 text-justify"
            dangerouslySetInnerHTML={{ __html: comment?.reply }}
          ></div>
        </div>
      )}
    </div>
  );
};
