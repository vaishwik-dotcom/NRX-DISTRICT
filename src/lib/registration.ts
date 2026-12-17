export const ALLOWED_GAMING_EXPERIENCES = [
  "NRX PC District",
  "Console District (PS5)",
  "Sim Racing",
  "Streamer Cabins",
  "Sleeping Pods & Lifestyle",
  "Community & Esports",
] as const;

export type GamingExperience = (typeof ALLOWED_GAMING_EXPERIENCES)[number];

export const REGISTRATION_STATUSES = [
  "new",
  "contacted",
  "verified",
  "converted",
  "rejected",
] as const;

export type RegistrationStatus = (typeof REGISTRATION_STATUSES)[number];

export const REGISTRATION_STATUS_LABELS: Record<RegistrationStatus, string> = {
  new: "New",
  contacted: "Contacted",
  verified: "Verified",
  converted: "Converted",
  rejected: "Rejected",
};

export interface FoundingAccessRecord {
  id: string;
  registration_number: string;
  full_name: string;
  email: string;
  phone_number: string;
  social_handle: string | null;
  preferred_experiences: string[];
  status: RegistrationStatus;
  created_at: string;
  updated_at: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
  field?: "fullName" | "email" | "phoneNumber" | "preferredExperiences" | "socialHandle";
  data?: {
    fullName: string;
    email: string;
    phoneNumber: string;
    preferredExperiences: GamingExperience[];
    socialHandle: string | null;
  };
}

const ALLOWED_SET = new Set<string>(ALLOWED_GAMING_EXPERIENCES);

export function sanitizeFullName(raw: unknown): string {
  return String(raw ?? "")
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeEmail(raw: unknown): string {
  return String(raw ?? "").trim().toLowerCase();
}

/**
 * Normalizes phone numbers to canonical E.164-like format (+<country><number>)
 * so duplicate checks reliably catch variations like "98765 43210", "09876543210",
 * and "+91-98765-43210" as "+919876543210".
 */
export function normalizePhoneNumber(raw: unknown): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const input = String(raw ?? "").trim();
  if (!input) {
    return {
      valid: false,
      normalized: "",
      error: "Phone number is required.",
    };
  }

  // Reject alphabetic or unexpected special characters
  if (!/^[+\d\s\-().]+$/.test(input)) {
    return {
      valid: false,
      normalized: "",
      error: "Please enter a valid phone number using digits and optional + country code.",
    };
  }

  // Plus sign may only appear at the very start
  const plusCount = (input.match(/\+/g) || []).length;
  if (plusCount > 1 || (plusCount === 1 && !input.startsWith("+"))) {
    return {
      valid: false,
      normalized: "",
      error: "Please enter a valid phone number format.",
    };
  }

  const digits = input.replace(/\D/g, "");

  if (digits.length < 10 || digits.length > 15) {
    return {
      valid: false,
      normalized: "",
      error: "Please enter a valid 10 to 15 digit phone number.",
    };
  }

  // Reject trivial repeated-digit placeholders like 0000000000 or 1111111111
  if (/^(\d)\1{9,}$/.test(digits)) {
    return {
      valid: false,
      normalized: "",
      error: "Please enter a real active phone number.",
    };
  }

  let canonicalDigits = digits;
  if (!input.startsWith("+")) {
    if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
      // Standard 10-digit Indian mobile number -> canonical +91
      canonicalDigits = `91${digits}`;
    } else if (digits.length === 11 && /^0[6-9]\d{9}$/.test(digits)) {
      // 0-prefixed Indian mobile number -> canonical +91
      canonicalDigits = `91${digits.slice(1)}`;
    }
  }

  // If +91 is used, ensure valid 10-digit Indian subscriber number
  if (canonicalDigits.startsWith("91") && canonicalDigits.length === 12) {
    const subscriber = canonicalDigits.slice(2);
    if (!/^[6-9]\d{9}$/.test(subscriber)) {
      return {
        valid: false,
        normalized: "",
        error: "Please enter a valid 10-digit Indian mobile number.",
      };
    }
  }

  return {
    valid: true,
    normalized: `+${canonicalDigits}`,
  };
}

export function sanitizeSocialHandle(raw: unknown): {
  valid: boolean;
  sanitized: string | null;
  error?: string;
} {
  const cleaned = String(raw ?? "")
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .trim();

  if (!cleaned) {
    return { valid: true, sanitized: null };
  }
  if (cleaned.length > 80) {
    return {
      valid: false,
      sanitized: null,
      error: "Social / gamer handle must be 80 characters or fewer.",
    };
  }
  return { valid: true, sanitized: cleaned };
}

export function validateRegistrationInput(payload: Record<string, unknown>): ValidationResult {
  const fullName = sanitizeFullName(payload.fullName ?? payload.name);
  if (fullName.length < 2 || fullName.length > 120) {
    return {
      valid: false,
      field: "fullName",
      error: "Please enter your full name (2–120 characters).",
    };
  }

  const email = normalizeEmail(payload.email);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email || email.length > 254 || !emailRegex.test(email)) {
    return {
      valid: false,
      field: "email",
      error: "Please enter a valid email address.",
    };
  }

  const phoneCheck = normalizePhoneNumber(payload.phoneNumber ?? payload.phone);
  if (!phoneCheck.valid) {
    return {
      valid: false,
      field: "phoneNumber",
      error: phoneCheck.error || "Please enter a valid phone number.",
    };
  }

  // Support multi-select array (or single string fallback)
  const rawExperiences = payload.preferredExperiences ?? payload.preferredExperience;
  const expArray: unknown[] = Array.isArray(rawExperiences)
    ? rawExperiences
    : typeof rawExperiences === "string" && rawExperiences.trim().length > 0
      ? [rawExperiences]
      : [];

  if (expArray.length === 0) {
    return {
      valid: false,
      field: "preferredExperiences",
      error: "Please select at least one preferred gaming experience.",
    };
  }

  const normalizedSet = new Set<GamingExperience>();
  for (const item of expArray) {
    const val = String(item ?? "").trim();
    if (!ALLOWED_SET.has(val)) {
      return {
        valid: false,
        field: "preferredExperiences",
        error: `Invalid gaming experience selection: "${val}".`,
      };
    }
    normalizedSet.add(val as GamingExperience);
  }

  // Preserve canonical brand order
  const preferredExperiences = ALLOWED_GAMING_EXPERIENCES.filter((exp) =>
    normalizedSet.has(exp)
  );

  const handleCheck = sanitizeSocialHandle(payload.socialHandle);
  if (!handleCheck.valid) {
    return {
      valid: false,
      field: "socialHandle",
      error: handleCheck.error,
    };
  }

  return {
    valid: true,
    data: {
      fullName,
      email,
      phoneNumber: phoneCheck.normalized,
      preferredExperiences,
      socialHandle: handleCheck.sanitized,
    },
  };
}
