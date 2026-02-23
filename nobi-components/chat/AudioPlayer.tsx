/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

interface PageProps {
  file: any;
}

const AudioPlayer = ({ file }: PageProps) => {
  const t = useTranslations();
  const [isShowPlayIcon, setShowPlayIcon] = useState<boolean>(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleEndAudio = () => {
    if (audioRef.current) {
      audioRef.current?.pause();
    }
    setShowPlayIcon(true);
  };

  const handlePlayAudio = (e: any) => {
    if (audioRef.current) {
      audioRef.current?.play();
    }
    setShowPlayIcon(false);
    e.stopPropagation();
  };
  const handlePauseAudio = (e: any) => {
    if (audioRef.current) {
      audioRef.current?.pause();
    }
    setShowPlayIcon(true);
    e.stopPropagation();
  };
  useEffect(() => {
    document.addEventListener("visibilitychange", handleEndAudio);
    return () => {
      handleEndAudio();
      document.removeEventListener("visibilitychange", handleEndAudio);
    };
  }, []);
  return (
    <div className="flex items-center justify-center gap-2">
      {isShowPlayIcon ? (
        <Image
          src="https://storage.googleapis.com/mfc-public/icons/chat-sdk/ic_play_audio.svg"
          width={24} height={24}
          className="cursor-pointer w-[24px] h-[24px]"
          alt=""
          onClick={handlePlayAudio}
        />
      ) : (
        <Image
          src="https://storage.googleapis.com/mfc-public/icons/chat-sdk/ic_pause_audio.svg"
          alt=""
          width={24} height={24}
          className="cursor-pointer w-[24px] h-[24px]"
          onClick={handlePauseAudio}
          id="pause_audio_btn"
        />
      )}
      <audio className="hide" ref={audioRef} controls>
        <source src={file?.url} type={file?.type} />
      </audio>
      <Image
        src="https://storage.googleapis.com/mfc-public/icons/chat-sdk/audio_playing.svg"
        width={120}
        height={32}
        className="cursor-pointer w-[120px] h-[32px]"
        alt=""
      />
    </div>
  );
};

export default AudioPlayer;
