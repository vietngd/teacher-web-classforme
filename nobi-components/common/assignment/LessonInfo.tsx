import ArrowLineDown from '@mfc/assests/icons/ArrowLineDown.svg'
import { default as FileText } from '@mfc/assests/icons/FileTextPrimary.svg'
import { format } from 'date-fns'
import Image from 'next/image'
import { submitAssignment } from '@mfc/helpers/api/my-courses'
import { convertFileSize, handleDownload } from '@mfc/helpers/utils/common'
import { useDownloadUrl } from '@mfc/nobi-hooks/my-courses/useDownloadUrl'
import { useTranslations } from 'next-intl'

const LessonInfo = ({ assigmentDetail, submitedFiles, setSubmitedFiles }: any) => {
  const [requestDownloadUrl] = useDownloadUrl()
  const t = useTranslations()

  const handleSubmit = async (item: any) => {
    setSubmitedFiles(submitedFiles?.filter((i: any) => i.url !== item.url))
    const newFiles = [...submitedFiles].filter((i: any) => i.url !== item.url)
    const payload = newFiles.map((item: any) => {
      return {
        name: item?.name,
        contentType: item?.type,
        fileSize: Number(item?.fileSize),
        url: item?.url,
      }
    })
    await submitAssignment({
      assignmentId: assigmentDetail?.id,
      files: payload,
    })
  }
  const onDownloadUrl = async (url: string, fileName: string) => {
    requestDownloadUrl(
      url,
      (res: any) => {
        handleDownload(`${res?.downloadUrl}&response-content-disposition=attachment;filename=${fileName}`)
      },
      () => {}
    ).then((r) => {})
  }

  return (
    <div className="flex-2 p-4 md:px-5 md:py-4 flex flex-col gap-4 border border-blue-300">
      <p className="font-inter-700 md:text-24-32 text-secondaryV3">{assigmentDetail?.assignment?.name}</p>
      <div className="flex flex-col gap1 md:gap-2">
        <p className="font-inter-500 md:text-16-24 text-14-20">{t('IDS_LESSON')} </p>
        <p className="font-inter-400 md:text-16-24 text-14-20 text-neutral-gray-2">
          {assigmentDetail?.assignment?.lessonTitle}
        </p>
      </div>
      <div className="flex flex-col gap1 md:gap-2">
        <p className="font-inter-500 md:text-16-24 text-14-20">{t('IDS_DEADLINE')}</p>
        <p className="font-inter-400 md:text-16-24 text-14-20 text-neutral-gray-2">
          {format(new Date(assigmentDetail?.assignment?.endAt || new Date().toISOString()), 'HH:mm dd/MM/yyyy')}
        </p>
      </div>
      <div className="flex flex-col gap-2 md:gap-2">
        <p className="font-inter-500 md:text-16-24 text-14-20">{t('IDS_ASSIGNMENT_CONTENT')}</p>
        <div className="flex flex-col gap-3 md:gap-4">
          {assigmentDetail?.assignment?.files?.map((item: any, index: number) => {
            return (
              <div
                key={index}
                onClick={() => {
                  onDownloadUrl(item?.url, item?.name).then((r) => {})
                }}
                className="flex gap-2 cursor-pointer "
              >
                <Image
                  alt=""
                  src={FileText.src}
                  width={24}
                  height={24}
                  className={'w-[20px] h-[20px] md:w-[24px] md:h-[24px]'}
                />
                <p className="md:text-16-24 text-12-16 font-inter-400 underline text-neutral-gray-2">{item?.name}</p>
              </div>
            )
          })}
        </div>
      </div>
      <div className="flex flex-col gap1 md:gap-2">
        <p className="font-inter-500 md:text-16-24 text-14-20">{t('IDS_SUBMISSION_TIME')}</p>
        <p className="font-inter-400 md:text-16-24 text-14-20 text-neutral-gray-2">
          {format(
            new Date(assigmentDetail?.studentAssignment?.createdAt || new Date().toISOString()),
            'HH:mm dd/MM/yyyy'
          )}
        </p>
      </div>
      {assigmentDetail?.studentAssignment?.files?.length ? (
        <div className="flex flex-col gap-2">
          <p className="font-inter-500 md:text-16-24">{t('IDS_SUBMITTED_ASSIGNMENTS')}</p>
          <div className="">
            {assigmentDetail?.studentAssignment?.files?.map((item: any, index: number) => {
              const isLastItem = index === assigmentDetail?.studentAssignment?.files.length - 1
              return (
                <div
                  key={index}
                  className={`flex justify-between py-2 ${isLastItem ? '' : 'border-b-[0.5px] border-gray-1'}`}
                >
                  <div className="flex flex-row items-center gap-[10px] overflow-hidden flex-1">
                    <Image
                      src={FileText.src}
                      alt=""
                      width={48}
                      height={48}
                      className={'w-[20px] h-[20px] md:w-[48px] md:h-[48px]'}
                    />
                    <div className="flex flex-col flex-1 overflow-hidden">
                      <p className="font-inter-500 text-12-16 md:text-16-24 neutral-gray-2 text-[#5C5C5C] one-line-text md:max-w-[calc(100vw_-_608px)] xl:max-w-[calc(100vw_-_768px)]">
                        {item?.name}
                      </p>
                      <p className="font-inter-400 text-10-14 md:text-12-16 text-gray-1">
                        {convertFileSize(item?.fileSize || 0)}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <div className="p-4 cursor-pointer">
                      <Image
                        onClick={() => {
                          onDownloadUrl(item?.url, item?.name).then((r) => {})
                        }}
                        src={ArrowLineDown.src}
                        width={24}
                        height={24}
                        alt=""
                        className={'w-[16px] h-[16px] md:w-[24px] md:h-[24px]'}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <></>
      )}
    </div>
  )
}
export default LessonInfo
