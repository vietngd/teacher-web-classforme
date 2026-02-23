import ic_close from '@mfc/assests/icons/ic_close_circle.svg'
import Dialog, { DialogProps } from '@mui/material/Dialog'
import clsx from 'clsx'
import Image from 'next/image'

interface BasicDialogProps extends DialogProps {
  title?: string
  open: boolean
  children?: React.ReactNode
  handleClose?: () => void
  showCloseIcon?: boolean
  noBg?: boolean
  titleClass?: string
  contentClassContainer?: string
}

const PostDialog = (props: BasicDialogProps) => {
  const { title, open, handleClose, children, sx, contentClassContainer } = props

  return (
    <Dialog onClose={handleClose} maxWidth="lg" open={open} fullScreen>
      <div
        onClick={(e) => {
          e.stopPropagation()
        }}
        className={clsx(`w-full h-full relative`, contentClassContainer)}
      >
        <div className="px-0 h-full">{children}</div>
        <button className="absolute top-4 right-4" onClick={handleClose}>
          <Image src={ic_close} alt="" width={24} height={24} className="w-[24px] h-[24px] lg:w-[24px] lg:h-[24px]" />
        </button>
      </div>
    </Dialog>
  )
}

export default PostDialog
