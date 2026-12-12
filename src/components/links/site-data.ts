import { content } from "@/data/content";
import { profile } from "@/data/profile";

export type Language = "fr" | "en";
export type Localized = string | Record<Language, string>;
export type SiteLink = {
  url: string;
  kind?: string;
  label?: Localized;
  detail?: Localized;
  sameTab?: boolean;
  done?: string;
};
export type SiteItem = {
  name: string;
  icon: string;
  platforms?: Localized;
  subtitle?: Localized;
  description: Localized;
  code?: string;
  links: SiteLink[];
};
export type Collab = SiteItem & { id: string; home?: boolean };

export const apps: Record<string, SiteItem> = content.apps;
export const collaborations: Collab[] = content.collabs;

export function localize(value: Localized | undefined, language: Language): string {
  const text = typeof value === "string" ? value : value?.[language] ?? "";
  return language === "fr"
    ? text.replace(/ ([:;!?»])/g, "\u202f$1").replace(/« /g, "«\u202f")
    : text;
}

export function translate(
  language: Language,
  key: string,
  variables: Record<string, string> = {},
) {
  const dictionary: Record<string, string> = content.i18n[language];
  let text =
    key === "name"
      ? profile.fullName
      : key === "bio"
        ? profile.bio[language]
        : dictionary[key] ?? key;
  variables = { fullName: profile.fullName, city: profile.city, ...variables };
  for (const [name, value] of Object.entries(variables)) {
    text = text.replace(`{${name}}`, value);
  }
  return localize(text, language);
}

export function getSheetItem(key: string | null, language: Language): SiteItem | null {
  if (!key) return null;
  if (key === "contact") {
    return {
      name: translate(language, "contact"),
      icon: content.contact.icon,
      subtitle: translate(language, "contactSub"),
      description: translate(language, "contactDesc"),
      links: [
        {
          url: "/contact.vcf",
          label: translate(language, "contactSave"),
          detail: translate(language, "contactSaveDetail"),
          done: translate(language, "contactSaved"),
        },
        {
          url: `mailto:${profile.email}`,
          label: translate(language, "contactEmail"),
          detail: profile.email,
          sameTab: true,
        },
        {
          url: `tel:${profile.phone}`,
          label: translate(language, "contactCall"),
          detail: profile.phone.replace(
            /^(\+237)(\d{3})(\d{3})(\d{3})$/,
            "$1 $2 $3 $4",
          ),
          sameTab: true,
        },
        ...(profile.portfolio
          ? [
              {
                url: profile.portfolio,
                label: translate(language, "contactWebsite"),
                detail: new URL(profile.portfolio).hostname,
              },
            ]
          : []),
      ],
    };
  }
  return key.startsWith("collab:")
    ? (collaborations.find((c) => c.id === key.slice(7)) ?? null)
    : (apps[key] ?? null);
}

export function groupedCollaborations(items: Collab[] = collaborations) {
  return items.filter((item) => !item.home && item.links[0]?.url);
}
