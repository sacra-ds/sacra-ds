/**
 * Single source of truth for the group's identity/contact data.
 * Replaces lib/profile.ts. Import only the fields a component needs.
 * The site URL/base live in astro.config.mjs (read via Astro.site / withBase).
 */

export const groupName = 'KUHGU Lab';
export const groupNameJp = 'データ理学仮説創出ユニット';
export const wordmark = 'KU Hypothesis Generation Unit'; // header brand
export const monogram = 'KUHGU'; // footer colophon

export const tagline = 'Developing new ways to generate scientific hypotheses from data'; // TODO
export const parentOrg = 'Kyoto University';

export const email = 'sacra.rs.datascience@gmail.com';
export const githubOrgUrl = 'https://github.com/sacra-ds';
export const sacraUrl = 'https://sci.kyoto-u.ac.jp/ja/SACRA/rsec';

export const profileLinks = [
  { label: 'Email', href: `mailto:${email}` },
  { label: 'GitHub', href: githubOrgUrl },
  { label: 'SACRA-Research', href: sacraUrl },
];

// SEO
export const knowsAbout = [
  'data science',
  'hypothesis generation',
  'interdisciplinary science',
];
export const seoKeywords =
  'Data Science Hypothesis Generation Unit, SACRA, Kyoto University, data science, geometric data analysis, research group';