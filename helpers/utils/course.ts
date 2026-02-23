import { createUploadUrlDocument } from '../api/course'
import { validateFileSize } from './chat'
import { createSnackBar } from './snackbar'

export const uploadToGoogleStorageDocument = async (file: File, uploadUrl: string, headers: any, controller?: any) => {
  try {
    const arrayBuffer = await file.arrayBuffer()
    const binaryData = new Uint8Array(arrayBuffer)
    const options: any = {
      method: 'PUT',
      headers: { ...headers, 'Content-Type': file.type },
      body: binaryData,
    }
    if (controller) {
      options.signal = controller.signal
    }

    const response = await fetch(uploadUrl, options)
    if (!response.ok) {
      throw new Error('Upload failed')
    }
    console.log('-------response--------', response)
    return response
  } catch (error) {
    console.error('Error uploading to Google Storage:', error)
    throw error
  }
}
export const getUrlFileDocument = async (file: any) => {
  try {
    validateFileSize(file, 'Chứng chỉ tải lên vượt quá dung lượng tối đa 25MB')

    const { data } = await createUploadUrlDocument({
      originalFileName: file.name,
      contentType: file.type,
      size: file.size.toString(),
    })
    if (data?.data?.url) {
      const { headers, uploadUrl, url } = data?.data
      await uploadToGoogleStorageDocument(file, uploadUrl, headers)
      return url
    }
  } catch (error: any) {
    // createSnackBar({ message: "Tệp bạn chọn sai định dạng cho phép." });
  }
}
