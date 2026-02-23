import ic_close from '@mfc/assests/icons/ic_close_circle.svg'
import Dialog, { DialogProps } from '@mui/material/Dialog'
import clsx from 'clsx'
import Image from 'next/image'

interface BasicDialogProps extends DialogProps {
  title?: string
  subTitle?: string
  open: boolean
  children?: React.ReactNode
  handleClose?: () => void
  showCloseIcon?: boolean
  noBg?: boolean
  titleClass?: string
  contentClassContainer?: string
}

const PostDialog = (props: BasicDialogProps) => {
  const { title, open, handleClose, children, maxWidth, sx, contentClassContainer } = props
  return (
    <Dialog
      onClose={handleClose}
      open={open}
      fullWidth
      maxWidth={maxWidth || 'sm'}
      sx={{
        '.MuiPaper-root': {
          borderRadius: '8px',
          '& ::-webkit-scrollbar': {
            width: '4px',
          },
        },
        ...sx,
      }}
    >
      <div
        onClick={(e) => {
          e.stopPropagation()
        }}
        className={clsx(`p-6`, contentClassContainer)}
      >
        <div className="w-full flex justify-end cursor-pointer" onClick={handleClose}>
          <Image src={ic_close} alt="" width={24} height={24} className="w-[24px] h-[24px] lg:w-[24px] lg:h-[24px]" />
        </div>
        {title && (
          <div className="w-full flex flex-col items-center justify-between px-0">
            <p className={clsx('w-full text-primary text-16-24 lg:text-24-32 text-center font-inter-700')}>{title}</p>
          </div>
        )}
        <div className="px-0 pt-4">{children}</div>
      </div>
    </Dialog>
  )
}

export default PostDialog
