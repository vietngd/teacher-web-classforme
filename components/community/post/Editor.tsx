import dynamic from 'next/dynamic'
import { FC } from 'react'
const EditorCustom = dynamic(() => import('./EditorCustom'), { ssr: false })

interface EditorProps {
  onChange?: (data: string) => void
  data?: string
  disabled?: boolean
  minHeight?: string
  placeholder?: string
  customClassName?: string
}

const Editor: FC<EditorProps> = (props) => {
  return (
    <EditorCustom {...props} />
  )
}

export default Editor
