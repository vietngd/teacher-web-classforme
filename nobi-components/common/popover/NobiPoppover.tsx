import clsx from "clsx";
import { useEffect, useState } from "react";
export const MyPoppover = ({
  label,
  content,
  position,
}: {
  label: any;
  content: any;
  position?: any;
}) => {
  const [show, setShow] = useState(false);
  const [showCoordinates, setShowCoordinates] = useState(false);
  const [myPosition, setMyPosition] = useState("");
  const [coordinates, setCoordinates] = useState({ x: 0, y: 0 });
  const handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>) => {
    const mouseX = event.clientX;
    const mouseY = event.clientY;
    setShow(true);
    setCoordinates({ x: mouseX, y: mouseY });
    setShowCoordinates(true);
  };
  const handleMouseLeave = () => {
    setShowCoordinates(false);
    setShow(false);
    setMyPosition("");
  };
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;
  useEffect(() => {
    let position = "";
    if (showCoordinates) {
      if (coordinates.x > screenWidth / 2) {
        position += "right-0";
      } else {
        position += "left-0";
      }
      if (coordinates.y > screenHeight / 2) {
        position += " bottom-6";
      } else {
        position += " top-6";
      }
    }
    setMyPosition(position);
  }, [
    showCoordinates,
    coordinates.x,
    screenWidth,
    screenHeight,
    coordinates.y,
    myPosition,
  ]);
  return (
    <div className="relative">
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="z-0"
      >
        <div className="z-0">{label}</div>
        {position ? (
          <div className={clsx("bg-transparent absolute z-50", position)}>
            {show && content}
          </div>
        ) : (
          <div className={`bg-transparent absolute z-50 ${myPosition}`}>
            {show && content}
          </div>
        )}
      </div>
    </div>
  );
};
