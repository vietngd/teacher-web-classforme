import React from 'react'
import { useTranslations } from 'next-intl'

interface Props {
  type: 'ONLINE' | 'OFFLINE' | 'SELF_STUDY'
}

const RenderWorkingType: React.FC<Props> = ({ type }) => {
  const t = useTranslations()
  let classes = '',
    text = ''
  if (type === 'ONLINE') {
    classes = 'bg-[#DFF6E4] text-[#059341]'
    text = t('IDS_LEARN_ONLINE')
  }
  if (type === 'OFFLINE') {
    classes = 'bg-[#DDE9FF] text-[#2178FB]'
    text = t('IDS_LEARN_OFFLINE')
  }
  if (type === 'SELF_STUDY') {
    classes = 'bg-[#FFF6E9] text-[#FB9F21]'
    text = t('IDS_FELF_LEARN')
  }
  return (
    <span className={`font-inter-500 text-12-16 tracking-[0.2px] px-[8px] py-[2px] rounded-[4px] ${classes}`}>
      {text}
    </span>
  )
}

export default RenderWorkingType
