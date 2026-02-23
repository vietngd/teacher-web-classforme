import { getCookie } from "cookies-next";
import { TEACHER_TOKEN } from "../constants/constants";

export default async function serverProps(context: any) {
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
