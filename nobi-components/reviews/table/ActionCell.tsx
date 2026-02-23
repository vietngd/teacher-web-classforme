import { MY_TEACHER_COURSES_STATUS } from "@mfc/helpers/constants/constants";
import { MyCoursesItem } from "@mfc/helpers/interfaces/myTeacherCourses";
import { Popover } from "@mui/material";
import { useTranslations } from "next-intl";
import { useState } from "react";

type Props = {
  item: MyCoursesItem | null;
  onDelete: Function;
  onSubmitApproval: (id: number) => void;
  onViewSubmissionsHistory: Function;
  onCopy: (id: number) => void;
  onEdit: (id: number) => void;
  onViewDetail: (id: number) => void;
};

const ActionCell = (
  {
    item,
    onDelete,
    onSubmitApproval,
    onViewSubmissionsHistory,
    onCopy,
    onEdit,
    onViewDetail,
  }: Props) => {
  const t = useTranslations()
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const statusContainer = () => {
    return (
      <div className="flex flex-col">
        <div
          onClick={() => {
            if (item?.id) onViewDetail(item?.id);
          }}
          className="min-w-[120px] p-1 text-14-20 font-inter-400 text-left hover:bg-blue-100 cursor-pointer"
        >
          {t('IDS_VIEW_DETAILS')}
        </div>
        {item?.status == MY_TEACHER_COURSES_STATUS.DRAFT ||
          item?.status == MY_TEACHER_COURSES_STATUS.WAITING_APPROVAL ||
          item?.status == MY_TEACHER_COURSES_STATUS.REJECTED ? (
          <div
            onClick={() => onEdit(item?.id)}
            className="min-w-[110px] p-1 text-14-20 font-inter-400 text-left hover:bg-blue-100 cursor-pointer"
          >
            {t('IDS_EDIT')}
          </div>
        ) : null}
        {item?.status == MY_TEACHER_COURSES_STATUS.DRAFT ? (
          <div
            onClick={() => {
              if (item?.id) onSubmitApproval(item?.id);
            }}
            className="min-w-[195px] p-1 text-14-20 font-inter-400 text-left hover:bg-blue-100 cursor-pointer"
          >
            {t('IDS_SENT_REQUEST_APPROVAL')}
          </div>
        ) : null}
        {
          item?.hasSubmission ?
            <div
              onClick={() => {
                if (item?.id) onViewSubmissionsHistory(item?.id);
              }}
              className="min-w-[190px] p-1 text-14-20 font-inter-400 text-left hover:bg-blue-100 cursor-pointer"
            >
              {t('IDS_VIEW_APPROVAL_HISTORY')}
            </div>
            : null
        }
        {item?.status == MY_TEACHER_COURSES_STATUS.PUBLISHED ? (
          <div
            onClick={() => onCopy(item?.id)}
            className="min-w-[195px] p-1 text-14-20 font-inter-400 text-left hover:bg-blue-100 cursor-pointer"
          >
            {t('IDS_CREATE_SIMILAR_COURSE')}
          </div>
        ) : null}
        {item?.status == MY_TEACHER_COURSES_STATUS.DRAFT || item?.status == MY_TEACHER_COURSES_STATUS.REJECTED || item?.status == MY_TEACHER_COURSES_STATUS.WAITING_APPROVAL ? (
          <div
            className="min-w-[100px] p-1 text-14-20 font-inter-400 text-left hover:bg-blue-100 cursor-pointer"
            onClick={() => {
              onDelete(item);
              handleClose();
            }}
          >
            {t('IDS_DELETE')}
          </div>
        ) : null}

      </div>
    );
  };

  return (
    <div className="w-full h-full text-center">
      <button onClick={handleClick} className="w-full">
        ...
      </button>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        sx={{
          "& .MuiPaper-root": {
            boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)",
          },
        }}
      >
        <div className="bg-white p-3 rounded">
          <div className="text-14-20 md:text-16-24 font-inter-700 text-left">
            {t('IDS_ACTIONS')}
          </div>
          <div>{statusContainer()}</div>
        </div>
      </Popover>
    </div>
  );
};

export default ActionCell;
