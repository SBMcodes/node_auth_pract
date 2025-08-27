export const setCookie = (res, key, value, maxAge) => {
  res.cookie(key, value, {
    httpOnly: true, // Prevents XSS
    secure: process.env.NODE_ENV === "production", // Allows cookies to be sent through only https
    sameSite: "strict", // Prevents CSRF attacks
    maxAge,
  });
};
