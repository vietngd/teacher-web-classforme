import { getCourseSuggestion } from "@mfc/helpers/api/course";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import Courses from "@mfc/nobi-hooks/azbook/course/Courses";
// import queryString from 'query-string'
// import { isEmpty } from '@mfc/helpers/utils/common'

interface Props {
  suggestion: any;
}

const CoursePage = ({ suggestion }: Props) => {
  return (
    <MainLayout hiddenLeftMenu noBg>
      <Courses suggestion={suggestion} />
    </MainLayout>
  );
};

export async function getServerSideProps(context: any) {
  let suggestion: any = {};
  try {
    const response: any = await getCourseSuggestion(true);
    if (response.data) {
      suggestion = response?.data?.data;
    }
  } catch (error) {
    console.log(error);
  }
  // const { categoryIds, ...ọtherQuery } = context.query
  // if (categoryIds) {
  //   let params: any = { ...ọtherQuery }
  //   const categoriesId = categoryIds?.split(',').map((v: string) => Number(v))
  //   const categoryOptions = (suggestion?.aggregations || [])?.find((v: any) => v?.key === "CATEGORY")?.options || []
  //   const categoryActived = categoryOptions.find((v: any) => categoriesId.includes(Number(v.value)))?.options || []
  //   const subCategoryActived = categoryActived.map((v: any) => v.value)
  //   if (!isEmpty(subCategoryActived)) params = { ...params, subCategoryIds: subCategoryActived.join(',') }
  //   const paramsSearch = queryString.stringify(params)
  //   return {
  //     redirect: {
  //       permanent: true,
  //       destination: `/courses${paramsSearch ? `?${paramsSearch}` : ''}`,
  //     },
  //   }
  // }
  return {
    props: { suggestion },
  };
}

export default CoursePage;
