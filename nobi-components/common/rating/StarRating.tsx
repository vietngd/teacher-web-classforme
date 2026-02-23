import Image from "next/image";
import IcStar from "@mfc/assests/icons/chat/ic_star.svg";
import IcStarBlank from "@mfc/assests/icons/StarBlank.svg";
import { useTranslations } from "next-intl";
interface StarRatingProps {
  rating: number;
  setData: React.Dispatch<
    React.SetStateAction<{
      lessonId: any;
      note: string;
      rating: number;
    }>
  >;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, setData }) => {
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;
  const t = useTranslations();
  const stars = [];
  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <div className="">
        <div className="block md:hidden">
          <Image
            onClick={() => {
              setData((prev) => {
                return { ...prev, rating: i + 1 };
              });
            }}
            src={IcStar.src}
            alt=""
            width={14}
            height={14}
          />
        </div>
        <div className="hidden md:block">
          <Image
            onClick={() => {
              setData((prev) => {
                return { ...prev, rating: i + 1 };
              });
            }}
            src={IcStar.src}
            alt=""
            width={24}
            height={24}
          />
        </div>
      </div>
    );
  }

  for (let i = 0; i < emptyStars; i++) {
    stars.push(
      <div className="">
        <div className="block md:hidden">
          <Image
            onClick={() => {
              setData((prev) => {
                return { ...prev, rating: i + fullStars + 1 };
              });
            }}
            src={IcStarBlank.src}
            alt=""
            width={14}
            height={14}
          />
        </div>
        <div className="hidden md:block">
          <Image
            onClick={() => {
              setData((prev) => {
                return { ...prev, rating: i + fullStars + 1 };
              });
            }}
            src={IcStarBlank.src}
            alt=""
            width={24}
            height={24}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="">
      <div className="flex gap-5 justify-evenly px-5">{stars}</div>
      <div className="flex justify-between">
        <p className="text-10-16 md:text-16-24">{t("IDS_VERY_BAD")} </p>
        <p className="text-10-16 md:text-16-24">{t("IDS_VERY_GOOD")}</p>
      </div>
    </div>
  );
};

export default StarRating;
