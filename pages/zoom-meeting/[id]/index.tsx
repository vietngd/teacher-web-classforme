import Loading from '@mfc/components/common/Loading'
import { isEmpty } from '@mfc/helpers/utils/common'
import { useAppSelector } from '@mfc/redux/hooks'
import { useEffect } from 'react'

export default function ZoomMeeting({ id }: { id: string }) {
  const { profile } = useAppSelector((state) => state.common)

  useEffect(() => {
    console.log('id meeting', id)
    console.log('id profile', profile)
    if (id && !isEmpty(profile)) {
      // Thêm script Zoom nếu chưa có
      const script = document.createElement('script')
      script.id = 'chat_sdk'
      script.src = process.env.NEXT_PUBLIC_ZOOM_SDK_URL || '' + '?source=TC'
      script.async = true
      document.body.appendChild(script)

      script.onload = () => {
        // Sau khi script load xong, kiểm tra và mở Zoom
        checkAndOpenZoom()
      }

      function checkAndOpenZoom() {
        const currentUrl = window.location.href
        const checkWidget = setInterval(() => {
          if ((window as any)?.openWidget) {
            clearInterval(checkWidget)
              ; (window as any)?.openWidget({
                source: 'TC',
                meetingId: id,
                // fix role is student
                role: 1,
                name: profile?.name,
                email: profile?.email || `student-${profile?.id}@mfc.vn`,
                leaveUrl: currentUrl,
              })
          }
        }, 500)

        // Dừng kiểm tra sau 10 giây nếu không thành công
        setTimeout(() => {
          clearInterval(checkWidget)
        }, 10000)
      }
    }
  }, [id, profile])

  return <Loading />
}
export async function getServerSideProps(context: any) {
  const { id } = context.query
  return {
    props: { id },
  }
}
