import { TEACHER_TOKEN } from "../constants/constants";

//Dùng trong để check user có quyền vào trang web
export default async function serverPermission(context: any) {
  const { req, resolvedUrl } = context;
  const hostDomain = req?.headers?.host;
  const token = req?.cookies?.[TEACHER_TOKEN];
  if (!token) {
    const prefixUrl = hostDomain.includes("localhost") ? "http" : "https";
    return {
      redirect: {
        permanent: true,
        destination: `${prefixUrl}://${hostDomain}/login?from=${resolvedUrl}`,
      },
    };
  }
  return {
    props: {},
  };
}
