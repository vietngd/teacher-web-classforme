import BodyCourseDetail from "./BodyCourseDetail";
import HeaderCourseDetail from "./HeaderCourseDetail";

const CourseDetail = (props: any) => {
  const { courseDetail, courseReviews } = props;
  console.log("courseDetail", courseDetail);
  return (
    <div className="flex flex-col w-full">
      <HeaderCourseDetail courseDetail={courseDetail} />
      <BodyCourseDetail courseDetail={courseDetail} />
    </div>
  );
};

export default CourseDetail;
