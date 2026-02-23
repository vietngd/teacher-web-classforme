import React from "react";
import { useDispatch } from "react-redux";
// import FB from '@mfc/assests/icons/open-class/facebook_icon.svg'
// import TW from '@mfc/assests/icons/open-class/twitter_icon.svg'
import BasicButton from "@mfc/components/common/v3/BasicButton";
import { setToast } from "@mfc/redux/slices/common";

interface Props {
  link: string;
}

const ShareSocials: React.FC<Props> = ({ link }) => {
  const dispatch = useDispatch();

  const handleCopy = () => {
    navigator.clipboard.writeText(link);

    dispatch(
      setToast({ message: `Copy thành công!`, type: "success", show: true })
    );
  };

  // const zaloButtonRef: any = useRef(null)

  // Hàm mở popup chia sẻ Zalo
  // const handleShareZalo = () => {
  //   if (zaloButtonRef.current) {
  //     zaloButtonRef.current?.click()
  //   }
  // }

  // useEffect(() => {
  //   const zaloScript = document.createElement("script");
  //   zaloScript.src = "https://sp.zalo.me/plugins/sdk.js";
  //   zaloScript.async = true;
  //   document.body.appendChild(zaloScript);

  //   return () => {
  //     document.body.removeChild(zaloScript);
  //   };
  // }, []);
  const openSocialMedia = (icon: any) => {
    switch (icon.id) {
      case "twitter":
        const twitterUrl = "https://twitter.com/intent/tweet?url=" + link;
        window.open(twitterUrl, "_blank");
      case "facebook":
        const fbUrl = "https://www.facebook.com/sharer/sharer.php?u=" + link;
        window.open(fbUrl, "_blank");
        break;
      case "zalo":
        const zaloUrl = "https://chat.zalo.me/?url=" + link;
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
          "https://www.instagram.com/direct/inbox/?url=" + link;
        copyClickLink();
        window.open(instagramMessageUrl, "_blank");
        break;
    }
  };
  const copyClickLink = () => {
    const tempInput = document.createElement("input");
    tempInput.value = link;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="text-14-20 md:text-24-32 font-inter-700 text-[#1A222E]">
          Chia sẻ
        </div>
        {/* <img className="cursor-pointer" onClick={handleClose} src={Close.src} alt="" width={28} height={28} /> */}
      </div>
      {/* <div className="flex gap-3">
        {Socials?.map((icon) => (
          <div
            key={icon?.name}
            className="cursor-pointer"
            onClick={() => {
              handleClickItem(icon?.name)
            }}
          >
            <Image width={48} height={48} src={icon?.img} alt={icon?.name} />
          </div>
        ))}
        <script src="https://sp.zalo.me/plugins/sdk.js"></script>
        <div
          ref={zaloButtonRef}
          className="zalo-share-button"
          data-href="https://google.com"
          data-oaid="3930380390696278124"
          data-layout="1"
          data-color="blue"
          data-customize="false"
        />
      </div> */}
      {/* <div className="flex gap-2 md:gap-3">
        {socialMediaIcons.map((icon, index: number) => {
          if (icon.id == "facebook") {
            return (
              <FacebookShareButton url={link} key={index}>
                <Image
                  alt={""}
                  key={icon.id}
                  className="cursor-pointer w-10 h-10 md:w-[48px] md:h-[48px]"
                  src={icon.src}
                  width={24}
                  height={24}
                />
              </FacebookShareButton>
            );
          }
          if (icon.id == "twitter") {
            return (
              <TwitterShareButton url={link} key={index}>
                <Image
                  alt={""}
                  key={icon.id}
                  className="cursor-pointer w-10 h-10 md:w-[48px] md:h-[48px]"
                  src={icon.src}
                  width={24}
                  height={24}
                />
              </TwitterShareButton>
            );
          }
          return (
            <Image
              width={24}
              height={24}
              alt={""}
              key={index}
              onClick={() => {
                openSocialMedia(icon);
              }}
              className="cursor-pointer w-10 h-10 md:w-[48px] md:h-[48px]"
              src={icon.src}
            />
          );
        })}
      </div> */}
      <div className="w-full rounded-lg border border-[#E5E4E4] flex justify-between items-center h-[48px] px-3">
        <div className="text-14-20 font-inter-400 line-clamp-1 text-[#1A222E]">
          {link}
        </div>
        <BasicButton
          size="sm"
          variant="outlined"
          onClick={() => {
            handleCopy();
          }}
          color="primary"
          classes="!rounded-lg !border !border-[#4D67FF] rounded-[8px]"
        >
          <span className="text-12-16 font-inter-500 text-[#4D67FF] whitespace-nowrap">
            Sao chép
          </span>
        </BasicButton>
      </div>
    </div>
  );
};

export default ShareSocials;
