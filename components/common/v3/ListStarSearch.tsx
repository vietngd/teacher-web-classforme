import Image from "next/image";
import Star from "@mfc/assests/icons/ic_star_normal.svg";
import StarActive from "@mfc/assests/icons/ic_star_active.svg";

const ListStarSearch = (props: any) => {
  const { num, value } = props;
  const active = value == num;
  return (
    <div className="flex gap-1">
      {Array.from({ length: num || 0 }).map((__, index) => (
        <Image key={index} alt="" src={active ? StarActive : Star} width={24} height={24} />
      ))}
    </div>
  );
};

export default ListStarSearch;
