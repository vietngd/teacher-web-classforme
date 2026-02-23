import { deleteCookie, getCookie, setCookie } from "cookies-next";

import api from "../api/api";
import {
  DOMAIN_URL,
  TEACHER_ID_TOKEN,
  TEACHER_REFRESH_TOKEN,
  TEACHER_TOKEN,
} from "../constants/constants";

// Constants cho Cookie
const OAUTH2_STATE_COOKIE = "oauth2_state";
const OAUTH2_CODE_VERIFIER_COOKIE = "oauth2_code_verifier";
export const SSO_URL = process.env.NEXT_PUBLIC_SSO_URL || "";
export const SSO_CLIENT_ID = process.env.NEXT_PUBLIC_CLIENT_ID_SSO || "";
export const SSO_CLIENT_SECRET = process.env.NEXT_PUBLIC_CLIENT_SECRET || "";
export const SSO_SCOPE = process.env.NEXT_PUBLIC_SSO_SCOPE || "";

export interface OAuth2AuthProps {
  clientId: string;
  redirectUri: string;
  scope: string;
  state: string;
  responseType: string;
  codeChallenge?: string;
  codeChallengeMethod?: string;
  register?: boolean;
}

export interface OAuth2TokenRequestProps {
  clientId: string;
  clientSecret: string;
  grantType: string;
  code: string;
  redirectUri: string;
  codeVerifier?: string;
}

export interface OAuth2RefreshTokenRequestProps {
  grantType: string;
  refreshToken: string;
  client_id: string;
}

export interface getOAuth2CallbackProps {
  code: string;
  state: string;
  redirectUri: string;
  codeChallenge?: string;
}

export interface getOAuth2TokenProps {
  grant_type: string;
  client_id: string;
  code: string;
  redirect_uri: string;
  code_verifier: string;
  state?: string;
}
/**
 * Bắt đầu luồng xác thực OAuth2 bằng cách tạo và lưu trữ state, sau đó trả về URL ủy quyền
 * @param redirectUri URL callback sau khi xác thực thành công
 * @param scope Phạm vi quyền hạn ('openid profile email phone' mặc định)
 * @param register True nếu muốn đăng ký tài khoản mới
 * @returns URL ủy quyền để redirect người dùng
 */
export const initiateOAuth2Auth = async (
  redirectUri: string,
  register: boolean = false
) => {
  // Tạo state ngẫu nhiên để chống tấn công CSRF
  const state = generateRandomString(16);

  // Tạo code_verifier và code_challenge cho PKCE
  const codeVerifier = generateRandomString(64);
  const codeChallengeBuffer = await sha256(codeVerifier);
  const codeChallenge = base64urlencode(codeChallengeBuffer);

  // Lưu state và code_verifier vào cookie
  setCookie(OAUTH2_STATE_COOKIE, state, { path: "/", maxAge: 3600 });
  setCookie(OAUTH2_CODE_VERIFIER_COOKIE, codeVerifier, {
    path: "/",
    maxAge: 3600,
  });

  // Tạo URL ủy quyền
  const authUrl = getOAuth2AuthorizeUrl({
    responseType: "code",
    clientId: SSO_CLIENT_ID,
    redirectUri,
    scope: SSO_SCOPE,
    state,
    // codeChallenge,
    // codeChallengeMethod: "S256",
    register,
  });

  return authUrl;
};

/**
 * Xử lý callback từ OAuth2, đổi code lấy token và lưu token vào cookie
 * @param code Mã ủy quyền nhận được từ callback
 * @param state State nhận được từ callback
 * @param redirectUri URL callback (phải trùng với URL đã dùng lúc bắt đầu)
 * @param clientSecret Client secret cho ứng dụng
 * @returns Token info nếu thành công, null nếu thất bại
 */
export const handleOAuth2Callback = async (
  code: string,
  state: string,
  redirectUri: string
) => {
  // Kiểm tra state để đảm bảo không bị tấn công CSRF
  const savedState = getCookie(OAUTH2_STATE_COOKIE);
  if (!savedState || savedState !== state) {
    throw new Error("Invalid state parameter");
  }

  // Lấy code_verifier từ cookie
  const codeVerifier = getCookie(OAUTH2_CODE_VERIFIER_COOKIE);
  if (!codeVerifier) {
    throw new Error("Code verifier not found");
  }

  try {
    // Mã hóa clientid:clientsecret theo chuẩn OAuth2
    // const clientbase64 = btoa(`${SSO_CLIENT_ID}:${SSO_CLIENT_SECRET}`);

    const response = await getJwks({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      client_id: SSO_CLIENT_ID,
      client_secret: SSO_CLIENT_SECRET,
      // code_verifier: codeVerifier.toString(),
    });

    const tokenResponse = response?.data;
    const { access_token, refresh_token, expires_in, id_token } = tokenResponse;
    setCookie(TEACHER_TOKEN, access_token, {
      domain: DOMAIN_URL,
      maxAge: expires_in,
      path: "/",
    });

    if (refresh_token) {
      setCookie(TEACHER_REFRESH_TOKEN, refresh_token, {
        domain: DOMAIN_URL,
        maxAge: 30 * 24 * 60 * 60, // 30 ngày
        path: "/",
      });
    }
    if (id_token) {
      setCookie(TEACHER_ID_TOKEN, id_token, {
        domain: DOMAIN_URL,
        maxAge: expires_in,
        path: "/",
      });
    }
    // Xóa cookie không cần thiết
    deleteCookie(OAUTH2_STATE_COOKIE, { domain: DOMAIN_URL, path: "/" });
    deleteCookie(OAUTH2_CODE_VERIFIER_COOKIE, {
      domain: DOMAIN_URL,
      path: "/",
    });
    return tokenResponse;
  } catch (error) {
    console.log("error", error);
    throw error;
  }
};

/**
 * Làm mới token khi access token hết hạn
 * @param clientSecret Client secret cho ứng dụng
 * @returns Token mới nếu thành công, null nếu thất bại
 */
export const refreshOAuth2Tokens = async () => {
  const refreshToken = getCookie(TEACHER_REFRESH_TOKEN, { domain: DOMAIN_URL });
  // const clientbase64 = btoa(`${SSO_CLIENT_ID}:${SSO_CLIENT_SECRET}`);

  if (!refreshToken) {
    return null;
  }

  try {
    const response = await refreshOAuth2Token({
      grantType: "refresh_token",
      refreshToken: refreshToken.toString(),
      client_id: SSO_CLIENT_ID,
      client_secret: SSO_CLIENT_SECRET,
    });

    const { access_token, refresh_token, expires_in, id_token } = response.data;

    // Cập nhật token trong cookie
    setCookie(TEACHER_TOKEN, access_token, {
      domain: DOMAIN_URL,
      maxAge: expires_in,
      path: "/",
    });

    if (refresh_token) {
      setCookie(TEACHER_REFRESH_TOKEN, refresh_token, {
        domain: SSO_URL,
        maxAge: 30 * 24 * 60 * 60, // 30 ngày
        path: "/",
      });
    }
    if (id_token) {
      setCookie(TEACHER_ID_TOKEN, id_token, {
        domain: DOMAIN_URL,
        maxAge: expires_in,
        path: "/",
      });
    }
    return response.data;
  } catch (error) {
    console.error("Token refresh error:", error);
    return null;
  }
};

/**
 * Kiểm tra xem người dùng đã đăng nhập hay chưa
 * @returns true nếu đã đăng nhập, false nếu chưa
 */
export const isAuthenticated = () => {
  const token = getCookie(TEACHER_TOKEN, { domain: DOMAIN_URL });
  return !!token;
};

/**
 * Đăng xuất bằng cách xóa token khỏi cookie
 */
export const oauth2Logout = (skipRedirect?: boolean) => {
  const idToken = getCookie(TEACHER_ID_TOKEN, { domain: DOMAIN_URL });
  if (!idToken) {
    return;
  }
  deleteCookie(TEACHER_TOKEN, { path: "/" });
  deleteCookie(TEACHER_ID_TOKEN, { path: "/" });
  deleteCookie(TEACHER_REFRESH_TOKEN, { path: "/" });

  // Tạo URL để redirect
  const params = new URLSearchParams({
    id_token_hint: String(idToken || ""),
    client_id: SSO_CLIENT_ID,
    post_logout_redirect_uri: `${window.location.origin}/login`,
  });
  if (!skipRedirect) {
    const logoutUrl = `${SSO_URL}/connect/logout?${params.toString()}`;
    window.location.href = logoutUrl;
  }
};
// Generate a random string
export const generateRandomString = (length: number) => {
  const array = new Uint8Array(length);
  window.crypto.getRandomValues(array);
  return Array.from(array, (dec) => ("0" + dec.toString(16)).substr(-2)).join(
    ""
  );
};

// Base64 URL-encode
export const base64urlencode = (buffer: any) => {
  return btoa(
    String.fromCharCode.apply(null, Array.from(new Uint8Array(buffer)))
  )
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
};

// SHA-256 hashing
export const sha256 = async (plain: string) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  return await window.crypto.subtle.digest("SHA-256", data);
};

// Không gọi API trực tiếp, chỉ tạo URL để redirect người dùng
export const getOAuth2AuthorizeUrl = (data: OAuth2AuthProps) => {
  const baseUrl = `${SSO_URL}/oauth2/authorize`;

  const params = new URLSearchParams({
    response_type: data.responseType,
    client_id: data.clientId,
    redirect_uri: data.redirectUri,
    scope: data.scope,
    state: data.state,
    // code_challenge: data.codeChallenge,
    // code_challenge_method: data.codeChallengeMethod,
  });

  // Thêm tham số register nếu cần đăng ký mới
  if (data.register) {
    // params.append("register", "true");
    params.append("target_uri", "/sign-up");
  }

  return `${baseUrl}?${params.toString()}`;
};

// Refresh token khi access token hết hạn
export const refreshOAuth2Token = async (data: any) => {
  return await api({
    baseURL: SSO_URL,
    url: `/oauth2/token`,
    method: "post",
    data,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });
};

// Lấy thông tin public key để xác thực token

export const getJwks = async (data: any) => {
  return await api({
    baseURL: SSO_URL,
    url: `/oauth2/token`,
    method: "post",
    data,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });
};
