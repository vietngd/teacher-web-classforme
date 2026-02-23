import { LessonItem } from '@mfc/helpers/interfaces/my-courses'
import { useTranslations } from 'next-intl'
import LessonTableEvaluate from './LessonTableEvaluate'

interface Props {
  data: Array<LessonItem>
  refetch: () => void
  hiddenWorkingType?: boolean
}

const LessonEvaluate = ({ data, refetch }: Props) => {
  const t = useTranslations()
  return (
    <>
      <h4 className={'font-inter-700 text-20-28 mb-[8px]'}>{t('IDS_LECTURES_ASSIGNMENTS')}</h4>
      <LessonTableEvaluate refetch={refetch} data={data} />
    </>
  )
}

export default LessonEvaluate
