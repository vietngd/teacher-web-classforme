import IcStar from "@mfc/assests/icons/chat/ic_star.svg";
import {
  MY_TEACHER_REVIEWS_STATUS_FM,
  MY_TEACHER_REVIEWS_TYPE,
  RATE_LIST,
} from "@mfc/helpers/constants/constants";
import { Menu } from "@mui/material";
import Image from "next/image";
import { useState } from "react";
import InputSearch from "../table/InputSearch";
import { useRouter } from "next/router";
import { isEmpty } from "@mfc/helpers/utils/common";
// import { FilterTime } from "@mfc/nobi-components/common/filter/FilterTime";
import { FilterTimeReviews } from "@mfc/nobi-components/common/filter/FilterTimeReviews";
import { useTranslations } from "next-intl";

interface Props {
  value: any;
  setValue: any;
  resetValue: any;
}
const SearchReviews = ({ value, setValue, resetValue }: Props) => {
  const t = useTranslations();
  const router = useRouter();
  const { status } = router?.query;
  const [anchors, setAnchors] = useState<any>({});
  const handleClick = (id: string) => (event: any) => {
    setAnchors((prev: any) => ({
      ...prev,
      [id]: prev[id] ? null : event.currentTarget,
    }));
  };

  const handleClose = (id: string) => {
    setAnchors((prev: any) => ({
      ...prev,
      [id]: null,
    }));
  };

  return (
    <div className={"flex gap-2 flex-row items-center justify-end"}>
      <InputSearch
        fullWidth
        value={value?.term}
        setTerm={(value: string) => {
          setValue((before: any) => ({
            ...before,
            term: value,
          }));
        }}
        placeholder={t("IDS_SEARCH")}
      />
      <div className="hidden sm:block">
        <div
          onClick={handleClick("menu1")}
          className="flex cursor-pointer items-center justify-between w-full gap-6 h-10 rounded bg-[#ECF3FF] px-4 border-[#C2D7FF] border"
        >
          <div className="text-primary font-inter-500">
            {value?.star ? (
              <div className="flex gap-[2px]">
                {Array.from({ length: value?.star }, (_, index) => (
                  <Image src={IcStar.src} alt="" width={14} height={14} />
                ))}
              </div>
            ) : (
              <>{t("IDS_POINTS")}</>
            )}
          </div>
          <svg
            width="12"
            height="7"
            viewBox="0 0 12 7"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.4624 0.806253C11.4241 0.715252 11.3598 0.63761 11.2775 0.58311C11.1952 0.528611 11.0986 0.499694 10.9999 0.500002H0.999854C0.901141 0.499694 0.804546 0.528611 0.722241 0.58311C0.639936 0.63761 0.575605 0.715252 0.537354 0.806253C0.501331 0.898608 0.492193 0.999275 0.510995 1.09661C0.529798 1.19394 0.575774 1.28396 0.643604 1.35625L5.6436 6.35625C5.73917 6.44866 5.86691 6.50032 5.99985 6.50032C6.1328 6.50032 6.26053 6.44866 6.3561 6.35625L11.3561 1.35625C11.4239 1.28396 11.4699 1.19394 11.4887 1.09661C11.5075 0.999275 11.4984 0.898608 11.4624 0.806253Z"
              fill="#252EAE"
            />
          </svg>
        </div>
        <Menu
          id="basic-menu"
          anchorEl={anchors["menu1"]}
          open={Boolean(anchors["menu1"])}
          onClose={() => {
            handleClose("menu1");
          }}
          slotProps={{
            paper: {
              elevation: 1,
              className: "w-full sm:w-[128px] py-0 border border-[#DDE9FF]",
              sx: {
                "& .MuiMenu-list": {
                  padding: 0,
                },
              },
            },
          }}
        >
          {[...RATE_LIST].map((el: any) => {
            return (
              <div
                key={el?.id}
                onClick={() => {
                  handleClose("menu1");
                  setValue((before: any) => ({
                    ...before,
                    star: el?.id,
                  }));
                }}
                className="h-8 text-14-18 px-4 cursor-pointer flex items-center hover:bg-[#ECF3FF]"
              >
                <div className="flex gap-1">
                  {Array.from({ length: el?.id }, (_, index) => (
                    <Image src={IcStar.src} alt="" width={16} height={16} />
                  ))}
                </div>
              </div>
            );
          })}
        </Menu>
      </div>
      {/* {isEmpty(status) && (
        <div className="hidden sm:block">
          <div
            onClick={handleClick("menu2")}
            className="flex cursor-pointer items-center justify-between w-full gap-6 h-10 rounded bg-[#ECF3FF]  px-4 border-[#C2D7FF] border"
          >
            <div className="text-primary font-inter-500">
              {value?.status ? (
                <div>
                  {t(`${MY_TEACHER_REVIEWS_STATUS_FM?.find((el) => el.id == value?.status)?.name}`)}
                </div>
              ) : (
                <>{t('IDS_STATUS')}</>
              )}
            </div>
            <svg
              width="12"
              height="7"
              viewBox="0 0 12 7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.4624 0.806253C11.4241 0.715252 11.3598 0.63761 11.2775 0.58311C11.1952 0.528611 11.0986 0.499694 10.9999 0.500002H0.999854C0.901141 0.499694 0.804546 0.528611 0.722241 0.58311C0.639936 0.63761 0.575605 0.715252 0.537354 0.806253C0.501331 0.898608 0.492193 0.999275 0.510995 1.09661C0.529798 1.19394 0.575774 1.28396 0.643604 1.35625L5.6436 6.35625C5.73917 6.44866 5.86691 6.50032 5.99985 6.50032C6.1328 6.50032 6.26053 6.44866 6.3561 6.35625L11.3561 1.35625C11.4239 1.28396 11.4699 1.19394 11.4887 1.09661C11.5075 0.999275 11.4984 0.898608 11.4624 0.806253Z"
                fill="#252EAE"
              />
            </svg>
          </div>
          <Menu
            id="basic-menu"
            anchorEl={anchors["menu2"]}
            open={Boolean(anchors["menu2"])}
            onClose={() => {
              handleClose("menu2");
            }}
            slotProps={{
              paper: {
                elevation: 1,
                className: "w-full sm:w-[147px] py-0 border border-[#DDE9FF]",
                sx: {
                  "& .MuiMenu-list": {
                    padding: 0,
                  },
                },
              },
            }}
          >
            {MY_TEACHER_REVIEWS_STATUS_FM.map((el: any) => {
              return (
                <div
                  key={el?.id}
                  onClick={() => {
                    handleClose("menu2");
                    setValue((before: any) => ({
                      ...before,
                      status: el?.id,
                    }));
                  }}
                  className={`h-9 text-14-18 pl-4 p-3 cursor-pointer flex items-center hover:text-primary hover:bg-[#ECF3FF] ${value?.status == el.id
                    ? "font-inter-500 text-primary bg-[#ECF3FF]"
                    : "font-inter-400"
                    }`}
                >
                  <div>{t(`${el?.name}`)} </div>
                </div>
              );
            })}
          </Menu>
        </div>
      )} */}
      <div className="hidden sm:block">
        <FilterTimeReviews
          title={t("IDS_REVIEW_DATE")}
          timeRange={value}
          setTimeRange={setValue}
        />
      </div>
      {/* <div className="hidden sm:block">
        <div
          onClick={handleClick("menu3")}
          className="flex cursor-pointer items-center justify-between w-full gap-6 h-10 rounded bg-[#ECF3FF]  px-4 border-[#C2D7FF] border"
        >
          <div className="text-primary font-inter-500">
            {value?.types ? (
              <div>
                {t(`${MY_TEACHER_REVIEWS_TYPE?.find((el) => el.id == value?.types)?.name}`)}
              </div>
            ) : (
              <>{t('IDS_REVIEW_TYPE')}</>
            )}
          </div>
          <svg
            width="12"
            height="7"
            viewBox="0 0 12 7"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.4624 0.806253C11.4241 0.715252 11.3598 0.63761 11.2775 0.58311C11.1952 0.528611 11.0986 0.499694 10.9999 0.500002H0.999854C0.901141 0.499694 0.804546 0.528611 0.722241 0.58311C0.639936 0.63761 0.575605 0.715252 0.537354 0.806253C0.501331 0.898608 0.492193 0.999275 0.510995 1.09661C0.529798 1.19394 0.575774 1.28396 0.643604 1.35625L5.6436 6.35625C5.73917 6.44866 5.86691 6.50032 5.99985 6.50032C6.1328 6.50032 6.26053 6.44866 6.3561 6.35625L11.3561 1.35625C11.4239 1.28396 11.4699 1.19394 11.4887 1.09661C11.5075 0.999275 11.4984 0.898608 11.4624 0.806253Z"
              fill="#252EAE"
            />
          </svg>
        </div>
        <Menu
          id="basic-menu"
          anchorEl={anchors["menu3"]}
          open={Boolean(anchors["menu3"])}
          onClose={() => {
            handleClose("menu3");
          }}
          slotProps={{
            paper: {
              elevation: 1,
              className: "w-full sm:w-[174px] py-0 border border-[#DDE9FF]",
              sx: {
                "& .MuiMenu-list": {
                  padding: 0,
                },
              },
            },
          }}
        >
          {MY_TEACHER_REVIEWS_TYPE.map((el: any) => {
            return (
              <div
                key={el?.id}
                onClick={() => {
                  handleClose("menu3");
                  setValue((before: any) => ({
                    ...before,
                    types: el?.id,
                  }));
                }}
                className={`h-9 text-14-18 pl-4 p-3 cursor-pointer flex items-center hover:text-primary hover:bg-[#ECF3FF] ${value?.types == el.id
                  ? "font-inter-500 text-primary bg-[#ECF3FF]"
                  : "font-inter-400"
                  }`}
              >
                <div>{t(`${el?.name}`)} </div>
              </div>
            );
          })}
        </Menu>
      </div> */}
      <button
        onClick={resetValue}
        className="text-[#EC3A39] font-inter-500 text-16-24 hidden sm:block"
      >
        {t("IDS_CLEAR_FILTERS")}
      </button>
    </div>
  );
};

export default SearchReviews;
