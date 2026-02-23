import { Pagination } from "@mui/material";
import useWindowDimensions from "@mfc/helpers/hooks/useWindowDimensions";
import { useTranslations } from "next-intl";

interface Props {
  totalPage?: number;
  currentPage?: number;
  handleChangePage?: Function;
  totalData?: number;
  padding?: string;
  pageSize?: number;
  cancelScroll?: boolean;
}

const CustomPagination = ({
  totalPage = 1,
  currentPage = 1,
  handleChangePage,
  totalData = 1,
  padding,
  pageSize = 10,
  cancelScroll,
}: Props) => {
  const windowDimensions = useWindowDimensions();
  const t = useTranslations();
  const isMobile = windowDimensions.width < 768;
  const begin = (currentPage - 1) * pageSize + 1;
  const end = currentPage == totalPage ? totalData : currentPage * pageSize;
  return (
    <div className="flex flex-row justify-center md:justify-between items-center">
      <div className="hidden md:block text-14-20 font-inter-400 text-[#374151]">
        {/* {t("IDS_VIEWING")} {begin} {t("IDS_TO")} {end} {t("IDS_IN")} */}
        {t("IDS_VIEWING")} {begin}/{end},
        <span className="font-inter-500">&nbsp;{totalData}</span>
        &nbsp;{t("IDS_RESULTS")}
      </div>
      <Pagination
        sx={{
          "& .MuiPagination-ul .ChildSelector": {
            borderTopLeftRadius: "6px",
            borderBottomLeftRadius: "6px",
          },
          "& .MuiPaginationItem-root": {
            color: "#6D6D6D",
            background: "#fff",
            border: "1px solid #D1D1D1",
            margin: "0",
            borderRadius: "0",
            padding: padding,
            width: isMobile
              ? padding
                ? "auto !important"
                : "38px !important"
              : "44px !important",
            height: isMobile ? "30px !important" : "38px !important",
          },
          "& .Mui-selected": {
            color: "#252EAE",
            background: "#ECF3FF !important",
            border: "1px solid #252EAE",
          },
          "& .MuiPaginationItem-ellipsis": {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: padding,
            width: isMobile
              ? padding
                ? "auto !important"
                : "38px !important"
              : "44px !important",
            height: isMobile ? "30px !important" : "38px !important",
          },
        }}
        count={totalPage}
        page={currentPage}
        siblingCount={1}
        boundaryCount={1}
        onChange={(_, newPage) => {
          if (handleChangePage) handleChangePage(newPage);
          if (!cancelScroll) {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      />
    </div>
  );
};

export default CustomPagination;
