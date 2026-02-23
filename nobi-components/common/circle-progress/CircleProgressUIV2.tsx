import { AlertCircle, IconCalendar } from "@mfc/components/common/Icons";
import { Avatar, AvatarGroup, CircularProgress, Tooltip } from "@mui/material";
import dayjs, { Dayjs } from "dayjs";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState } from "react";

interface CourseCardProps {
  index: number;
  data: any;
}
const CircleProgressUIV2 = ({ index, data }: CourseCardProps) => {
  const router = useRouter();
  const t = useTranslations();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handlePopoverOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <button
      onClick={() =>
        router.push({
          pathname: `/account/my-courses/${data?.id}`,
        })
      }
      key={index}
      className="bg-white rounded-lg border border-transparent hover:border-[#4D67FF] hover:[box-shadow:2px_2px_20px_0px_rgba(0,0,0,0.1)]"
    >
      <div className="flex relative gap-2 p-2 border-b border-gray-200">
        <div className="w-[90px] h-[60px] relative rounded-lg overflow-hidden">
          {data?.imageUrl ? (
            <Image
              src={data?.imageUrl}
              alt={data?.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gray-200" />
          )}
        </div>

        <div className="flex-1">
          <div
            aria-label={data?.name}
            title={data?.name}
            className="font-inter-700 text-14-20 text-left line-clamp-2 pr-5"
          >
            {data?.name}
          </div>
          <div className="flex items-center gap-1 mt-1 ">
            <IconCalendar width={12} height={12} color="#252EAE" />
            <p className="text-10-12 font-inter-500 text-primary">
              {data?.startDate && dayjs(data?.startDate).format("DD/MM/YYYY")} -{" "}
              {data?.endDate && dayjs(data?.endDate).format("DD/MM/YYYY")}
            </p>
          </div>
        </div>
      </div>
      <div className="p-2 flex justify-between items-center">
        {data?.students?.length > 0 ? (
          <div>
            {data?.students?.length === 1 ? (
              <div className="flex items-center gap-1">
                <Avatar
                  src={data?.students[0]?.avatar}
                  sx={{
                    width: 20,
                    height: 20,
                    fontSize: "10px",
                    bgcolor: !data?.students[0]?.avatar ? "#FFA726" : undefined,
                  }}
                >
                  {!data?.students[0]?.avatar &&
                    data?.students[0]?.name?.[0]?.toUpperCase()}
                </Avatar>
                <span
                  aria-label={data?.students[0]?.name}
                  title={data?.students[0]?.name}
                  className="text-12-16 font-inter-500 text-neutral-45 line-clamp-1 max-w-[200px]"
                >
                  {data?.students[0]?.name}
                </span>
              </div>
            ) : (
              <AvatarGroup
                spacing={5}
                max={6}
                sx={{
                  "& .MuiAvatar-root": { width: 20, height: 20 },
                  "& .MuiAvatarGroup-avatar": {
                    fontSize: "10px",
                    width: 20,
                    height: 20,
                  },
                }}
              >
                {data?.students?.map((student: any, index: number) => (
                  <div key={index}>
                    <Tooltip
                      title={student?.name}
                      placement="bottom"
                      arrow
                      componentsProps={{
                        tooltip: {
                          sx: {
                            bgcolor: "white",
                            color: "black",
                            "& .MuiTooltip-arrow": {
                              color: "white",
                            },
                          },
                        },
                      }}
                    >
                      <Avatar
                        src={student?.avatar}
                        sx={{
                          bgcolor: !student?.avatar ? "#FFA726" : undefined,
                          fontSize: "10px",
                        }}
                      >
                        {!student?.avatar && student?.name?.[0]?.toUpperCase()}
                      </Avatar>
                    </Tooltip>
                  </div>
                ))}
              </AvatarGroup>
            )}
          </div>
        ) : (
          <div></div>
        )}
        <div className="flex items-center gap-1">
          <span className="text-12-16 font-inter-500 text-neutral-45">
            {data?.progress?.current || 0}/{data?.progress?.total || 0}{" "}
            <span className="text-10-12 font-inter-500 text-[#B0B0B0]">
              {t("IDS_LESSON")}
            </span>
          </span>
          <div className="relative w-5 h-5">
            <CircularProgress
              variant="determinate"
              value={
                (data?.progress?.current / data?.progress?.total) * 100 || 0
              }
              size={20}
              color="success"
              thickness={10}
              sx={{
                color: "#05B555",
                "& .MuiCircularProgress-track": {
                  stroke: "black",
                },
                borderRadius: "100%",
                boxShadow: "inset 0 0 0px 5px #D1D1D1",
                backgroundColor: "transparent",
              }}
            />
          </div>
        </div>
      </div>
    </button>
  );
};

export default CircleProgressUIV2;
