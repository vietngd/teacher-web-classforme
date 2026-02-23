import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import { IcInfo } from "@mfc/components/common/Icons";
import CustomRadio from "@mfc/nobi-components/common/CustomRadio";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { CustomDatePickerComponent } from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomDatePickerComponent";
import CustomInputNumComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputNumComponent";
import CustomInputTextComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputTextComponent";
import TitleComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/TitleComponent";
import dayjs from "dayjs";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import EditCCCDComponent from "./EditCCCDComponent";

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
  issueDate?: string | undefined;
  issueAddress?: string;
  permanentAddress?: string;
  contactAddress?: string;
  taxCode?: string;
  bankAccountNo?: string;
  bankName?: string;
  bankAccountName?: string;
  paperType?: "ID" | "PASSPORT";
  passportNo?: string;
  passportIssueDate?: string | undefined;
  passportIssueAddress?: string;
  passportIssueExpire?: string | undefined;
  passports?: Array<{
    fileName: string;
    url: string;
    contentType: string;
    fileSize: number;
  }>;
  nation?: string;
}

const EditContractInfo = ({
  dataUser,
  setDataUser,
  validate,
  setValidate,
  isDisabled,
  handleSaveInfo,
  goBack,
}: {
  dataUser: ContractInfo;
  setDataUser: (data: any) => void;
  validate: any;
  setValidate: (data: any) => void;
  isDisabled: boolean;
  handleSaveInfo: () => void;
  goBack: () => void;
}) => {
  const t = useTranslations();
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center text-primary md:text-24-32 text-20-28 font-inter-700 pb-5 border-b gap-1">
        <Image
          alt=""
          src={CaretLeft}
          width={24}
          height={24}
          className={"cursor-pointer w-4 h-4 md:w-6 md:h-6"}
          onClick={goBack}
        />
        {t("IDS_UPDATE_CONTRACT_INFO")}
      </div>
      <div className="flex gap-2">
        <IcInfo color="#4D67FF" />
        <div className="text-16-24 flex-1 font-inter-400">
          {t("IDS_CONTRACT_INFO_DESCRIPTION_1")}
        </div>
      </div>
      <div className="pb-5 border-b border-gray-1D border-dashed">
        <TitleComponent
          isCollapse={true}
          title={`${t("IDS_CONTRACT_INFO_TITLE_1")}`}
          subTitle={
            <span>
              {t("IDS_CONTRACT_INFO_SUB_DESCRIPTION_1")}{" "}
              <Link
                target="_blank"
                href={"/account/teaching-profile/teacher-profile"}
                className="text-primary underline"
              >
                {t("IDS_TEACHING_PROFILE")}
              </Link>
            </span>
          }
        >
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-5">
              <div>
                <CustomInputTextComponent
                  label={t("IDS_FULL_NAME")}
                  attribute={"userName"}
                  dataAttribute={dataUser.userName}
                  setData={setDataUser}
                  data={dataUser}
                  setValidate={setValidate}
                  validate={validate}
                  placeholder={t("IDS_ENTER_FULL_NAME")}
                  isRequired
                  hiddenMsgError
                  disabled
                  maxLength={255}
                />
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-14-20 font-inter-500 lg:text-16-24">
                  {t("IDS_DATE_OF_BIRTH")}{" "}
                  <span className="text-red-500">*</span>
                </div>
                <CustomDatePickerComponent
                  value={
                    dataUser.dateOfBirth
                      ? new Date(dataUser.dateOfBirth)
                      : undefined
                  }
                  onChange={(date) => {
                    setDataUser((prev: ContractInfo) => ({
                      ...prev,
                      dateOfBirth: date,
                    }));
                  }}
                  disabled
                  placeholder={t("IDS_SELECT_DATE_OF_BIRTH_PLACEHOLDER")}
                />
              </div>
              <div>
                <CustomInputTextComponent
                  label={t("IDS_PHONE_NUMBER")}
                  attribute={"phone"}
                  dataAttribute={dataUser.phone}
                  setData={setDataUser}
                  data={dataUser}
                  setValidate={setValidate}
                  validate={validate}
                  placeholder={t("IDS_ENTER_PHONE_NUMBER")}
                  isRequired
                  disabled
                  hiddenMsgError
                  type="tel"
                />
              </div>
              <div>
                <CustomInputTextComponent
                  label={t("IDS_EMAIL")}
                  attribute={"email"}
                  dataAttribute={dataUser.email}
                  setData={setDataUser}
                  data={dataUser}
                  setValidate={setValidate}
                  validate={validate}
                  placeholder={t("IDS_ENTER_EMAIL")}
                  isRequired
                  disabled
                  hiddenMsgError
                  type="email"
                />
              </div>
            </div>
            <div className="text-16-24">
              {t("IDS_CONTRACT_INFO_EXTRA_INFO")}
            </div>
            <div className="flex flex-col gap-5">
              <div className="">
                <div className="text-14-20 font-inter-500 lg:text-16-24">
                  {t("IDS_IDENTIFICATION_TYPE")}{" "}
                  <span className="text-red-500">*</span>
                </div>
                <div className="flex gap-3">
                  <CustomRadio
                    checked={!dataUser.paperType || dataUser.paperType === "ID"}
                    onClickRadio={() => {
                      setDataUser((prev: ContractInfo) => ({
                        ...prev,
                        paperType: "ID",
                      }));
                    }}
                    label={t("IDS_CCCD")}
                  />
                  <CustomRadio
                    checked={dataUser.paperType === "PASSPORT"}
                    onClickRadio={() => {
                      setDataUser((prev: ContractInfo) => ({
                        ...prev,
                        paperType: "PASSPORT",
                      }));
                    }}
                    label={t("IDS_PASSPORT")}
                  />
                </div>
              </div>

              {(!dataUser.paperType || dataUser.paperType === "ID") && (
                <div>
                  <EditCCCDComponent
                    dataUser={dataUser}
                    setDataUser={setDataUser}
                    setValidate={setValidate}
                    validate={validate}
                    listFile={dataUser.identifications || []}
                    isRequired={true}
                    setListFile={(files: ContractInfo["identifications"]) => {
                      setDataUser((prev: ContractInfo) => ({
                        ...prev,
                        identifications: files,
                      }));
                    }}
                    title={t("IDS_CCCD")}
                    value={"identificationNo"}
                    placeholder={t("IDS_ENTER_CCCD")}
                    options={[]}
                  />
                </div>
              )}
              {dataUser.paperType === "PASSPORT" && (
                <div>
                  <EditCCCDComponent
                    dataUser={dataUser}
                    setDataUser={setDataUser}
                    setValidate={setValidate}
                    validate={validate}
                    listFile={dataUser.passports || []}
                    isRequired={true}
                    setListFile={(files: ContractInfo["passports"]) => {
                      setDataUser((prev: ContractInfo) => ({
                        ...prev,
                        passports: files,
                      }));
                    }}
                    title={t("IDS_PASSPORT")}
                    value={"passportNo"}
                    placeholder={t("IDS_ENTER_PASSPORT")}
                    options={[]}
                  />
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-5">
              {(!dataUser.paperType || dataUser.paperType === "ID") && (
                <>
                  <div className="flex flex-col gap-2">
                    <div className="text-14-20 font-inter-500 lg:text-16-24">
                      {t("IDS_CCCD_ISSUE_DATE")}{" "}
                      <span className="text-red-500">*</span>
                    </div>
                    <CustomDatePickerComponent
                      beforeDate={dayjs().subtract(1, "day").toDate()}
                      value={
                        dataUser.issueDate
                          ? new Date(dataUser.issueDate)
                          : undefined
                      }
                      onChange={(date) => {
                        if (date) {
                          setDataUser((prev: ContractInfo) => ({
                            ...prev,
                            issueDate: date.toISOString().split("T")[0],
                          }));
                        }
                      }}
                      placeholder={t("IDS_ENTER_CCCD_ISSUE_DATE")}
                    />
                  </div>
                  <div>
                    <CustomInputTextComponent
                      label={t("IDS_CCCD_ISSUE_PLACE")}
                      attribute={"issueAddress"}
                      dataAttribute={dataUser.issueAddress}
                      setData={setDataUser}
                      data={dataUser}
                      setValidate={setValidate}
                      validate={validate}
                      placeholder={t("IDS_ENTER_CCCD_ISSUE_PLACE")}
                      isRequired
                      hiddenMsgError
                      maxLength={255}
                    />
                  </div>
                </>
              )}
              {dataUser.paperType === "PASSPORT" && (
                <>
                  <div>
                    <CustomInputTextComponent
                      label={t("IDS_NATIONALITY")}
                      attribute={"nation"}
                      dataAttribute={dataUser.nation}
                      setData={setDataUser}
                      data={dataUser}
                      setValidate={setValidate}
                      validate={validate}
                      placeholder={t("IDS_ENTER_NATIONALITY")}
                      isRequired
                      hiddenMsgError
                      maxLength={255}
                    />
                  </div>
                  <div>
                    <CustomInputTextComponent
                      label={t("IDS_PASSPORT_ISSUE_PLACE")}
                      attribute={"passportIssueAddress"}
                      dataAttribute={dataUser.passportIssueAddress}
                      setData={setDataUser}
                      data={dataUser}
                      setValidate={setValidate}
                      validate={validate}
                      placeholder={t("IDS_ENTER_PASSPORT_ISSUE_PLACE")}
                      isRequired
                      hiddenMsgError
                      maxLength={255}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="text-14-20 font-inter-500 lg:text-16-24">
                      {t("IDS_PASSPORT_ISSUE_DATE")}{" "}
                      <span className="text-red-500">*</span>
                    </div>
                    <CustomDatePickerComponent
                      beforeDate={dayjs().subtract(1, "day").toDate()}
                      value={
                        dataUser.passportIssueDate
                          ? new Date(dataUser.passportIssueDate)
                          : undefined
                      }
                      onChange={(date) => {
                        if (date) {
                          setDataUser((prev: ContractInfo) => ({
                            ...prev,
                            passportIssueDate: date.toISOString().split("T")[0],
                          }));
                        }
                      }}
                      placeholder={t("IDS_ENTER_PASSPORT_ISSUE_DATE")}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="text-14-20 font-inter-500 lg:text-16-24">
                      {t("IDS_PASSPORT_ISSUE_EXPIRE")}{" "}
                      <span className="text-red-500">*</span>
                    </div>
                    <CustomDatePickerComponent
                      afterDate={dayjs().add(1, "day").toDate()}
                      value={
                        dataUser.passportIssueExpire
                          ? new Date(dataUser.passportIssueExpire)
                          : undefined
                      }
                      onChange={(date) => {
                        if (date) {
                          setDataUser((prev: ContractInfo) => ({
                            ...prev,
                            passportIssueExpire: date
                              .toISOString()
                              .split("T")[0],
                          }));
                        }
                      }}
                      placeholder={t("IDS_ENTER_PASSPORT_ISSUE_EXPIRE")}
                    />
                  </div>
                </>
              )}
              <div>
                <CustomInputTextComponent
                  label={t("IDS_PERMANENT_ADDRESS")}
                  attribute={"permanentAddress"}
                  dataAttribute={dataUser.permanentAddress}
                  setData={setDataUser}
                  data={dataUser}
                  setValidate={setValidate}
                  validate={validate}
                  placeholder={t("IDS_ENTER_PERMANENT_ADDRESS")}
                  isRequired
                  hiddenMsgError
                  maxLength={255}
                />
              </div>
              <div>
                <CustomInputTextComponent
                  label={t("IDS_PERMANENT_CONTRACT_ADDRESS")}
                  attribute={"contactAddress"}
                  dataAttribute={dataUser.contactAddress}
                  setData={setDataUser}
                  data={dataUser}
                  setValidate={setValidate}
                  validate={validate}
                  placeholder={t("IDS_ENTER_PERMANENT_CONTRACT_ADDRESS")}
                  isRequired
                  hiddenMsgError
                  maxLength={255}
                />
              </div>
              <div className="col-span-2">
                <CustomInputNumComponent
                  label={t("IDS_PERSONAL_TAX_CODE")}
                  attribute={"taxCode"}
                  dataAttribute={dataUser.taxCode}
                  setData={setDataUser}
                  data={dataUser}
                  setValidate={setValidate}
                  range={true}
                  validate={validate}
                  subLabel={
                    <span
                      className={`text-12-16 md:text-14-20 text-gray-5c5c5c font-inter-400 italic`}
                    >
                      {t("IDS_CCCD_SEARCH")}{" "}
                      <Link
                        href={"https://masothue.com"}
                        className="text-primary underline"
                        target="_blank"
                      >
                        https://masothue.com
                      </Link>
                    </span>
                  }
                  maxLength={14}
                  type="text"
                  placeholder={t("IDS_ENTER_PERSONAL_TAX_CODE")}
                  isRequired
                  hiddenMsgError
                />
              </div>
            </div>
          </div>
        </TitleComponent>
      </div>
      <div>
        <TitleComponent isCollapse={true} title={`2.${t("IDS_PAYMENT_INFO")}`}>
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-5">
              <div>
                <CustomInputTextComponent
                  label={t("IDS_ACCOUNT_NUMBER")}
                  attribute={"bankAccountNo"}
                  dataAttribute={dataUser.bankAccountNo}
                  setData={setDataUser}
                  data={dataUser}
                  setValidate={setValidate}
                  validate={validate}
                  placeholder={t("IDS_ENTER_ACCOUNT_NUMBER")}
                  isRequired
                  hiddenMsgError
                  maxLength={255}
                />
              </div>
              <div>
                <CustomInputTextComponent
                  label={t("IDS_BANK")}
                  attribute={"bankName"}
                  dataAttribute={dataUser.bankName}
                  setData={setDataUser}
                  data={dataUser}
                  setValidate={setValidate}
                  validate={validate}
                  placeholder={t("IDS_ENTER_BANK")}
                  isRequired
                  hiddenMsgError
                  maxLength={255}
                />
              </div>
              <div className="col-span-2">
                <CustomInputTextComponent
                  label={t("IDS_ACCOUNT_HOLDER")}
                  attribute={"bankAccountName"}
                  dataAttribute={dataUser.bankAccountName}
                  setData={setDataUser}
                  data={dataUser}
                  setValidate={setValidate}
                  validate={validate}
                  placeholder={t("IDS_ENTER_ACCOUNT_HOLDER")}
                  isRequired
                  hiddenMsgError
                  maxLength={255}
                />
              </div>
            </div>
          </div>
        </TitleComponent>
      </div>
      <div
        className={
          "flex flex-col md:flex-row gap-2 md:gap-4 justify-center pt-1 lg:pt-5"
        }
      >
        <div className="flex gap-2 md:gap-4">
          <ButtonCommon
            title={t("IDS_CANCEL")}
            size={"s"}
            disabled={false}
            variant="text"
            bgOnHover={"#059341"}
            buttonType={"primary-border"}
            onClick={goBack}
          />
        </div>
        <ButtonCommon
          title={t("IDS_SAVE_INFO")}
          size={"s"}
          disabled={isDisabled}
          bgOnHover={"#FD7D9E"}
          buttonType={isDisabled ? "gray" : "secondary"}
          onClick={handleSaveInfo}
        />
      </div>
    </div>
  );
};

export default EditContractInfo;
