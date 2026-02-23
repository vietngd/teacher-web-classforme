import React from 'react'
import { IcFileText } from '@mfc/nobi-components/common/icons'

interface Props {
  quantity: number
}

const RenderFileQuantity: React.FC<Props> = ({ quantity }) => {
  const renderBg = (value: number | string) => {
    return (
      <div
        className={
          'inline-flex items-center justify-center gap-[4px] bg-[#ECF3FF] rounded-[4px] py-[4px] px-[8px] min-w-[56px]'
        }
      >
        <IcFileText />
        {value && <span>{value}</span>}
      </div>
    )
  }
  return (
    <div className={'text-center'}>
      {quantity === 0 && (
        <div className={'text-center'}>
          <span>- </span>
        </div>
      )}
      {quantity === 1 && renderBg('')}
      {quantity > 1 && quantity <= 10 && renderBg(quantity)}
      {quantity > 10 && renderBg('10+')}
    </div>
  )
}

export default RenderFileQuantity
