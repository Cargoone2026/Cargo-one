/** Prompt 3 — shared "Did you mean…?" email typo helper (same map as web EmailVerification.jsx + backend email_check.py). */
export const DOMAIN_FIXES: Record<string, string> = {
  "gmial.com": "gmail.com", "gamil.com": "gmail.com", "gmal.com": "gmail.com", "gmai.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmail.co": "hotmail.co.uk", "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com", "outloo.com": "outlook.com", "outlook.co": "outlook.com",
  "yaho.co.uk": "yahoo.co.uk", "yahoo.co": "yahoo.co.uk", "yaho.com": "yahoo.com", "yahoo.con": "yahoo.com",
  "icloud.co": "icloud.com", "iclod.com": "icloud.com", "icloud.con": "icloud.com",
  "gnail.com": "gmail.com", "gmaill.com": "gmail.com", "gmail.cm": "gmail.com", "gmail.om": "gmail.com",
  "gmail.comm": "gmail.com", "gmail.co.uk": "gmail.com", "gmali.com": "gmail.com", "gmsil.com": "gmail.com",
  "gmil.com": "gmail.com", "gmaio.com": "gmail.com", "gmail.cpm": "gmail.com", "googlemail.co": "googlemail.com",
  "hotmai.com": "hotmail.com", "hotmail.cm": "hotmail.com", "hotmil.com": "hotmail.com", "hotmali.com": "hotmail.com",
  "hotmail.couk": "hotmail.co.uk", "hotmail.co.um": "hotmail.co.uk", "hitmail.com": "hotmail.com",
  "outllok.com": "outlook.com", "outlook.con": "outlook.com", "outlook.cm": "outlook.com", "otlook.com": "outlook.com",
  "live.co": "live.co.uk", "live.con": "live.com",
  "yahooo.com": "yahoo.com", "yahoo.cm": "yahoo.com", "yhoo.com": "yahoo.com", "yahoo.couk": "yahoo.co.uk",
  "icoud.com": "icloud.com", "icloud.cm": "icloud.com", "iclould.com": "icloud.com",
  "btinternet.co": "btinternet.com", "btinterent.com": "btinternet.com", "btinternet.con": "btinternet.com",
  "aol.co": "aol.com", "aol.con": "aol.com",
};

const TLD_FIXES: [string, string][] = [[".couk", ".co.uk"], [".co.um", ".co.uk"], [".org.um", ".org.uk"], [".con", ".com"], [".cmo", ".com"], [".comm", ".com"]];
const PROVIDERS = ["gmail", "googlemail", "hotmail", "outlook", "live", "yahoo", "icloud", "me", "aol", "btinternet", "sky", "virginmedia"];

function fixTld(domain: string): string | null {
  const hit = TLD_FIXES.find(([bad]) => domain.endsWith(bad));
  if (hit) return domain.slice(0, -hit[0].length) + hit[1];
  if (domain.endsWith(".cm") && PROVIDERS.includes(domain.slice(0, -3))) return `${domain.slice(0, -3)}.com`;
  return null;
}

export function suggestEmail(email: string | null | undefined): string | null {
  const [local, domain] = (email || "").trim().split("@");
  const d = (domain || "").toLowerCase();
  const fix = local && d ? DOMAIN_FIXES[d] || fixTld(d) : null;
  return fix ? `${local}@${fix}` : null;
}
