import DownloadImg from "@mfc/assests/icons/DownloadSimple.svg";
import WhatappImg from "@mfc/assests/images/landing-page/whatsapp.svg";
import FacebookImg from "@mfc/assests/images/landing-page/facebook.svg";
import InstagramImg from "@mfc/assests/images/landing-page/instagram.svg";
import TwitterImg from "@mfc/assests/images/landing-page/twitter.svg";
import ZaloImg from "@mfc/assests/images/landing-page/zalo.svg";
import { useGetCode } from "@mfc/nobi-hooks/affiliate/useGetCode";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import { TextField } from "@mui/material";
import { default as NextImage } from "next/image";
import { useEffect, useState } from "react";
import QRCode from "react-qr-code";
import { FacebookShareButton, TwitterShareButton } from "react-share";
import { useTranslations } from "next-intl";

const socialMediaIcons = [
  {
    id: "facebook",
    src: FacebookImg.src,
    url: "https://www.facebook.com/classforme.education",
    postUrl:
      "https://www.facebook.com/sharer/sharer.php?u=https://www.facebook.com/classforme.education",
  },
  {
    id: "twitter",
    src: TwitterImg.src,
    url: "https://www.facebook.com/classforme.education",
    postUrl:
      "https://twitter.com/intent/tweet?text=Check%20out%20Class%20For%20Me&url=https://www.facebook.com/classforme.education",
  },
  {
    id: "instagram",
    src: InstagramImg.src,
  },
  {
    id: "zalo",
    src: ZaloImg.src,
  },
  {
    id: "whatsapp",
    src: WhatappImg.src,
  },
];

const Affiliate = () => {
  const t = useTranslations()
  const [requestUseGetCode] = useGetCode();
  const dispatch = useAppDispatch();
  const [userCode, setUserCode] = useState("");
  const [domainUrl, setDomainUrl] = useState<string>("");
  const linkRef = `${domainUrl}/invite/${userCode}`

  useEffect(() => {
    setDomainUrl(`${window.location.origin}`)
    requestUseGetCode((res: any) => {
      setUserCode(res?.userCode);
    }).then((r) => { });
  }, []);

  const copyClickREF = () => {
    navigator.clipboard.writeText(linkRef);
    dispatch(
      setToast({
        message: t('IDS_COPY_SUCCESS'),
        show: true,
        duration: 2000,
        type: "success",
      })
    );
  };

  const openSocialMedia = (icon: any) => {
    switch (icon.id) {
      case "twitter":
      case "facebook":
        window.open(icon.postUrl, "_blank");
        break;
      case "zalo":
        const zaloUrl = "https://chat.zalo.me/?url=";
        copyClickLink();
        window.open(zaloUrl, "_blank");
        break;
      case "whatsapp":
        const whatsappUrl = "https://wa.me/";
        copyClickLink();
        window.open(whatsappUrl, "_blank");
        break;
      case "instagram":
        const instagramMessageUrl =
          "https://www.instagram.com/direct/inbox/?url=";
        copyClickLink();
        window.open(instagramMessageUrl, "_blank");
        break;
    }
  };

  const copyClickLink = () => {
    const tempInput = document.createElement("input");
    tempInput.value = linkRef;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
  };

  const downloadQrCodeImg = () => {
    const svg = document.getElementById("QRCode");
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);
        const pngFile = canvas.toDataURL("image/png");
        const downloadLink = document.createElement("a");
        downloadLink.download = "QRCode";
        downloadLink.href = `${pngFile}`;
        downloadLink.click();
      };
      img.src = `data:image/svg+xml;base64,${btoa(svgData)}`;
    }
  };

  return (
    <div className="w-full bg-white text-center p-2 md:p-5 rounded-md">
      <div>
        <div className="flex-col sm:flex-row flex items-center justify-center">
          <p className="text-20-28 md:text-24-32 text-primary font-inter-700 mr-1">
            {t('IDS_INVITE_TEACHER_RECEIVE_DISCOUNT')}
          </p>
        </div>
        {/* <p className="text-14-20 md:text-16-24 font-inter-400 mt-2 md:mx-3 lg:mx-24">
          Giới thiệu cho giáo viên để họ nhận chiết khấu X% cho khóa học đầu
          tiên, và bạn nhận được XXđ trong tài khoản học sau khi người bạn tham
          gia khóa học.
        </p> */}
      </div>

      <div>
        <div className="flex items-center justify-center mt-6 flex-col">
          <QRCode
            id="QRCode"
            value={linkRef}
            size={160}
            className={"w-[124px] h-[118px] md:w-[168px] md:h-[160px]"}
          />
          <div
            onClick={downloadQrCodeImg}
            className="flex flex-row items-center justify-center mt-3 gap-3"
          >
            <NextImage
              src={DownloadImg.src}
              alt=""
              className="cursor-pointer w-[16px] h-[16px] md:w-[24px] md:h-[24px]"
              width={24}
              height={24}
            />
            <p className="text-14-20 md:text-16-24 text-primary font-inter-500 cursor-pointer">
              {t('IDS_SAVE_QR_CODE')}
            </p>
          </div>
        </div>
      </div>

      <div>
        <div className="flex md:flex-row flex-col items-center justify-center mt-2 gap-6">
          <TextField
            value={linkRef}
            margin="normal"
            size="small"
            // disabled={true}
            fullWidth
            sx={{
              mt: 0,
              mb: 0,
              "&:hover fieldset": {
                border: "1px solid #C2D7FF !important",
              },
              ".Mui-disabled:hover fieldset": {
                border: "1px solid !important",
              },
            }}
            className={`bg-blue-100 border-blue-500 text-16-24 font-inter-400 flex-1 relative`}
          />
          <button
            onClick={() => {
              copyClickREF();
            }}
            className="md:text-16-24 text-14-20 font-inter-500 text-sec-3 md:px-4 md:py-2 p-2 flex justify-center rounded-md border-2 border-sec-3"
          >
            {t('IDS_COPY')}
          </button>
        </div>
      </div>

      <div className="flex flex-row mt-4 gap-3 md:gap-6 justify-center items-center">
        {socialMediaIcons.map((icon, index: number) => {
          if (icon.id == "facebook") {
            return (
              <FacebookShareButton url={linkRef} key={index}>
                <NextImage
                  alt={""}
                  key={icon.id}
                  className="cursor-pointer w-10 h-10 md:w-[54px] md:h-[54px]"
                  src={icon.src}
                  width={24}
                  height={24}
                />
              </FacebookShareButton>
            );
          }
          if (icon.id == "twitter") {
            return (
              <TwitterShareButton url={linkRef} key={index}>
                <NextImage
                  alt={""}
                  key={icon.id}
                  className="cursor-pointer w-10 h-10 md:w-[54px] md:h-[54px]"
                  src={icon.src}
                  width={24}
                  height={24}
                />
              </TwitterShareButton>
            );
          }
          return (
            <NextImage
              width={24}
              height={24}
              alt={""}
              key={index}
              onClick={() => {
                openSocialMedia(icon);
              }}
              className="cursor-pointer w-10 h-10 md:w-[54px] md:h-[54px]"
              src={icon.src}
            />
          );
        })}
      </div>
    </div>
  );
};
export default Affiliate;
