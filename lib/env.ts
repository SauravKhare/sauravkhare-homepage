function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function getPayloadEnv() {
  return {
    secret: required("PAYLOAD_SECRET"),
    databaseUri: required("DATABASE_URI"),
    resendApiKey: process.env.RESEND_API_KEY?.trim() || null,
    cloudinary: {
      cloud_name: required("CLOUDINARY_CLOUD_NAME"),
      api_key: required("CLOUDINARY_API_KEY"),
      api_secret: required("CLOUDINARY_API_SECRET"),
    },
  };
}
