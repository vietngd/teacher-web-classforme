import BookBookmark from "@mfc/assests/icons/cources/BookBookmark.svg";
import BookmarkSimple from "@mfc/assests/icons/cources/BookmarkSimple.svg";
import CalendarBlank from "@mfc/assests/icons/cources/CalendarBlank.svg";
import Clock from "@mfc/assests/icons/cources/Clock.svg";
import Users from "@mfc/assests/icons/cources/Users.svg";
import Age from "@mfc/assests/icons/cources/age.png";
import ic_check_circle_green from "@mfc/assests/icons/cources/ic_check_circle_green.svg";

import { Avatar } from "@mui/material";
import clsx from "clsx";
import Image from "next/image";
import { useRouter } from "next/router";

const HeaderCourseDetail = (props: any) => {
  const { courseDetail } = props;
  const teacher = courseDetail?.teacher;
  const router = useRouter();
  const { tab } = router.query;

  const infoList = [
    {
      name: "Chủ đề",
      icon: BookBookmark,
      value: courseDetail?.categories?.map((el: any) => el?.name).join(", "),
      isShow: courseDetail?.categories?.length,
    },
    {
      name: "Số buổi",
      icon: BookmarkSimple,
      value: `${courseDetail?.lessons?.length} buổi/khoá`,
      isShow: courseDetail?.lessons?.length,
    },
    {
      name: "Thời gian học",
      icon: Clock,
      value: `${courseDetail?.durationInMinutes} phút/buổi`,
      isShow: courseDetail?.durationInMinutes,
    },
    {
      name: "Tần suất",
      icon: CalendarBlank,
      value: `${courseDetail?.lessonPerWeek} buổi/tuần`,
      isShow: courseDetail?.lessonPerWeek,
    },
    {
      name: "Số học viên",
      icon: Users,
      value: `${
        courseDetail?.pricings?.[0]?.minClassSize
          ? `Lớp ${courseDetail?.pricings?.[0]?.minClassSize}-${courseDetail?.pricings?.[0]?.maxClassSize} học viên`
          : `Lớp tối đa ${courseDetail?.pricings?.[0]?.maxClassSize}`
      }`,
      isShow: courseDetail?.pricings?.[0],
    },
    {
      name: "Độ tuổi",
      icon: Age,
      value: `${[courseDetail?.minAge, courseDetail?.maxAge].join("-")} tuổi`,
      isShow: courseDetail?.minAge || courseDetail?.maxAge,
    },
  ];

  return (
    <div className="bg-[#DDE9FF] pt-7 pb-10 w-full">
      <div className="w-full flex flex-col  container px-4 lg:px-8 mx-auto">
        <div className="text-20-28  text-[#1A222E] line-clamp-1 break-word font-inter-700 tracking-[0.2px]">
          {courseDetail?.name}
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className=" w-full flex justify-between gap-0 sm:gap-[26px] pt-3 xl:pt-4">
            <div className="flex-1 flex flex-col">
              {/* <div className={`flex items-center gap-2 flex-wrap`}>
                <div
                  className={clsx(
                    "flex items-center justify-center w-[52px] h-[52px] rounded-[50%]",
                    teacher?.isVerifiedTeacher ? "relative" : ""
                  )}
                >
                  {teacher?.avatar ? (
                    <Avatar
                      src={teacher?.avatar}
                      sx={{ width: 52, height: 52 }}
                      className={clsx(
                        "!w-full !h-full rounded-[50%]",
                        teacher?.isVerifiedTeacher
                          ? "border-[2px] border-[#059341] relative"
                          : ""
                      )}
                    />
                  ) : (
                    <Avatar
                      sx={{ bgcolor: "#252EAE", width: 52, height: 52 }}
                      className={clsx(
                        "!w-full !h-full rounded-[50%] uppercase text-40-56",
                        teacher?.isVerifiedTeacher
                          ? "border-[2px] border-[#059341] relative"
                          : ""
                      )}
                    >
                      {teacher?.name?.substring(0, 1)}
                    </Avatar>
                  )}
                  {teacher?.isVerifiedTeacher && (
                    <div className="absolute h-3 right-0 top-[-5px] sm:top-[2px] z-[1]">
                      <Image
                        src={ic_check_circle_green}
                        width={12}
                        height={12}
                        alt=""
                      />
                    </div>
                  )}
                </div>
                <div
                  className={`flex md:flex-row flex-col lg:items-center xl:my-2 gap-1 xl:gap-6`}
                >
                  <div
                    className="text-[#1A222E] text-16-24 font-inter-700 cursor-pointer"
                    onClick={() => {
                      router.push(`/teachers/${teacher.id}`);
                    }}
                  >
                    {teacher?.name}
                  </div>
                </div>
              </div> */}
              <div className="pt-3 flex flex-col gap-1 lg:gap-2">
                {infoList?.map((el: any, index: number) => {
                  if (el?.isShow) {
                    return (
                      <div key={index} className="flex gap-2 items-center">
                        <Image
                          alt=""
                          src={el.icon}
                          width={20}
                          height={20}
                          className="lg:w-6 lg:h-6"
                        />
                        <div className="text-14-20 md:text-16-24 font-inter-400 text-[#444444]">
                          {`${el?.name}:`}{" "}
                          <span className="text-[#1A222E]">{el?.value}</span>
                        </div>
                      </div>
                    );
                  }
                })}
              </div>
              <div className="flex items-center gap-3 pt-6">
                <button
                  onClick={() => {
                    router.push({
                      pathname: router.pathname,
                      query: { ...router.query, tab: "INTRODUCTION" },
                    });
                  }}
                  className={clsx(
                    "  px-4 h-10 py-2 rounded-[4px] font-inter-500 text-16-24",
                    tab === "INTRODUCTION" || !tab
                      ? "bg-[#4D67FF] text-white"
                      : "bg-white border border-[#4D67FF] text-[#4D67FF]"
                  )}
                >
                  Giới thiệu
                </button>
                <button
                  onClick={() => {
                    router.push({
                      pathname: router.pathname,
                      query: { ...router.query, tab: "SCHEDULE" },
                    });
                  }}
                  className={clsx(
                    " px-4 h-10 py-2 rounded-[4px] border  font-inter-500 text-16-24",
                    tab === "SCHEDULE"
                      ? "bg-[#4D67FF] text-white"
                      : "bg-white border border-[#4D67FF] text-[#4D67FF]"
                  )}
                >
                  Buổi học
                </button>
              </div>
            </div>
            <div className="max-w-[460px] hidden lg:block flex-1 relative">
              <div className="bg-white rounded-[20px] cursor-pointer p-3 lg:p-4 flex flex-col gap-2 md:gap-4">
                <div className="w-full rounded-xl aspect-[2/1] overflow-hidden">
                  <img
                    src={courseDetail?.avatarUrl}
                    className="md:w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderCourseDetail;
