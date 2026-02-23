import { useState } from "react";
import LoadingButton from "@mui/lab/LoadingButton";
import BasicDialog from "../common/v3/BasicDialog";
import { ZOOM_DOMAIN_URL } from "@mfc/helpers/constants/constants";
import Image from "next/image";
import LogoBird from "@mfc/assests/images/logo.svg";
import clsx from "clsx";
import {
  getLiveLink,
  getSignatureCourse,
  getSignatureEvent,
  getSignatureLesson,
  getZoomInfo,
} from "@mfc/helpers/api/teacher";
import { useTranslations } from "next-intl";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";

interface Props {
  item: any;
  type: "course" | "event" | "lesson";
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}
const SignatureZoom = ({
  item,
  type,
  disabled,
  children,
  className,
}: Props) => {
  const dispatch = useAppDispatch()
  const [loading, setLoading] = useState<boolean>(false);
  const [zoomData, setZoomData] = useState<any>({});
  const [open, setOpen] = useState<boolean>(false);
  const [signature, setSignature] = useState<string>("");
  const [meetingInfo, setMeetingInfo] = useState<any>({})

  const t = useTranslations();

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleZoomCFM = async () => {
    try {
      let res: any = null;
      if (type === "course")
        res = await getSignatureCourse({
          liveLessonId: item.liveLessonId || item.id,
        });
      else if (type === "lesson")
        res = await getSignatureLesson({ lessonId: item.id });
      else if (type === "event") {
        res = await getSignatureEvent({
          liveLessonId: item.liveLessonId || item.id,
          lessonId: item.lessonId || item.id,
        });
      }
      if (res.data) {
        const newSignature = res.data?.data?.signature;
        setSignature(newSignature);
        const response: any = await getLiveLink({ signature: newSignature });
        if (response.data) {
          const data = response?.data?.data;
          if (data.type === "CLASSIN") {
            // document.location.href = data?.link;
            window.open(data?.link, '_blank')
          } else if (data?.config?.allowExternalClient) {
            setZoomData(data);
            handleOpen();
          } else {
            window.open(`${ZOOM_DOMAIN_URL}?s=teacher&signature=${newSignature}`, '_blank')
          }
        }
      }
    } catch (error: any) {
      dispatch(setToast({
        message: error?.data?.message || 'Có lỗi xảy ra',
        type: 'error',
        show: true,
      }))
    } finally {
      setLoading(false)
    }
  }
  const handleClick = async () => {
    try {
      setLoading(true);
      // core zoom
      const res = await getZoomInfo(item.id)
      const data = res?.data?.data
      console.log('data', data)
      // platform app: CFM | CORE
      if (data?.platformApp === 'CFM') {
        handleZoomCFM()
        setMeetingInfo({ ...data, meetingId: data?.platformObjectId })
      } else {
        // CORE
        setMeetingInfo({ ...data, meetingId: data?.platformObjectId })
      }
      setOpen(true)
    } catch (error: any) {
      dispatch(setToast({
        message: error?.data?.message || 'Có lỗi xảy ra',
        type: 'error',
        show: true,
      }))
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div
        onClick={() => {
          if (!disabled) handleClick();
        }}
        className={clsx(
          `${className || ""}`,
          disabled ? "cursor-not-allowed" : "cursor-pointer"
        )}
      >
        {children}
      </div>
      <BasicDialog
        open={open}
        handleClose={handleClose}
        showCloseIcon={true}
        noBg
      >
        <div
          className="flex flex-col items-center justify-center p-8"
          onClick={(e: any) => {
            e.stopPropagation();
            e.preventDefault();
          }}
        >
          <div className="w-full flex items-center justify-center p-4">
            <Image src={LogoBird.src} alt="" width={242} height={130} />
          </div>
          <p className="text-24-30 text-[#46557F] font-inter-700 mt-4 mb-8 text-center">
            {t("IDS_SELECT_PLATFORM")}
          </p>
          <LoadingButton
            type="submit"
            // onClick={() => {
            //   // document.location.href = `${ZOOM_DOMAIN_URL}?s=teacher&signature=${signature}`;
            //   window.open(`${ZOOM_DOMAIN_URL}?s=teacher&signature=${signature}`, '_blank')
            // }}
            onClick={() => {
              // document.location.href = zoomData?.link;
              if (meetingInfo?.platformApp === 'CFM') {
                window.open(zoomData?.link, '_blank')
              } else {
                window.open(`/zoom-meeting/${meetingInfo?.meetingId}`)
              }

            }}
            loading={loading}
            variant="contained"
            color="primary"
            className="xxl:h-[58px] !h-[48px] !mb-2.5 !font-inter-700 !bg-primary !w-full !rounded-full"
            style={{ boxShadow: "4px 4px 12px 0px #0000001A" }}
          >
            <span className="normal-case text-20-20">Class for me</span>
          </LoadingButton>
          {/* <LoadingButton
            type="submit"
            onClick={() => {
              // document.location.href = zoomData?.link;
              window.open(zoomData?.link, '_blank')
            }}
            loading={loading}
            variant="contained"
            color="primary"
            className="xxl:h-[58px] !h-[48px] !mb-2.5 !font-inter-700 !bg-secondaryV3 !w-full !rounded-full"
          >
            <span className="normal-case text-20-20">Zoom</span>
          </LoadingButton> */}
        </div>
      </BasicDialog>
    </>
  );
};

export default SignatureZoom;
