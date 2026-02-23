import useWindowDimensions from "@mfc/helpers/hooks/useWindowDimensions";
import { isEmpty } from "@mfc/helpers/utils/common";
import { usePagination } from "@mui/lab";
import clsx from "clsx";

interface PageProps {
  className?: string;
  count: number;
  page: number;
  size?: number;
  listSize?: Array<number>;
  handleChangePage?: any;
  handleChangeSize?: any;
  center?: boolean;
}

const Pagination = ({
  className,
  count,
  page,
  center,
  size,
  listSize,
  handleChangePage,
  handleChangeSize,
}: PageProps) => {
  const windowDimensions = useWindowDimensions();
  const isMobile = windowDimensions.width < 768;
  const { items } = usePagination({
    count: count,
    page: page + 1,
    onChange(event, page) {
      if (page != 0 && page <= count) {
        handleChangePage(page - 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
  });

  if (isEmpty(count) || count < 2) {
    return <></>;
  }

  return (
    <div className={clsx("flex items-center gap-[8px] p-2 justify-center", className ? className : "")}>
      <nav>
        <div className="flex list-none gap-2 items-center">
          {items.map(({ page, type, selected, disabled, ...item }, index) => {
            const disable = page === 0 || page == count;
            let children = null;
            if (type === "start-ellipsis" || type === "end-ellipsis") {
              children = "…";
            } else if (type === "page") {
              children = (
                <button
                  type="button"
                  className={`${selected ? "border-none bg-blue-400 text-white" : "border border-blue-400 bg-white text-primary"
                    } flex cursor-pointer items-center justify-center w-8 sm:w-[40px] rounded-[4px] sm:rounded-[8px] h-8 sm:h-[40px] text-14-20 sm:text-16-24 font-inter-700 `}
                  {...item}
                >
                  {page}
                </button>
              );
            } else {
              children = (
                <div
                  {...item}
                  className={`cursor-pointer gap-4 flex items-center justify-center px-1 sm:px-2 h-10 ml-0 ${disabled ? "!cursor-not-allowed" : ""
                    }`}
                >
                  {type == "previous" && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="18" viewBox="0 0 10 18" fill="none">
                      <path
                        d="M8.5 16.5L1 9L8.5 1.5"
                        stroke="#7593FF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {/* <span className="font-inter-400 text-16-24 text-primary hidden sm:block">
                    {type == "previous" ? "Trước" : "Sau"}
                  </span> */}
                  {type != "previous" && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="18" viewBox="0 0 10 18" fill="none">
                      <path
                        d="M1.5 1.5L9 9L1.5 16.5"
                        stroke="#7593FF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
              );
            }
            return <li key={index}>{children}</li>;
          })}
        </div>
      </nav>
    </div>
  );
};

export default Pagination;
