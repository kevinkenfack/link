import { activeSocials, profile } from "@/data/profile";

const escape = (value: string) =>
  value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/([,;])/g, "\\$1");

/** Contact card visitors add to their phone, built from the profile config. */
export function buildVCard(p = profile, socials = activeSocials) {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${escape(p.fullName)}`,
    `N:${escape(p.lastName)};${escape(p.firstName)};;;`,
    `TITLE:${escape(p.title.en)}`,
    `TEL;TYPE=CELL,VOICE:${p.phone}`,
    `EMAIL;TYPE=INTERNET:${p.email}`,
    `PHOTO;VALUE=URI:${p.avatar}`,
    ...(p.portfolio ? [`URL:${p.portfolio}`] : []),
    ...socials.map((s) => `X-SOCIALPROFILE;type=${s.network}:${s.url}`),
    "END:VCARD",
    "",
  ].join("\r\n");
}
