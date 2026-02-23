import * as React from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import { useTranslations } from 'next-intl';

interface CircleProgressChart {
  title: string,
  progress: number,
  colorProgress: string,
  colorTitle: string,
  status?: string,
  isPdf: boolean
}

export default function CircularWithValueLabel({ title, progress, status = "Hoàn thành", colorProgress, isPdf }: CircleProgressChart) {
  const t = useTranslations()
  const statusLabel = status === "Hoàn thành" ? "IDS_COMPLETE" : status
  return (
    <div className={`flex flex-col justify-between items-center gap-3`}>
      <p style={{ color: colorProgress }} className={`font-inter-700 md:text-16-24 text-14-20 text-center flex-1 ${isPdf && "text-16-24"}`}>{title}</p>
      <div className={`relative h-[120px] w-[120px] md:h-[160px] md:w-[160px] ${isPdf && "h-[160px] w-[160px]"}`}>
        <CircularProgress
          sx={{ color: "#B0B0B0", position: "absolute", }}
          variant="determinate"
          value={100}
          size={"100%"}
          thickness={5}
        />

        <CircularProgress
          sx={{
            color: colorProgress, position: "absolute", zIndex: "1", borderRadius: "50%",
            '& .MuiCircularProgress-circle': {
              strokeLinecap: 'round',
            },
            '& .MuiCircularProgress-circleStatic': {
              strokeLinecap: 'round',
            },
          }}
          variant="determinate"
          value={progress}
          size={"100%"}
          thickness={5}
        />
        <Box
          sx={{
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column'
          }}
        >
          <p className="text-[#000000] font-inter-400 md:text-16-24 text-12-16 uppercase">{t(statusLabel)}</p>
          <p className="font-inter-700 md:text-16-24 text-12-16 text-[#252EAE]">{progress}%</p>
        </Box>

      </div>
    </div>)
}