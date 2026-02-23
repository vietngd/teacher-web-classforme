import CourseCardImage from "@mfc/assests/images/course_card.png";
import { isEmpty } from "@mfc/helpers/utils/common";
import clsx from "clsx";
import { useRouter } from "next/router";

const CourseItem = (props: any) => {
  const { item, pathname, disableMobile, classes, disable, id, isLast } = props;
  // const windowDimensions = useWindowDimensions()
  // const isMobile = windowDimensions.width < 768
  const teacher: any = item?.teachers?.[0];
  const router = useRouter();

  return (
    <div
      className={clsx("bg-white rounded-2xl sm:m-0 cursor-pointer", classes)}
      id={id}
      onClick={() => {
        if (!disable) {
          router.push({
            pathname: `${pathname ? pathname : "/account/digital-classes/"}${
              item.id
            }`,
          });
        }
      }}
    >
      <div className="w-full rounded-tl-[16px] rounded-tr-[16px]">
        <img
          src={item?.avatarUrl || CourseCardImage}
          className="w-full aspect-[2/1] rounded-tl-[16px] rounded-tr-[16px] object-cover"
        />
      </div>
      <div className="p-3 flex flex-col justify-between">
        <div className="flex flex-col gap-1">
          <div>
            <div
              className="text-14-20 text-[#1A222E] line-clamp-1 break-word font-inter-700 tracking-[0.2px]"
              title={item?.name}
            >
              {item?.name}
            </div>
          </div>
        </div>
        {/* <div className="flex items-center pt-2 w-full">
          <CourseActionsButton item={item} />
        </div> */}
      </div>
    </div>
  );
};

export default CourseItem;
