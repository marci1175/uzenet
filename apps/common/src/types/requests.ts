import { z } from "zod";

export type UserIdentification = z.infer<typeof UserIdentificationSchema>;
export const UserIdentificationSchema = z.object({
  // Display username this is also going to be used to log in.
  username: z.string(),
  // The user's plaintext password, this is going to be hashed before putting it into storage.
  password: z.string(),
});

export type StatusCode = number;

export const ResultResponseSchema = z.object({
  success: z.boolean(),
  message: z.string()
});

export type ResultResponse =
  z.infer<typeof ResultResponseSchema>;