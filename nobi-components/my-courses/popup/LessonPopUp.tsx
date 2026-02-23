import React from "react";
import CloseIcon from "@mfc/assests/icons/ic_x_circle.svg";
import FileItem from "./FileItem";
import {isEmpty} from "@mfc/helpers/utils/common";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";
import AssignmentItem from "@mfc/nobi-components/common/assignment/AssignmentItem";

interface Props {
  title: string;
  files: Array<any>;
  showPopUp?: boolean;
  onClose: Function;
}

const LessonPopUp = ({title, files, showPopUp = false, onClose}: Props) => {
  return (
    <DialogCommon
      open={showPopUp}
      showCloseIcon
      handleClose={() => {
        onClose()
      }}
      noBg
      maxWidth="sm"
      titleCustom={
        <p className="text-16-24 md:text-24-32 text-primary font-inter-700 text-center">Bài giảng</p>
      }
    >
      <div className="w-full flex flex-col gap-4">
        <div className={"flex flex-col gap-4"}>
          <span className="text-12-16 md:text-20-28 text-secondaryV3 font-inter-700">{title}</span>
        </div>
        <div className="w-full flex flex-col flex-1">
          <div className="max-h-[400px] overflow-y-auto popup-scrollbar pr-2 md:pr-4">
            {
              !isEmpty(files) && files.map((item: any, index) => {
                const isLastItem = index === files?.length - 1;
                return (
                <div key={index}>
                  <FileItem key={index} fileData={item} isLastItem={isLastItem}/>
                  {
                    !isLastItem ?
                      <div className={"border-b-[0.5px] border-gray-1 my-2"}></div> : null
                  }
                </div>
                )
              })
            }
          </div>
        </div>
      </div>
    </DialogCommon>
  );
};

export default LessonPopUp;