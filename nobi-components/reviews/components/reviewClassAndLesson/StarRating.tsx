import Image from "next/image";
import IcStar from "@mfc/assests/icons/chat/ic_star.svg";
import IcStarBlank from "@mfc/assests/icons/StarBlank.svg";
import { useTranslations } from "next-intl";
interface StarRatingProps {
  rating: number;
  setData: any;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, setData }) => {
  const t = useTranslations()
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;
  const stars = [];
  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <div className="">
        <div className="block md:hidden">
          <Image
            onClick={() => {
              setData((prev: any) => {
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
              setData((prev: any) => {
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
              setData((prev: any) => {
                return { ...prev, rating: i + fullStars + 1 };
              });
            }}
            src={IcStarBlank.src}
            alt=""
            width={16}
            height={16}
          />
        </div>
        <div className="hidden md:block">
          <Image
            onClick={() => {
              setData((prev: any) => {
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
      <div className="flex md:gap-10 py-1 sm:py-2 gap-5 justify-evenly md:px-10 px-5">
        {stars}
      </div>
      <div className="flex justify-between md:px-5 px-2">
        <p className="text-10-16 md:text-16-24 text-center">
          <span className="font-inter-500">{t('IDS_VERY_BAD')}</span> <br />
          <i>Very bad</i>
        </p>
        <p className="text-10-16 md:text-16-24 text-center">
          <span className="font-inter-500">{t('IDS_VERY_GOOD')}</span>
          <br />
          <i>Very good</i>
        </p>
      </div>
    </div>
  );
};

export default StarRating;
