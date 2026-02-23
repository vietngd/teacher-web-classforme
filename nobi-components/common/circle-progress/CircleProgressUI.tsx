import * as React from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";

interface CircleProgressProps {
  id: number;
  title: string;
  progress: number;
  colorProgress: string;
  status?: string;
  type?: string;
  onCallBack: Function;
}

export default function CircleProgressUI({
  id,
  title,
  progress,
  status,
  colorProgress,
  onCallBack,
}: CircleProgressProps) {
  const router = useRouter();
  const t = useTranslations();
  return (
    <div
      className={`flex flex-col justify-between items-center gap-3 cursor-pointer`}
      onClick={() => {
        onCallBack();
      }}
    >
      <p
        style={{ color: colorProgress }}
        className={`font-inter-700 md:text-16-24 text-12-16 text-center flex-1 cursor-pointer`}
      >
        {title}
      </p>
      <div className={`relative w-[110px] h-[110px] md:h-[160px] md:w-[160px]`}>
        <CircularProgress
          sx={{ color: "#B0B0B0", position: "absolute" }}
          variant="determinate"
          value={100}
          thickness={5}
          size={"100%"}
        />

        <CircularProgress
          sx={{
            color: colorProgress,
            position: "absolute",
            zIndex: "1",
            borderRadius: "50%",
            "& .MuiCircularProgress-circle": {
              strokeLinecap: "round",
            },
            "& .MuiCircularProgress-circleStatic": {
              strokeLinecap: "round",
            },
          }}
          variant="determinate"
          value={progress}
          thickness={5}
          size={"100%"}
        />

        <Box
          sx={{
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            position: "absolute",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <p className="text-[#000000] font-inter-400 md:text-16-24 text-12-16">
            {(status || t("IDS_COMPLETE"))?.toUpperCase()}
          </p>
          <p className="font-inter-700 md:text-16-24 text-12-16 text-[#252EAE]">
            {progress}%
          </p>
        </Box>
      </div>
    </div>
  );
}
