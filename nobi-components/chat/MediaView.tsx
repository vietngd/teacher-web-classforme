import {isEmpty} from "@mfc/helpers/utils/common";
import Image from "next/image";

interface PageProps {
  content: Array<any>;
}

const MediaView = ({content}: PageProps) => {
  const images = content?.filter((v: any) => v?.type?.startsWith("image"));
  const videos = content?.filter((v: any) => v?.type?.startsWith("video"));
  const isOddImages = images.length % 2 !== 0;

  const showImage = (url: string) => {
    window.open(url);
  };

  return (
    <>
      {!isEmpty(images) && (
        <div className="flex flex-wrap gap-4 w-auto max-w-[170px] break-words">
          {images?.map((img: any, idx: number) =>
            isOddImages && idx === 0 ? (
              <Image
                onClick={() => showImage(img?.url)}
                className="!w-full"
                key={idx}
                src={img?.url}
                alt={""}
                width={160} height={160}
                style={{objectFit: "contain"} }	
              />
            ) : (
              <Image
                onClick={() => showImage(img?.url)}
                className="w-[160px]"
                key={idx}
                src={img?.url}
                alt={""}
                width={160} height={160}
                // style={{objectFit: "contain", width: "auto !important", height: "auto !important"} }	
              />
            )
          )}
        </div>
      )}
      {videos?.map((video: any, idx: number) => (
        <video key={idx} controls src={video?.url} preload="auto" className="max-w-[170px] max-h-[170px] rounded"/>
      ))}
    </>
  );
};

export default MediaView;
