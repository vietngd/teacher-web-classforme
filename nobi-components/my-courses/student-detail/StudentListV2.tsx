import { IconProgressStudent } from "@mfc/components/common/Icons";
import BasicButton from "@mfc/components/common/v3/BasicButton";
import SendMessageButton from "@mfc/nobi-components/chat/SendMessageButton";
import { Avatar } from "@mui/material";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/router";
import React from "react";

interface Props {
  title: string;
  items: any[];
  total: number;
  viewMoreLink?: string;
  currentPage?: number;
  pageSize?: number;
  hiddenLastClass?: boolean;
  handleChangePage?: (newPage: number) => void;
  emptyTitle?: string;
}

const StudentListV2: React.FC<Props> = ({
  title,
  items,
  total,
  viewMoreLink,
  currentPage,
  pageSize,
  handleChangePage,
  hiddenLastClass,
  emptyTitle,
}) => {
  const isEmpty = total === 0;
  const t = useTranslations();
  const router = useRouter();
  const totalPage =
    currentPage !== undefined && pageSize !== undefined
      ? Math.ceil(total / pageSize)
      : 1;
  const pathname = usePathname();
  const isMyCoursePage = pathname.includes("/my-courses/tutors");

  const renderStudentInfo = (item: any) => {
    const { user } = item;
    if (user) {
      const { name, avatar } = user;
      return (
        <div className={"flex items-center gap-[8px]"}>
          {avatar ? (
            <Avatar src={avatar} sx={{ width: 56, height: 56 }} />
          ) : (
            <Avatar
              sx={{
                bgcolor: "#FF5883",
                width: 56,
                height: 56,
              }}
              className="uppercase text-12-12"
            >
              {name?.substring(0, 1)}
            </Avatar>
          )}
          <div>
            <Link href={`/account/my-courses/student/${item?.user?.id}`}>
              <p
                className={
                  "font-inter-700 text-14-20 text-[#252EAE] mb-[4px] line-clamp-1 hover:underline"
                }
              >
                {name}
              </p>
            </Link>
            <div className="flex items-center gap-2">
              <span className="font-inter-400 text-14-20 text-neutral-45">
                {t("IDS_ID_STUDENT")}:
              </span>
              <p className="font-inter-500 text-14-20 text-black">{user.id}</p>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };
  return (
    <div className={"flex flex-col gap-3 font-inter-400 text-14-20 text-black"}>
      {Array.isArray(items) &&
        items.map((item, index) => {
          return (
            <React.Fragment key={item.id}>
              <div
                className={
                  "rounded-[8px] py-[10px] px-2 grid grid-cols-6 gap-[24px] border bg-white border-[#D1D1D1] w-full"
                }
              >
                <div className={" flex items-center gap-[8px] col-span-2"}>
                  {renderStudentInfo(item)}
                </div>

                {!hiddenLastClass ? (
                  <div className="col-span-2 flex flex-col gap-1 justify-center">
                    <p className="font-inter-400 text-14-20 text-neutral-45">
                      {t("IDS_LAST_CLASS")}:
                    </p>
                    <p className="font-inter-500 text-14-20 text-black">
                      {item.className}
                    </p>
                  </div>
                ) : (
                  <div className="col-span-2 flex flex-col gap-1 justify-center"></div>
                )}

                <div
                  className={"col-span-2 flex justify-end items-center gap-4"}
                >
                  <SendMessageButton uai={item.user.uai} />
                  <BasicButton
                    onClick={() => {
                      router.push(
                        `/account/my-courses/student/${item?.user?.id}`
                      );
                    }}
                    variant={"contained"}
                    size={"md"}
                    color={"primary"}
                    classes="text-14-20"
                    startIcon={<IconProgressStudent />}
                  >
                    {t("IDS_STUDENT_PROGRESS")}
                  </BasicButton>
                </div>
              </div>
            </React.Fragment>
          );
        })}
    </div>
  );
};

export default StudentListV2;
