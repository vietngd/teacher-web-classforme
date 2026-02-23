import * as React from "react";

export interface ITagCommonProps {
  bgColor: string;
  text: string;
  textColor: string;
}

export function TagCommon({ bgColor, text, textColor }: ITagCommonProps) {
  return (
    <div
      className={`inline-flex p-1 items-start rounded ${bgColor} ${textColor}`}
    >
      <span className="font-inter-500 text-12-16">{text}</span>
    </div>
  );
}
