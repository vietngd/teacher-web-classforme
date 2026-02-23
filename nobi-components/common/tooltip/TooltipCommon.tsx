import { checkToday } from "@mfc/helpers/utils/calendar";
import * as React from "react";

export function TooltipCommon({
  lesson,
  fontBold = 'font-inter-500',
}: {
  lesson: any;
  fontBold?: string;
}) {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const [isOverflowing, setIsOverflowing] = React.useState(false);
  const element = ref.current;
  const [show, setShow] = React.useState(false);
  const dateFrom = new Date(lesson?.startAt);
  const isToday = checkToday(dateFrom);

  React.useEffect(() => {
    if (!ref.current) return;
    const element = ref.current;
    setIsOverflowing(element.scrollHeight > element.clientHeight);
    const handleResize = () => {
      setIsOverflowing(element.scrollHeight > element.clientHeight);
    };

    // Add event listener for the resize event
    window.addEventListener("resize", handleResize);

    // Cleanup: Remove the event listener when the component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const handleMouseEnter = () => {
    isOverflowing && setShow(true);
  };
  const handleMouseLeave = () => {
    isOverflowing && setShow(false);
  };
  return (
    <div className="overflow-hidden">
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        ref={ref}
        className="z-0 one-line-text"
      >
        <div
          className={`z-0 text-black text-16-24 ${fontBold}`}
        >
          {lesson?.name}
        </div>
      </div>
      <div className="bg-transparent absolute z-50">
        {show && (
          <div className="bg-blue-100 rounded-lg p-[10px]">{lesson.name}</div>
        )}
      </div>
    </div>
  );
}