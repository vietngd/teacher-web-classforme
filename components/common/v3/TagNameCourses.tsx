import { isEmpty } from "@mfc/helpers/utils/common";
import clsx from "clsx";

const TagNameCourses = (props: any) => {
  const { tagName, isAbsolute, category } = props;

  const items = [category as string, tagName as string]
    ?.map((ele, index) => ({
      color: index == 0 ? "#4D67FF" : "#F43434",
      bg: index == 0 ? "#FFF" : "#FFF1F1",
      name: ele as string,
    }))
    ?.filter((el) => !isEmpty(el?.name));
  return (
    <div className={clsx(`${isAbsolute ? " absolute w-full" : ""} `)}>
      <div className="flex gap-2 justify-start pl-1">
        {items?.map((item: any, idx: number) => {
          return (
            <div
              className={`rounded-[4px] p-[4px] text-12-18 sm:text-14-18 tracking-[0.2px] font-inter-400 border`}
              style={{ background: item?.bg, color: item?.color, borderColor: item?.color }}
              key={idx}
            >
              {item?.name}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TagNameCourses;
