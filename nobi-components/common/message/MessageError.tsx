import React from "react";

interface MassageProps {
  isError: boolean;
  message: string;
  textSize?: string;
  textColor?: string;
}

export const MessageError = (props: MassageProps) => {
  const { isError, message, textSize = "text-14-20", textColor = "text-red-error" } = props;
  if (isError && message && message.length) {
    return <div className={`font-inter-400 ${textColor} ${textSize}`}>{message}</div>
  }
  return null;
};