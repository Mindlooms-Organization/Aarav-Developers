export const requirements = [
  "Civil construction",
  "Labour contracting",
  "Material-inclusive contracting",
  "Lock-and-key construction",
  "Turnkey projects",
  "Project management consultancy",
  "Steel fabrication",
  "Steel erection",
  "Infrastructure construction",
  "Other business enquiry",
] as const;

export const labels = {
  Name: "Full name",
  Company: "Company",
  Email: "Email",
  Telephone: "Telephone",
  Location: "Project location",
  Requirement: "Type of requirement",
  Brief: "Project description",
};

export type Field = keyof typeof labels;
export type Values = Record<Field, string>;
export type Errors = Partial<Values>;
export type Submission = Values & { Project: string; id: string; received: string };
export const fields = Object.keys(labels) as Field[];
export const limits: Record<Field, number> = {
  Name: 140, Company: 180, Email: 254, Telephone: 32,
  Location: 180, Requirement: 80, Brief: 4000,
};

export function validate(values: Values) {
  const errors: Errors = {};
  for (const key of fields) {
    const value = values[key].trim();
    if (!value) errors[key] = "This field is required.";
    else if (value.length > limits[key]) errors[key] = "Use at most " + limits[key] + " characters.";
  }
  if (!errors.Email && !/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/u.test(values.Email.trim())) {
    errors.Email = "Enter a valid email address.";
  }
  const number = values.Telephone.trim();
  const count = number.replace(/\D/g, "").length;
  if (!errors.Telephone && (!/^\+?[\d ().-]+$/.test(number) || count < 7 || count > 15)) {
    errors.Telephone = "Include 7 to 15 digits, with the country code if applicable.";
  }
  if (!requirements.some(option => option === values.Requirement)) {
    errors.Requirement = "Select a requirement.";
  }
  return errors;
}