export const setCookie = (name, value, maxAge = 60 * 60 * 24 * 7) => {
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Strict${
    location.protocol === "https:" ? "; Secure" : ""
  }`;
};

export const getCookie = (name) => {
  const match = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split("=")[1]) : null;
};

export const removeCookie = (name) => {
  document.cookie = `${name}=; Max-Age=0; Path=/`;
};
