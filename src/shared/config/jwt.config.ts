export const JWT_CONFIG = {
  accessTokenSecret:
    process.env.JWT_ACCESS_TOKEN_SECRET || "dev-secret-change-me",
  accessTokenExpiresIn: "15m", // we’ll use it later when issuing tokens
};
