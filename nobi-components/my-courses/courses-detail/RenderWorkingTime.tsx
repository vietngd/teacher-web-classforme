import React from 'react'
import { daysOfWeekSorted } from '@mfc/helpers/constants/constants'
import moment from 'moment'

interface Props {
  workingFrom: Date
  workingTo: Date
}

const RenderWorkingTime: React.FC<Props> = ({ workingFrom, workingTo }) => {
  if (workingFrom && workingTo) {
    const daysOfWeek = daysOfWeekSorted[moment(workingTo).day()]
    const text = `${moment(workingFrom).format('HH:mm')} - ${moment(workingTo).format('HH:mm')} ${daysOfWeek}, ${moment(
      workingTo
    ).format('DD/MM/YYYY')}`

    return <>{text}</>
  }
  return <></>
}

export default RenderWorkingTime
