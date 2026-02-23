import React, { useState, useRef } from "react";

import ReactCrop, {
  centerCrop,
  makeAspectCrop,
  Crop,
  PixelCrop,
  convertToPixelCrop,
} from "react-image-crop";
import { canvasPreview } from "./canvasPreview";
import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import "react-image-crop/dist/ReactCrop.css";
import { useDebounceEffect } from "./useDebounceEffect";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import clsx from "clsx";
import BasicDialog from "../common/v3/BasicDialog";
import LoadingButton from "@mui/lab/LoadingButton";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useTranslations } from "next-intl";
// This is to demonstate how to make and center a % aspect crop
// which is a bit trickier so we use some helper functions.
function centerAspectCrop(
  mediaWidth: number,
  mediaHeight: number,
  aspect: number
) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: "%",
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight
    ),
    mediaWidth,
    mediaHeight
  );
}

interface Props {
  handleSuccess: any;
}

const CropImage = ({ handleSuccess }: Props) => {
  const t = useTranslations();

  const dispatch = useAppDispatch();
  const [imgSrc, setImgSrc] = useState("");
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const hiddenAnchorRef = useRef<HTMLAnchorElement>(null);
  const blobUrlRef = useRef("");
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [open, setOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const scale = 1;
  const rotate = 0;
  const aspect = 4 / 3;
  let fileName = "";

  const validateImageFile = (file: File | null) => {
    if (!file) {
      return {
        isError: true,
        msg: t("IDS_FILE_NOT_FOUND"),
      };
    }
    // Kiểm tra xem file có phải là ảnh không
    const validImageTypes = ["image/jpg", "image/jpeg", "image/png"];
    if (!validImageTypes.includes(file.type?.toLocaleLowerCase())) {
      return {
        isError: true,
        msg: t("IDS_SELECT_IMAGE_FORMAT"),
      };
    }
    const fileSizeInMB = file?.size / (1024 * 1024);
    const maxSizeInMB = 25;
    if (fileSizeInMB > maxSizeInMB) {
      return {
        isError: true,
        msg: t("IDS_AVATAR_SIZE_LIMIT"),
      };
    }
    return {
      isError: false,
      msg: "",
    };
  };

  const onSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e?.target?.files && e?.target?.files[0];
      let valid = validateImageFile(file);

      if (valid.isError) {
        dispatch(
          setToast({
            message: valid.msg,
            type: "error",
            show: true,
            duration: 5000,
          })
        );
        return;
      }
      try {
        fileName = file.name;
        // Nếu không có lỗi, tiếp tục xử lý ảnh
        setOpen(true);
        setCrop(undefined); // Makes crop preview update between images.
        const reader = new FileReader();
        reader.addEventListener("load", () =>
          setImgSrc(reader.result?.toString() || "")
        );
        reader.readAsDataURL(e.target.files[0]);
        // Tiếp tục xử lý với url của ảnh...
      } catch (error: any) {
        // Xử lý lỗi và thông báo lỗi cho người dùng
        dispatch(
          setToast({
            message: error?.message,
            type: "error",
            show: true,
          })
        );
      }
    }
  };

  function onImageLoad(e: React.SyntheticEvent<HTMLImageElement>) {
    if (aspect) {
      const { width, height } = e.currentTarget;
      setCrop(centerAspectCrop(width, height, aspect));
    }
  }

  async function onDownloadCropClick() {
    const image = imgRef.current;
    const previewCanvas = previewCanvasRef.current;
    if (!image || !previewCanvas || !completedCrop) {
      throw new Error("Crop canvas does not exist");
    }

    // This will size relative to the uploaded image
    // size. If you want to size according to what they
    // are looking at on screen, remove scaleX + scaleY
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    const offscreen = new OffscreenCanvas(
      completedCrop.width * scaleX,
      completedCrop.height * scaleY
    );
    const ctx = offscreen.getContext("2d");
    if (!ctx) {
      throw new Error("No 2d context");
    }

    ctx.drawImage(
      previewCanvas,
      0,
      0,
      previewCanvas.width,
      previewCanvas.height,
      0,
      0,
      offscreen.width,
      offscreen.height
    );
    setLoading(true);
    // You might want { type: "image/jpeg", quality: <0 to 1> } to
    // reduce image size
    const blob = await offscreen.convertToBlob({
      type: "image/png",
    });

    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
    }
    handleSuccess(blob, fileName);
    setOpen(false);
    setLoading(false);
    // blobUrlRef.current = URL.createObjectURL(blob)

    // if (hiddenAnchorRef.current) {
    //   hiddenAnchorRef.current.href = blobUrlRef.current
    //   hiddenAnchorRef.current.click()
    // }
  }

  useDebounceEffect(
    async () => {
      if (
        completedCrop?.width &&
        completedCrop?.height &&
        imgRef.current &&
        previewCanvasRef.current
      ) {
        // We use canvasPreview as it's much faster than imgPreview.
        canvasPreview(
          imgRef.current,
          previewCanvasRef.current,
          completedCrop,
          scale,
          rotate
        );
      }
    },
    100,
    [completedCrop]
  );

  const handleClose = () => setOpen(false);
  return (
    <div>
      <button
        className={clsx(
          "px-[12px] py-[8px] lg:px-[16px] lg:py-[8px]",
          "text-14-20 lg:text-16-24",
          "h-[36px] lg:h-[40px]",
          "gap-2",
          "cursor-pointer relative",
          "inline-flex items-center justify-center rounded-[4px] normal-case border-2 border-button-primary text-button-primary font-inter-500"
        )}
      >
        <CameraAltOutlinedIcon />
        {t("IDS_UPLOAD_IMAGE")}
        <input
          type="file"
          onChange={onSelectFile}
          className="opacity-0 absolute inset-0 cursor-pointer hover:file:cursor-pointer"
        />
      </button>

      <BasicDialog
        open={open}
        title={t("IDS_EDIT_AVATAR")}
        handleClose={(event: any, reason) => {
          if (reason && reason === "backdropClick") return;
          handleClose();
        }}
      >
        <div className="flex items-start gap-4">
          {!!imgSrc && (
            <ReactCrop
              crop={crop}
              onChange={(_, percentCrop) => setCrop(percentCrop)}
              onComplete={(c) => setCompletedCrop(c)}
              aspect={aspect}
              // minWidth={400}
              minHeight={50}
              maxHeight={480}
              // circularCrop
              style={{ maxHeight: 480 }}
            >
              <img
                ref={imgRef}
                alt=""
                src={imgSrc}
                style={{ transform: `scale(${scale}) rotate(${rotate}deg)` }}
                onLoad={onImageLoad}
              />
            </ReactCrop>
          )}
          {!!completedCrop && (
            <>
              <div className="w-[149px] h-[149px] flex items-start justify-start">
                <canvas
                  ref={previewCanvasRef}
                  style={{
                    objectFit: "contain",
                    // width: completedCrop.width,
                    // height: completedCrop.height,
                    maxWidth: 149,
                    maxHeight: 149,
                  }}
                />
              </div>
            </>
          )}
        </div>
        <div className="flex items-center justify-center gap-2 mt-4">
          <button
            className={clsx(
              "px-[16px] py-[8px] text-black font-inter-500 text-16-24 bg-white rounded-[4px] w-full md:w-auto",
              "disabled:bg-Neutral-Gray-4 disabled:cursor-not-allowed"
            )}
            onClick={() => handleClose()}
          >
            {t("IDS_CANCEL")}
          </button>
          <button
            className={clsx(
              "px-[16px] py-[8px] text-white font-inter-500 text-16-24 bg-secondaryV3 rounded-[4px] w-full md:w-auto",
              "disabled:bg-Neutral-Gray-4 disabled:cursor-not-allowed"
            )}
            disabled={isEmpty(completedCrop) || loading}
            onClick={() => onDownloadCropClick()}
          >
            {t("IDS_CONFIRM")}
          </button>
        </div>
      </BasicDialog>
    </div>
  );
};

export default CropImage;
