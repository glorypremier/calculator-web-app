export const GENDERS = ["M", "F"] as const;

export type Gender = (typeof GENDERS)[number];

export const GENDER_LABELS: Record<Gender, string> = { M: "Pria", F: "Wanita" };

export function participantLabel(age: number | undefined, gender: Gender) {
  return age === undefined
    ? `Usia belum diisi, ${GENDER_LABELS[gender]}`
    : `${age} tahun, ${GENDER_LABELS[gender]}`;
}
