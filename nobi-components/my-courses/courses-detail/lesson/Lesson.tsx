import { LessonItem } from '@mfc/helpers/interfaces/my-courses'

import { useTranslations } from 'next-intl'

interface Props {
  data: Array<LessonItem>
  refetch?: () => void
  courseId: string
}

const Lesson = ({ data, refetch, courseId }: Props) => {
  const t = useTranslations()
  return (
    <div className="w-full h-full flex flex-col  gap-2">
      <div className="text-14-20 md:text-20-28 font-inter-700 text-primary">{t("IDS_LECTURES")} </div>
      {/* <LessonTable courseId={courseId} data={data} /> */}
    </div>
  )
}

export default Lesson
