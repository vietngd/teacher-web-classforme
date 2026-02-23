import { getCommentRatesDetail } from "@mfc/helpers/api/myTeacherCourses";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { CommentItem } from "./CommentItem";

interface dataInterFace {
  rating: number;
  content: any[];
  comment: string;
}

const ReviewDetail = () => {
  const t = useTranslations()
  const router = useRouter();
  const dispatch = useDispatch();
  const { id } = router.query;
  const [classInfo, setClassInfo] = useState<any>({});

  const fetData = async () => {
    try {
      const res: any = await getCommentRatesDetail({
        commentRateId: id as string,
      });
      if (res.data) {
        setClassInfo(res?.data?.data);
      }
    } catch (error) {
    } finally {
    }
  };

  useEffect(() => {
    if (id) {
      fetData();
    }
  }, [id]);

  return (
    <div className="max-w-[988px] text-10-16 sm:text-16-24 m-auto bg-white rounded-lg h-full sm:p-5 p-3 flex flex-col gap-3 sm:gap-4">
      <div className="text-primary font-inter-700 text-16-24 sm:text-24-32">
        {t('IDS_REVIEW_DETAILS')}
      </div>
      <div className="flex flex-col gap-2 sm:gap-3">
        <CommentItem comment={classInfo} />
      </div>
      <div>
        <ButtonCommon
          disabled={false}
          bgOnHover="#059341"
          onClick={() => {
            router.push("/account/reviews");
          }}
          size="l"
          buttonType={"primary"}
          title={t('IDS_VIEW_OTHER_REVIEWS')}
        />
      </div>
    </div>
  );
};

export default ReviewDetail;
