import { memes } from '@mfc/helpers/constants/community'
import { isEmpty } from '@mfc/helpers/utils/common'
import Image from 'next/image'

const ReactionsOverlay = (props: any) => {
  const { reactions, postData } = props
  const hasReactions = (reactionId: string) => {
    return reactions?.total?.[reactionId] > 0
  }
  const getTotalReaction = () => {
    // let result = 0
    // Object.values(reactions?.total || []).forEach((el) => {
    //   result = result + (el as number)
    // })
    // return `(${result})`
    return `(${postData?.noReactions || 0})`
  }

  return <div></div>
  return (
    <div className="flex gap-1 items-center">
      <div className="gap-0 h-6 mb-[2px] items-center flex">
        {memes
          .filter((el) => hasReactions(el.id))
          .map((reaction, index) => {
            return (
              <div
                key={reaction.id}
                style={{
                  marginLeft: `${index ? '-5px' : 0}`,
                  zIndex: `${10 - index}`,
                }}
              >
                <Image src={reaction.icon} alt={reaction.name} title={reaction.name} height={16} width={16} />
              </div>
            )
          })}
      </div>
      <div className="text-14-20 font-inter-500">{getTotalReaction()}</div>
    </div>
  )
}

export default ReactionsOverlay
