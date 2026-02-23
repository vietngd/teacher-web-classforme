import TitleComponent from "../TitleComponent";
import parse from "html-react-parser";
import Image from "next/image";
import IcArrowLineDownBlue from "@mfc/assests/icons/IcArrowLineDownBlue.svg";
import { handleDownload } from "@mfc/helpers/utils/common";
import { renderFileName } from "@mfc/helpers/utils/teachingProfile";
import { useDownloadUrl } from "@mfc/nobi-hooks/my-courses/useDownloadUrl";
import { useTranslations } from "next-intl";

interface Props {
  detailProfile: any;
}

const ViewExperiencedComponent = (props: Props) => {
  const { detailProfile } = props;
  const [requestDownloadUrl] = useDownloadUrl();
  const t = useTranslations();
  const onDownloadUrl = async (url: string, fileName: string) => {
    requestDownloadUrl(
      url,
      (res: any) => {
        handleDownload(
          `${res?.downloadUrl}&response-content-disposition=attachment;filename=${fileName}`
        );
      },
      () => {}
    ).then((r) => {});
  };

  return (
    <div className="py-4 lg:py-5 border-b border-gray-1D border-dashed">
      <TitleComponent title={`3. ${t("IDS_EXPERIENCE_CERTIFICATES")}`}>
        <div className="flex flex-col gap-4 lg:gap-5">
          <div>
            <div className="text-14-20 lg:text-16-24 font-inter-700 pb-2">
              {t("IDS_LIST_EXPERIENCE_CERTIFICATES")}{" "}
            </div>
            <div className="border-2 p-4 border-disabled text-gray-5c5c5c rounded text-14-20 lg:text-16-24 no-tailwindcss-base">
              {detailProfile?.experiences
                ? parse(`${detailProfile?.experiences}`)
                : "-"}
            </div>
          </div>

          <div>
            {/* <div className="text-14-20 lg:text-16-24 font-inter-700 pb-2">
              Chứng chỉ
            </div> */}
            <div className="flex flex-col gap-2">
              {detailProfile.certificates &&
              detailProfile.certificates.length ? (
                detailProfile.certificates.map((it: any, idx: any) => {
                  return (
                    <div className="flex" key={idx}>
                      <div
                        key={idx}
                        className="cursor-pointer overflow-hidden flex gap-1 px-1 py-0.5 rounded bg-blue-100 text-14-20 font-inter-500 text-primary"
                        onClick={() => {
                          onDownloadUrl(it?.url, it.fileName).then((r) => {});
                        }}
                      >
                        <div className="one-line-text">{it.fileName}</div>
                        <div className="m-auto">
                          <Image
                            src={IcArrowLineDownBlue.src}
                            alt="ic-close"
                            className="cursor-pointer"
                            width={16}
                            height={16}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                  -
                </div>
              )}
            </div>
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};

export default ViewExperiencedComponent;
