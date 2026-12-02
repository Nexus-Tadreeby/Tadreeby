import { z } from "zod";

export const registrationSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .regex(
      /^[a-zA-Z\s]+$/,
      "Only English letters (A-Z) and spaces are allowed",
    ),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .regex(
      /^[a-zA-Z\s]+$/,
      "Only English letters (A-Z) and spaces are allowed",
    ),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^(056|059)/, {
      message: "Phone number must start with '056' or '059'",
    })
    .regex(/^\d{10}$/, "Phone number must be exactly 10 digits"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[!@#$%^&*(),.?":{}|<>]/,
      "Password must contain at least one special character",
    ),
  confirmPassword: z.string().min(1, "Please confirm your password"),
  nationalId: z
    .string()
    .min(1, "National ID is required")
    .regex(/^\d{9}$/, "National ID must be exactly 9 digits"),
  studentNumber: z
    .string()
    .min(1, "Student number is required")
    .min(7, "Student number must be between 7 and 15 digits")
    .max(15, "Student number must be between 7 and 15 digits")
    .regex(/^\d+$/, "Student number must contain only digits"),
  universityID: z.string().min(1, "Please select a university"),
  specialization: z.string().min(1, "Please select a specialization"),
  verificationFile: z.any().refine((val) => val != null, {
    message: "Please upload a verification document",
  }),
  agreed: z.boolean().refine((val) => val === true, {
    message: "Please agree to the Terms of Service and Privacy Policy.",
  }),
});

const INITIAL_STATE = {
  firstName: "as",
  lastName: "sa",
  email: "abood211957@outlook.com",
  phone: "0567739413",
  password: "U23yWA5kKqwGPrY@",
  confirmPassword: "U23yWA5kKqwGPrY@",
  nationalId: "999999999",
  studentNumber: "",
  universityID: "",
  specialization: "",
  agreed: false,
};

export const registrationInitialState = INITIAL_STATE;

export default registrationSchema;
