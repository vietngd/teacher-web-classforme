import IcArrowLineDownBlue from "@mfc/assests/icons/IcArrowLineDownBlue.svg";
import { handleDownload } from "@mfc/helpers/utils/common";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import MyCourseEmpty from "@mfc/nobi-components/my-courses/tutors/MyCourseEmpty";
import TitleComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/TitleComponent";
import { useDownloadUrl } from "@mfc/nobi-hooks/my-courses/useDownloadUrl";
import dayjs from "dayjs";
import { useTranslations } from "next-intl";
import Image from "next/image";
import MyContractEmpty from "./MyContractEmpty";
import { IcInfo, IconGroup } from "@mfc/components/common/Icons";

interface ContractInfo {
  userName?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: Date;
  identificationNo?: string;
  identifications?: Array<{
    fileName: string;
    url: string;
    contentType: string;
    fileSize: number;
  }>;
  issueDate?: string;
  issueAddress?: string;
  permanentAddress?: string;
  contactAddress?: string;
  taxCode?: string;
  bankAccountNo?: string;
  bankName?: string;
  bankAccountName?: string;
  requestStatus?: string;
  paperType?: "ID" | "PASSPORT";
  passportNo?: string;
  passportIssueDate?: string;
  passportIssueAddress?: string;
  passportIssueExpire?: string;
  passports?: Array<{
    fileName: string;
    url: string;
    contentType: string;
    fileSize: number;
  }>;
  nation?: string;
}

const ContractInfoDetail = ({
  dataUser,
  handleEditInfo,
}: {
  dataUser: ContractInfo;
  handleEditInfo: (value: boolean) => void;
}) => {
  const [requestDownloadUrl] = useDownloadUrl();
  const t = useTranslations();
  console.log("dataUser", dataUser);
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

  if (!dataUser?.userName)
    return (
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b gap-1 pb-4">
            <div className="flex items-center text-primary md:text-24-32 text-20-28 font-inter-700">
              {t("IDS_CONTRACT_INFO")}
            </div>
          </div>
        </div>
        <MyContractEmpty
          subTitle={t("IDS_NO_CONTRACT_INFO_DESCRIPTION")}
          title={t("IDS_NO_CONTRACT_INFO")}
        />
      </div>
    );

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between border-b gap-4 pb-4">
          <div>
            <div className="flex items-center text-primary md:text-24-32 text-20-28 font-inter-700">
              {t("IDS_CONTRACT_INFO")}
            </div>
            {(dataUser?.requestStatus == "REQUIRED_TEACHER" ||
              dataUser?.requestStatus == "COMPLETED") && (
              <div className="flex gap-2 pt-2">
                <IcInfo color="#4D67FF" width={24} height={24} />
                <div className="text-16-24 flex-1 font-inter-400">
                  {dataUser?.requestStatus == "REQUIRED_TEACHER"
                    ? t("IDS_CONTRACT_INFO_DESCRIPTION_1")
                    : t("IDS_CONTRACT_INFO_STATUS_COMPLETED")}
                </div>
              </div>
            )}
          </div>
          {(dataUser?.requestStatus == "REQUIRED_TEACHER" ||
            dataUser?.requestStatus == "TEACHER_PROVIDED") && (
            <ButtonCommon
              title={t("IDS_EDIT_INFO")}
              size="s"
              buttonType="primary"
              onClick={() => handleEditInfo(true)}
              disabled={false}
              bgOnHover="#059341"
            />
          )}
        </div>
        <div className="pb-5 border-b border-gray-1D border-dashed">
          <TitleComponent
            isCollapse={true}
            title={`${t("IDS_CONTRACT_INFO_TITLE_1")}`}
          >
            <div className="flex flex-col gap-6">
              <div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                  <div className="flex flex-col">
                    <span className="text-16-24 font-inter-500">
                      {t("IDS_FULL_NAME")}
                    </span>
                    <span className="text-16-24 text-[#454545]">
                      {dataUser.userName || "-"}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-16-24 font-inter-500">
                      {t("IDS_DATE_OF_BIRTH")}
                    </span>
                    <span className="text-16-24 text-[#454545]">
                      {dataUser.dateOfBirth
                        ? dayjs(dataUser.dateOfBirth).format("DD/MM/YYYY")
                        : "-"}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-14-20 text-gray-600">
                      {t("IDS_PHONE_NUMBER")}
                    </span>
                    <span className="text-16-24 text-[#454545]">
                      {dataUser.phone || "-"}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-16-24 font-inter-500">
                      {t("IDS_EMAIL")}
                    </span>
                    <span className="text-16-24 text-[#454545]">
                      {dataUser.email || "-"}
                    </span>
                  </div>
                  <div className="flex flex-col col-span-2">
                    <span className="text-16-24 font-inter-500">
                      {dataUser.paperType === "PASSPORT" ? t("IDS_PASSPORT") : t("IDS_CCCD")}
                    </span>
                    <span className="text-16-24 text-[#454545]">
                      {dataUser.paperType === "PASSPORT" ? (dataUser.passportNo || "-") : (dataUser.identificationNo || "-")}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <div className="flex flex-col gap-2">
                      {dataUser.paperType === "PASSPORT" 
                        ? (dataUser.passports && dataUser.passports.length > 0 &&
                          dataUser.passports.map((it: any, idx: any) => {
                            return (
                              <div className="flex" key={idx}>
                                <div
                                  key={idx}
                                  className="cursor-pointer overflow-hidden flex gap-1 px-1 py-0.5 rounded bg-blue-100 text-14-20 font-inter-500 text-primary"
                                  onClick={() => {
                                    onDownloadUrl(it?.url, it.fileName).then(
                                      (r) => {}
                                    );
                                  }}
                                >
                                  <div className="one-line-text">
                                    {it.fileName}
                                  </div>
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
                          }))
                        : (dataUser.identifications &&
                          dataUser.identifications.length > 0 &&
                          dataUser.identifications.map((it: any, idx: any) => {
                            return (
                              <div className="flex" key={idx}>
                                <div
                                  key={idx}
                                  className="cursor-pointer overflow-hidden flex gap-1 px-1 py-0.5 rounded bg-blue-100 text-14-20 font-inter-500 text-primary"
                                  onClick={() => {
                                    onDownloadUrl(it?.url, it.fileName).then(
                                      (r) => {}
                                    );
                                  }}
                                >
                                  <div className="one-line-text">
                                    {it.fileName}
                                  </div>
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
                          }))}
                    </div>
                  </div>
                  {dataUser.paperType === "PASSPORT" ? (
                    <>
                      <div className="flex flex-col">
                        <span className="text-16-24 font-inter-500">
                          {t("IDS_NATIONALITY")}
                        </span>
                        <span className="text-16-24 text-[#454545]">
                          {dataUser.nation || "-"}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-16-24 font-inter-500">
                          {t("IDS_PASSPORT_ISSUE_PLACE")}
                        </span>
                        <span className="text-16-24 text-[#454545]">
                          {dataUser.passportIssueAddress || "-"}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-16-24 font-inter-500">
                          {t("IDS_PASSPORT_ISSUE_DATE")}
                        </span>
                        <span className="text-16-24 text-[#454545]">
                          {dataUser.passportIssueDate
                            ? dayjs(dataUser.passportIssueDate).format("DD/MM/YYYY")
                            : "-"}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-16-24 font-inter-500">
                          {t("IDS_PASSPORT_ISSUE_EXPIRE")}
                        </span>
                        <span className="text-16-24 text-[#454545]">
                          {dataUser.passportIssueExpire
                            ? dayjs(dataUser.passportIssueExpire).format("DD/MM/YYYY")
                            : "-"}
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-col">
                        <span className="text-16-24 font-inter-500">
                          {t("IDS_CCCD_ISSUE_DATE")}
                        </span>
                        <span className="text-16-24 text-[#454545]">
                          {dataUser.issueDate
                            ? dayjs(dataUser.issueDate).format("DD/MM/YYYY")
                            : "-"}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-16-24 font-inter-500">
                          {t("IDS_CCCD_ISSUE_PLACE")}
                        </span>
                        <span className="text-16-24 text-[#454545]">
                          {dataUser.issueAddress || "-"}
                        </span>
                      </div>
                    </>
                  )}
                  <div className="flex flex-col">
                    <span className="text-16-24 font-inter-500">
                      {t("IDS_PERMANENT_ADDRESS")}
                    </span>
                    <span className="text-16-24 text-[#454545]">
                      {dataUser.permanentAddress || "-"}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-16-24 font-inter-500">
                      {t("IDS_PERMANENT_CONTRACT_ADDRESS")}
                    </span>
                    <span className="text-16-24 text-[#454545]">
                      {dataUser.contactAddress || "-"}
                    </span>
                  </div>
                  <div className="flex flex-col col-span-2">
                    <span className="text-16-24 font-inter-500">
                      {t("IDS_PERSONAL_TAX_CODE")}
                    </span>
                    <span className="text-16-24 text-[#454545]">
                      {dataUser.taxCode || "-"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </TitleComponent>
        </div>
        <TitleComponent isCollapse={true} title={`2. ${t("IDS_PAYMENT_INFO")}`}>
          <div className="flex flex-col gap-6">
            <div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                <div className="flex flex-col">
                  <span className="text-16-24 font-inter-500">
                    {t("IDS_ACCOUNT_NUMBER")}
                  </span>
                  <span className="text-16-24 text-[#454545]">
                    {dataUser.bankAccountNo || "-"}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-16-24 font-inter-500">
                    {t("IDS_BANK")}
                  </span>
                  <span className="text-16-24 text-[#454545]">
                    {dataUser.bankName || "-"}
                  </span>
                </div>
                <div className="flex flex-col col-span-2">
                  <span className="text-16-24 font-inter-500">
                    {t("IDS_ACCOUNT_HOLDER")}
                  </span>
                  <span className="text-16-24 text-[#454545]">
                    {dataUser.bankAccountName || "-"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </TitleComponent>
      </div>
    </div>
  );
};

export default ContractInfoDetail;
