import CustomCheckbox from "@mfc/nobi-components/common/CustomCheckbox";
import { WEEKDAYS_CONSTANT } from "@mfc/helpers/constants/constants";
import IcCopyRed from "@mfc/assests/icons/IcCopyRed.svg";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import clsx from "clsx";
import { useTranslations } from "next-intl";

interface Props {
  clickCurrent: string;
  dailyFreeTime: any;
  setDailyFreeTime: Function;
}

export function CopyDailyFreeTimeComponent(props: Props) {
  const { clickCurrent, dailyFreeTime, setDailyFreeTime } = props;
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [listChecked, setListChecked] = useState<Array<any>>([]);
  const ref: any = useRef(null);
  const t = useTranslations()
  const onClickOutside = (event: { target: any; }) => {
    if (ref.current && !ref.current.contains(event.target)) {
      setIsOpen(false);
      setListChecked([]);
    }
  };

  useEffect(() => {
    // Bind the event listener
    document.addEventListener("click", onClickOutside);
    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener("click", onClickOutside);
    };
  }, [ref]);

  const onClickCheckbox = (record: any, list: Array<any>) => {
    let arr = [...listChecked];
    if (record.code == "all") {
      if (listChecked.length == list.length) {
        arr = [];
      } else {
        arr = [...list.map(it => it.code)];
      }
      setListChecked(arr);
      return;
    }
    let findIdx = arr.findIndex((it: any) => it === record.code);
    if (findIdx >= 0) {
      arr.splice(findIdx, 1);
    } else {
      arr = [...arr, record.code];
    }
    setListChecked(arr);
  };

  const onClickCopy = () => {
    if (listChecked && listChecked.length) {

      listChecked.map(it => {
        dailyFreeTime[it] = [...(dailyFreeTime[clickCurrent] || [])];
      });
    }
    setIsOpen(false);

    setDailyFreeTime({ ...dailyFreeTime })
  };
  return (
    <div ref={ref} className="flex flex-1 gap-1  relative">
      <div className="flex gap-1 cursor-pointer"
        onClick={() => {
          setIsOpen(!isOpen);
          setListChecked([]);
        }}>
        <Image src={IcCopyRed.src} alt=""
          width={20} height={20} className=""
        />
        <div className="underline"

        >{t("IDS_COPY")}
        </div>
      </div>
      {
        isOpen ?
          <div className="absolute top-[100%] min-w-[214px] bg-white rounded text-black z-[40] ">
            <div className="flex p-3 flex-col gap-2 shadow-lg rounded overflow-auto">
              <p className="text-14-20 lg:text-16-24 font-inter-700">{t("IDS_APPLY_TO")} </p>
              <div className="flex flex-col">
                {
                  ([{
                    label: t("IDS_SELECT_ALL"),
                    code: "all"
                  }, ...(WEEKDAYS_CONSTANT.map(v => ({ ...v, label: t(v.label) })))] || []).map((it, idx) => {
                    let check = it.code == "all" ?
                      listChecked.length == WEEKDAYS_CONSTANT.length - 1
                      :
                      (listChecked || []).some(fi => fi === it.code);

                    if (clickCurrent == it.code) {
                      return (
                        <div className={"p-1 bg-blue-100"}>
                          <CustomCheckbox
                            alignItems="center"
                            key={idx}
                            label={
                              <div className="text-14-20 min-w-[80px] font-inter-500 text-primary m-auto">
                                {it.label}
                              </div>
                            }
                            onClickCheckBox={(el: any) => {
                            }}
                            checkbox={true}
                          />
                        </div>
                      );
                    }
                    return (
                      <div className={"p-1"}>
                        <CustomCheckbox
                          alignItems="center"
                          key={idx}
                          label={
                            <div className={clsx(
                              check ? "font-inter-500 text-primary" : "font-inter-400 text-black",
                              "text-14-20 min-w-[80px] m-auto"
                            )}>
                              {it.label}
                            </div>
                          }
                          onClickCheckBox={(el: any) => {
                            let arr = WEEKDAYS_CONSTANT.map(v => ({ ...v, label: t(v.label) }));
                            let find = arr.findIndex((it: any) => it.code === clickCurrent);
                            find > -1 && arr.splice(find, 1);
                            onClickCheckbox(it, arr)
                          }}
                          checkbox={check}
                        />
                      </div>
                    );

                  })
                }

              </div>
              <ButtonCommon
                title={t("IDS_APPLY")}
                size={"s"}
                disabled={false}
                bgOnHover={"#FD7D9E"}
                buttonType={"secondary"}
                onClick={onClickCopy}
              />
            </div>
          </div>
          :
          null
      }
    </div>

  )
}
