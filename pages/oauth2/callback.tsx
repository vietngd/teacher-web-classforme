import { getProfile } from "@mfc/helpers/api/account";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setProfile, setToast } from "@mfc/redux/slices/common";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { handleOAuth2Callback, oauth2Logout } from "../../helpers/utils/oauth2";

export default function OAuth2Callback() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const { code, state, error, error_description } = router.query;
  useEffect(() => {
    // Nếu có error từ OAuth provider
    if (error) {
      setErrorMsg(`Lỗi xác thực: ${error_description || error}`);
      setLoading(false);
      return;
    }

    const processCallback = async () => {
      if (!router.isReady) return;

      if (!code || !state) {
        setErrorMsg("Thiếu tham số code hoặc state");
        setLoading(false);
        return;
      }

      try {
        // Xử lý callback OAuth2
        await handleOAuth2Callback(
          code as string,
          state as string,
          `${window.location.origin}/oauth2/callback`
        );
        const res: any = await getProfile();
        if (res?.data?.data) {
          dispatch(setProfile(res?.data?.data));
        }
        // Chuyển hướng đến trang chính sau khi xử lý thành công
        router.push("/");
      } catch (err: any) {
        dispatch(
          setToast({
            message: err?.data?.message || "Có lỗi xảy ra",
            type: "error",
            show: true,
          })
        );
        oauth2Logout();
      }
    };

    processCallback();
  }, [router.isReady, router.query, code, state, error, error_description]);

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-lg text-gray-700">Đang xử lý đăng nhập...</p>
        </div>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="text-red-500 mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-16 w-16"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">Đã xảy ra lỗi</h2>
          <p className="text-lg text-gray-700 mb-4">{errorMsg}</p>
          <button
            className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            onClick={() => {
              oauth2Logout();
              router.push("/login");
            }}
          >
            Quay lại trang đăng nhập
          </button>
        </div>
      </div>
    );
  }

  return null;
}
