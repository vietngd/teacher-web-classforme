import React from "react";

interface InfoLineItemProps {
  label?: string;
  content?: string;
}

export const PaymentInfoLineItem = ({ label, content }: InfoLineItemProps) => {
  return (
    <div className="flex flex-col md:flex-row gap-1 md:gap-5">
      <div className={"label w-[180px] md:text-16-24 text-14-20 font-inter-500"}>
        {label}
      </div>
      <div className={"flex flex-1 justify-start md:text-16-24 text-14-20 font-inter-400"}>
        {content}
      </div>
    </div>
  )
}