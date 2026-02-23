import {
  getDetailContract,
  updateDetailContract,
} from "@mfc/helpers/api/myPayments";
import { isEmpty } from "@mfc/helpers/utils/common";
import { setToast } from "@mfc/redux/slices/common";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import EditContractInfo from "./EditContractInfo";
import ContractInfoDetail from "./ContractInfoDetail";

const ContractInfo = () => {
  const [dataUser, setDataUser] = useState<any>({});
  const [validate, setValidate] = useState<any>({});
  const [isEdit, setIsEdit] = useState(false);
  const dispatch = useDispatch();
  const getDetailTeacherContact = async () => {
    try {
      const res = await getDetailContract();
      if (res?.data?.data) {
        setDataUser({
          ...res?.data?.data,
          paperType: res?.data?.data?.paperType || "ID",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSaveInfo = async () => {
    const data = {
      ...dataUser,
      issueDate: dayjs(dataUser?.issueDate).format("YYYY-MM-DD"),
    };
    try {
      const res = await updateDetailContract(data);
      getDetailTeacherContact();
      dispatch(
        setToast({
          message: "Cập nhật thông tin thành công",
          type: "success",
          show: true,
        })
      );
      handleEditInfo(false);
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message || "Có lỗi xảy ra",
          type: "error",
          show: true,
        })
      );
    }
  };

  const handleEditInfo = (value: boolean) => {
    setIsEdit(value);
  };

  const isDisabled = () => {
    if (dataUser?.paperType === "ID") {
      return (
        isEmpty(dataUser?.identificationNo) ||
        isEmpty(dataUser?.identifications) ||
        isEmpty(dataUser?.issueDate) ||
        isEmpty(dataUser?.issueAddress) ||
        isEmpty(dataUser?.permanentAddress) ||
        isEmpty(dataUser?.contactAddress) ||
        isEmpty(dataUser?.taxCode) ||
        isEmpty(dataUser?.bankAccountNo) ||
        isEmpty(dataUser?.bankName) ||
        isEmpty(dataUser?.bankAccountName)
      );
    } else if (dataUser?.paperType === "PASSPORT") {
      return (
        isEmpty(dataUser?.passportNo) ||
        isEmpty(dataUser?.passportIssueDate) ||
        isEmpty(dataUser?.passportIssueAddress) ||
        isEmpty(dataUser?.passportIssueExpire) ||
        isEmpty(dataUser?.passports) ||
        isEmpty(dataUser?.permanentAddress) ||
        isEmpty(dataUser?.contactAddress) ||
        isEmpty(dataUser?.taxCode) ||
        isEmpty(dataUser?.bankAccountNo) ||
        isEmpty(dataUser?.bankName) ||
        isEmpty(dataUser?.bankAccountName)
      );
    }
    return true;
  };

  useEffect(() => {
    getDetailTeacherContact();
  }, []);

  return (
    <div className="bg-white rounded-lg p-2 md:p-5">
      {isEdit ? (
        <EditContractInfo
          isDisabled={isDisabled()}
          dataUser={dataUser}
          setDataUser={setDataUser}
          validate={validate}
          goBack={() => {
            setIsEdit(false);
            getDetailTeacherContact();
          }}
          setValidate={setValidate}
          handleSaveInfo={handleSaveInfo}
        />
      ) : (
        <ContractInfoDetail
          dataUser={dataUser}
          handleEditInfo={handleEditInfo}
        />
      )}
    </div>
  );
};
export default ContractInfo;
