import { BiologicRule } from '../types/regulatory';
import { SECTION_A_RULES } from './sectionARules';
import { SECTION_BI_RULES_PART_1 } from './sectionBIRulesPart1';
import { SECTION_BI_RULES_PART_2 } from './sectionBIRulesPart2';
import { SECTION_BI_RULES_PART_3 } from './sectionBIRulesPart3';
import { SECTION_BII_RULES_PART_1 } from './sectionBIIRulesPart1';
import { SECTION_BII_RULES_PART_2 } from './sectionBIIRulesPart2';
import { SECTION_BII_RULES_PART_3 } from './sectionBIIRulesPart3';
import { SECTION_BII_RULES_PART_4 } from './sectionBIIRulesPart4';
import { SECTION_CI_RULES } from './sectionCIRules';

export { SECTION_A_RULES, SECTION_CI_RULES };

export const SECTION_BI_RULES: BiologicRule[] = [
  ...SECTION_BI_RULES_PART_1,
  ...SECTION_BI_RULES_PART_2,
  ...SECTION_BI_RULES_PART_3,
];

export const SECTION_BII_RULES: BiologicRule[] = [
  ...SECTION_BII_RULES_PART_1,
  ...SECTION_BII_RULES_PART_2,
  ...SECTION_BII_RULES_PART_3,
  ...SECTION_BII_RULES_PART_4,
];

export const ALL_BIOLOGICS_RULES: BiologicRule[] = [
  ...SECTION_A_RULES,
  ...SECTION_BI_RULES,
  ...SECTION_BII_RULES,
  ...SECTION_CI_RULES,
];
