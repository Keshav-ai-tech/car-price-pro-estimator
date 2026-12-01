export const CONTACT_LIMITS = {
  NAME_MAX: 100,
  EMAIL_MAX: 255,
  PHONE_MAX: 20,
  MESSAGE_MAX: 2000,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIAN_MOBILE_RE = /^[6-9]\d{9}$/;

export interface ValidationOutcome<T> {
  ok: boolean;
  errorTitle?: string;
  errorDescription?: string;
  data?: T;
}

/** Validates contact form fields against PostgreSQL RLS constraints. */
export function validateContactSubmission(input: {
  name: string;
  email: string;
  phone: string;
  message: string;
}): ValidationOutcome<{ name: string; email: string; phone: string; message: string }> {
  const name = input.name.trim();
  const email = input.email.trim();
  const rawPhone = input.phone.trim();
  const message = input.message.trim();

  if (!name || !email || !rawPhone || !message) {
    return {
      ok: false,
      errorTitle: "Missing information",
      errorDescription: "Please fill all required fields.",
    };
  }
  if (name.length > CONTACT_LIMITS.NAME_MAX) {
    return {
      ok: false,
      errorTitle: "Name too long",
      errorDescription: `Name must be ${CONTACT_LIMITS.NAME_MAX} characters or fewer.`,
    };
  }
  if (email.length > CONTACT_LIMITS.EMAIL_MAX || !EMAIL_RE.test(email)) {
    return {
      ok: false,
      errorTitle: "Invalid email",
      errorDescription: "Please enter a valid email address.",
    };
  }

  // Only allow optional +91 / 91 / 0 prefix followed by digits/spaces/hyphens
  if (!/^(?:\+?91[\s-]?)?[0]?[6-9][\d\s-]{9,13}$/.test(rawPhone)) {
    return {
      ok: false,
      errorTitle: "Invalid phone",
      errorDescription: "Please enter a valid 10-digit Indian mobile number.",
    };
  }
  const normalizedDigits = rawPhone.replace(/\D/g, "").slice(-10);
  if (!INDIAN_MOBILE_RE.test(normalizedDigits) || rawPhone.length > CONTACT_LIMITS.PHONE_MAX) {
    return {
      ok: false,
      errorTitle: "Invalid phone",
      errorDescription: "Please enter a valid 10-digit mobile number.",
    };
  }
  if (message.length > CONTACT_LIMITS.MESSAGE_MAX) {
    return {
      ok: false,
      errorTitle: "Message too long",
      errorDescription: `Message must be ${CONTACT_LIMITS.MESSAGE_MAX} characters or fewer.`,
    };
  }

  return {
    ok: true,
    data: { name, email, phone: normalizedDigits, message },
  };
}

/** Validates lead modal fields against PostgreSQL RLS constraints. */
export function validateLeadSubmission(input: {
  contactMethod: "phone" | "email";
  name: string;
  phone: string;
  email: string;
}): ValidationOutcome<{ name: string | null; phone: string | null; email: string | null }> {
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedPhone = input.phone.trim();

  if (trimmedName.length > CONTACT_LIMITS.NAME_MAX) {
    return {
      ok: false,
      errorTitle: "Name too long",
      errorDescription: `Name must be ${CONTACT_LIMITS.NAME_MAX} characters or fewer.`,
    };
  }
  if (input.contactMethod === "phone" && !INDIAN_MOBILE_RE.test(trimmedPhone)) {
    return {
      ok: false,
      errorTitle: "Invalid phone number",
      errorDescription: "Please enter a valid 10-digit mobile number",
    };
  }
  if (
    input.contactMethod === "email" &&
    (trimmedEmail.length > CONTACT_LIMITS.EMAIL_MAX || !EMAIL_RE.test(trimmedEmail))
  ) {
    return {
      ok: false,
      errorTitle: "Invalid email",
      errorDescription: "Please enter a valid email address",
    };
  }

  return {
    ok: true,
    data: {
      name: trimmedName || null,
      phone: input.contactMethod === "phone" ? trimmedPhone : null,
      email: input.contactMethod === "email" ? trimmedEmail : null,
    },
  };
}
