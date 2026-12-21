// =============================================================
// CASE STUDIES
// One file per case study in data/case-studies/, all in the same
// template (data/caseStudyTypes.ts). The order here is the order
// of the home-page cards and of the "Next case study" links.
//
// To add a project: copy a file in data/case-studies/, fill it in,
// and add it to the array below.
// =============================================================

import type { CaseStudy } from './caseStudyTypes';
import { adiwarnaPratama } from './case-studies/adiwarna-pratama';
import { sisterBkdCat } from './case-studies/sister-bkd-cat';
import { appiks } from './case-studies/appiks';
import { accountingWorksheet } from './case-studies/accounting-worksheet';

export type { Block, CaseStudy } from './caseStudyTypes';

export const caseStudies: CaseStudy[] = [adiwarnaPratama, sisterBkdCat, appiks, accountingWorksheet];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function getNeighbours(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return {
    prev: caseStudies[(i - 1 + caseStudies.length) % caseStudies.length],
    next: caseStudies[(i + 1) % caseStudies.length],
  };
}
