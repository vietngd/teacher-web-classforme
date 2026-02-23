import clsx from 'clsx'
import React, { FC } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css' // Import styles của react-quill
interface EditorProps {
  onChange?: (data: string) => void
  data?: string
  disabled?: boolean
  minHeight?: string
  placeholder?: string
  customClassName?: string
}

const EditorCustom: FC<EditorProps> = ({ onChange, data = '', disabled, minHeight = '100px', placeholder, customClassName }) => {
  const modules = {
    toolbar: false,
  }
  const editorStyles = {
    minHeight: minHeight,
  }

  return (
    <div className={clsx("custom-post-community font-inter-400 text-14-20", customClassName)}>
      <ReactQuill
        placeholder={placeholder || 'Bạn viết gì đi'}
        style={editorStyles}
        theme="snow"
        value={data}
        modules={modules}
        onChange={onChange}
      />
    </div>
  )
}

export default EditorCustom
