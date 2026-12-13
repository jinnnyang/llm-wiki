/**
 * Shared list of selectable output-language values for any UI that
 * needs to ask the user "what language should the AI generate in?".
 *
 * Currently consumed by:
 *   - Settings → Output: post-create change of the preference
 *   - Create-Project dialog: required choice at project creation
 *     time so a fresh project never starts in the implicit
 *     "auto-detect from whatever text we see first" mode
 *
 * `value` strings are the exact tokens the rest of the codebase
 * compares against (`OutputLanguage` type in stores/wiki-store.ts);
 * keep them in sync. Labels mix the native script + the English
 * name so a user who can't read the native form still recognizes
 * the language.
 */
export const OUTPUT_LANGUAGE_OPTIONS = [
  { value: "auto", label: "Auto (detect from input/source)" },
  { value: "English", label: "English" },
  { value: "Chinese", label: "简体中文 (Simplified Chinese)" },
  { value: "Traditional Chinese", label: "繁體中文 (Traditional Chinese)" },
  { value: "Japanese", label: "日本語 (Japanese)" },
  { value: "Korean", label: "한국어 (Korean)" },
  { value: "Vietnamese", label: "Tiếng Việt (Vietnamese)" },
  { value: "French", label: "Français (French)" },
  { value: "German", label: "Deutsch (German)" },
  { value: "Spanish", label: "Español (Spanish)" },
  { value: "Portuguese", label: "Português (Portuguese)" },
  { value: "Italian", label: "Italiano (Italian)" },
  { value: "Russian", label: "Русский (Russian)" },
  { value: "Arabic", label: "العربية (Arabic)" },
  { value: "Persian", label: "فارسی (Persian / Farsi)" },
  { value: "Hindi", label: "हिन्दी (Hindi)" },
  { value: "Turkish", label: "Türkçe (Turkish)" },
  { value: "Dutch", label: "Nederlands (Dutch)" },
  { value: "Polish", label: "Polski (Polish)" },
  { value: "Czech", label: "Čeština (Czech)" },
  { value: "Swedish", label: "Svenska (Swedish)" },
  { value: "Indonesian", label: "Bahasa Indonesia (Indonesian)" },
  { value: "Thai", label: "ไทย (Thai)" },
  { value: "Ukrainian", label: "Українська (Ukrainian)" },
] as const

/** Canonical persisted values accepted by output-language settings. */
export type OutputLanguage = (typeof OUTPUT_LANGUAGE_OPTIONS)[number]["value"]

const OUTPUT_LANGUAGE_ALIASES: Record<string, OutputLanguage> = {
  auto: "auto",
  en: "English",
  "en-us": "English",
  "en-gb": "English",
  english: "English",
  zh: "Chinese",
  "zh-cn": "Chinese",
  "zh-hans": "Chinese",
  "zh-sg": "Chinese",
  chinese: "Chinese",
  "simplified chinese": "Chinese",
  "zh-tw": "Traditional Chinese",
  "zh-hk": "Traditional Chinese",
  "zh-hant": "Traditional Chinese",
  "traditional chinese": "Traditional Chinese",
  ja: "Japanese",
  japanese: "Japanese",
  ko: "Korean",
  korean: "Korean",
  vi: "Vietnamese",
  vietnamese: "Vietnamese",
  fr: "French",
  french: "French",
  de: "German",
  german: "German",
  es: "Spanish",
  spanish: "Spanish",
  pt: "Portuguese",
  portuguese: "Portuguese",
  it: "Italian",
  italian: "Italian",
  ru: "Russian",
  russian: "Russian",
  ar: "Arabic",
  arabic: "Arabic",
  fa: "Persian",
  persian: "Persian",
  hi: "Hindi",
  hindi: "Hindi",
  tr: "Turkish",
  turkish: "Turkish",
  nl: "Dutch",
  dutch: "Dutch",
  pl: "Polish",
  polish: "Polish",
  cs: "Czech",
  czech: "Czech",
  sv: "Swedish",
  swedish: "Swedish",
  id: "Indonesian",
  indonesian: "Indonesian",
  th: "Thai",
  thai: "Thai",
  uk: "Ukrainian",
  ukrainian: "Ukrainian",
}

/** Map legacy / ISO language codes to the canonical persisted values. */
export function normalizeOutputLanguage(value: string | null | undefined): OutputLanguage {
  const raw = (value ?? "").trim()
  if (!raw) return "auto"
  const canonical = OUTPUT_LANGUAGE_OPTIONS.find((option) => option.value === raw)
  if (canonical) return canonical.value
  return OUTPUT_LANGUAGE_ALIASES[raw.toLowerCase()] ?? "auto"
}
