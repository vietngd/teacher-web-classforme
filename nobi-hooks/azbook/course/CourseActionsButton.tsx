import Image from "next/image";
import { useState } from "react";

import ShareIcon from "@mfc/assests/icons/open-class/share_icon.svg";
import BasicButton from "@mfc/components/common/v3/BasicButton";
import BasicDialog from "@mfc/components/common/v3/BasicDialog";
import ShareSocials from "../open-classes/ShareSocials";
import ContactSales from "./ContactSales";

interface Props {
  item: any;
}

const CourseActionsButton = ({ item }: Props) => {
  const [openModal, setOpenModal] = useState<any>({ open: false });

  const handleClose = (e: any) => {
    e.stopPropagation();
    setOpenModal({ open: false });
  };

  return (
    <div className="w-full flex items-center gap-2 sm:gap-2 justify-between">
      <BasicDialog
        open={openModal?.open}
        handleClose={handleClose}
        noBg
        {...openModal}
        sx={{
          "& .MuiDialog-container": {
            "& .MuiPaper-root": {
              width: "100%",
              // maxWidth: "479px !important",
            },
          },
        }}
        showCloseIcon
      />
      <ContactSales />

      <BasicButton
        size="sm"
        variant="contained"
        onClick={(e) => {
          e.stopPropagation();
          setOpenModal({
            open: true,
            maxWidth: "sm",
            children: (
              <ShareSocials
                link={`${window?.location?.origin || ""}/courses/${
                  item?.id as string
                }`}
              />
            ),
          });
        }}
        classes={`xl:w-[36px] min-w-[44px] xl:min-w-[36px] !bg-[#4D67FF] !px-0 rounded-[8px] flex items-center justify-center cursor-pointer`}
      >
        <Image src={ShareIcon.src} alt="icon" width={16} height={16} />
      </BasicButton>
    </div>
  );
};

export default CourseActionsButton;
