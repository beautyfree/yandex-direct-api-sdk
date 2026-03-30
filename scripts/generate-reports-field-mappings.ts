/**
 * Generates `src/types/reports-field-mappings.generated.ts` from `api-docs/.../fields-list.md`.
 * Run: `bun scripts/generate-reports-field-mappings.ts`
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const FIELDS_LIST = join(root, 'api-docs/dev/direct/doc/en/fields-list.md');
const OUT_FILE = join(root, 'src/types/reports-field-mappings.generated.ts');

/** Field names that appear as row headers in fields-list.md (must match ReportsFieldName). */
const KNOWN_FIELD_NAMES: readonly string[] = [
  'AdFormat',
  'AdGroupId',
  'AdGroupName',
  'AdID',
  'AdId',
  'AdNetworkType',
  'Age',
  'AvgClickPosition',
  'AvgCpc',
  'AvgCpm',
  'AvgEffectiveBid',
  'AvgImpressionFrequency',
  'AvgImpressionPosition',
  'AvgPageviews',
  'AvgTrafficVolume',
  'AvgVideoCompleteCost',
  'BounceRate',
  'Bounces',
  'CampaignID',
  'CampaignId',
  'CampaignName',
  'CampaignUrlPath',
  'CampaignType',
  'CarrierType',
  'Clicks',
  'ClickType',
  'ClientLogin',
  'ConversionRate',
  'Conversions',
  'Cost',
  'CostPerConversion',
  'CPV',
  'Criteria',
  'CriteriaId',
  'CriteriaType',
  'Criterion',
  'CriterionId',
  'CriterionType',
  'Ctr',
  'Date',
  'Device',
  'ExternalNetworkName',
  'Gender',
  'GoalsRoi',
  'ImpressionReach',
  'Impressions',
  'IncomeGrade',
  'LocationOfPresenceId',
  'LocationOfPresenceName',
  'MatchedKeyword',
  'MatchType',
  'MobilePlatform',
  'Month',
  'Placement',
  'Profit',
  'PurchaseRevenue',
  'PurchaseProfit',
  'PurchaseGoalsRoi',
  'Quarter',
  'Query',
  'Revenue',
  'RlAdjustmentId',
  'Sessions',
  'Slot',
  'TargetingCategory',
  'TargetingLocationId',
  'TargetingLocationName',
  'VideoComplete',
  'VideoCompleteRate',
  'VideoFirstQuartile',
  'VideoFirstQuartileRate',
  'VideoMidpoint',
  'VideoMidpointRate',
  'VideoThirdQuartile',
  'VideoThirdQuartileRate',
  'VideoViews',
  'VideoViewsRate',
  'Week',
  'WeightedCtr',
  'WeightedImpressions',
  'Year',
  'AudienceTargetId',
  'DynamicTextAdTargetId',
  'Keyword',
  'SmartAdTargetId',
];

const KNOWN_SET = new Set(KNOWN_FIELD_NAMES);

/**
 * Non-account report types in fields-list column order.
 * The markdown table has 11 cells: Account (FieldNames, Filter, OrderBy) + 8 columns.
 * Columns 3–8 map to AD…REACH; columns 9–10 both correspond to SEARCH_QUERY (merged with OR).
 */
const REPORT_TYPES_SINGLE_COLUMN = [
  'AD_PERFORMANCE_REPORT',
  'ADGROUP_PERFORMANCE_REPORT',
  'CAMPAIGN_PERFORMANCE_REPORT',
  'CRITERIA_PERFORMANCE_REPORT',
  'CUSTOM_REPORT',
  'REACH_AND_FREQUENCY_PERFORMANCE_REPORT',
] as const;

type ReportTypeSingle = (typeof REPORT_TYPES_SINGLE_COLUMN)[number] | 'SEARCH_QUERY_PERFORMANCE_REPORT';

function normalizeRowTokens(raw: string[]): string[] {
  const out = [...raw];
  if (out.length === 10) {
    const last = out[out.length - 1]!;
    if (last === 'metric –' || last === 'segment –') {
      out[out.length - 1] = last.startsWith('metric') ? 'metric' : 'segment';
      out.push('–');
    } else {
      out.push('–');
    }
  }
  return out;
}

function isCellValue(token: string): boolean {
  if (token.startsWith('###') || token.startsWith('[')) return false;
  if (token === 'YesNo' || token === 'Previous' || token === 'Next') return false;
  return true;
}

function parseFieldRows(md: string): Map<string, string[]> {
  const lines = md.split(/\r?\n/);
  const rows = new Map<string, string[]>();
  let i = 0;
  while (i < lines.length) {
    const s = lines[i]!.trim();
    if (!KNOWN_SET.has(s)) {
      i += 1;
      continue;
    }
    const field = s;
    const vals: string[] = [];
    let j = i + 1;
    while (j < lines.length) {
      const t = lines[j]!.trim();
      if (!t) {
        j += 1;
        continue;
      }
      if (KNOWN_SET.has(t)) {
        break;
      }
      if (!isCellValue(t)) {
        break;
      }
      vals.push(t);
      if (vals.length >= 22) {
        break;
      }
      j += 1;
    }
    const normalized = normalizeRowTokens(vals);
    if (normalized.length !== 11) {
      console.warn(`Skipping ${field}: expected 11 cells after normalize, got ${normalized.length}`);
    } else {
      rows.set(field, normalized);
    }
    i = j;
  }
  return rows;
}

function fieldNamesAllowed(v: string): boolean {
  if (v === '–' || v === '-') return false;
  if (v === 'filter') return false;
  if (v.startsWith('metric')) return true;
  if (v === 'segment' || v === 'attribute' || v === 'metric') return true;
  if (v === '+') return true;
  return false;
}

function filterAllowed(v: string): boolean {
  if (v === '–' || v === '-') return false;
  if (v.startsWith('metric')) return true;
  if (v === 'segment' || v === 'attribute' || v === 'filter' || v === 'metric') return true;
  if (v === '+') return true;
  return false;
}

function orderByAllowed(v: string): boolean {
  if (v === '–' || v === '-') return false;
  if (v === 'filter') return false;
  if (v.startsWith('metric')) return true;
  if (v === 'segment' || v === 'attribute' || v === 'metric') return true;
  if (v === '+') return true;
  return false;
}

function mergeSearchCells(a: string, b: string): { fieldNames: boolean; filter: boolean; orderBy: boolean } {
  return {
    fieldNames: fieldNamesAllowed(a) || fieldNamesAllowed(b),
    filter: filterAllowed(a) || filterAllowed(b),
    orderBy: orderByAllowed(a) || orderByAllowed(b),
  };
}

function buildSets(rows: Map<string, string[]>) {
  const accountFn = new Set<string>();
  const accountFi = new Set<string>();
  const accountOb = new Set<string>();

  const perType: Record<
    ReportTypeSingle,
    { fieldNames: Set<string>; filter: Set<string>; orderBy: Set<string> }
  > = {
    AD_PERFORMANCE_REPORT: { fieldNames: new Set(), filter: new Set(), orderBy: new Set() },
    ADGROUP_PERFORMANCE_REPORT: { fieldNames: new Set(), filter: new Set(), orderBy: new Set() },
    CAMPAIGN_PERFORMANCE_REPORT: { fieldNames: new Set(), filter: new Set(), orderBy: new Set() },
    CRITERIA_PERFORMANCE_REPORT: { fieldNames: new Set(), filter: new Set(), orderBy: new Set() },
    CUSTOM_REPORT: { fieldNames: new Set(), filter: new Set(), orderBy: new Set() },
    REACH_AND_FREQUENCY_PERFORMANCE_REPORT: { fieldNames: new Set(), filter: new Set(), orderBy: new Set() },
    SEARCH_QUERY_PERFORMANCE_REPORT: { fieldNames: new Set(), filter: new Set(), orderBy: new Set() },
  };

  for (const [field, vals] of rows) {
    if (vals.length !== 11) continue;
    const a0 = vals[0]!;
    const a1 = vals[1]!;
    const a2 = vals[2]!;
    if (fieldNamesAllowed(a0)) accountFn.add(field);
    if (filterAllowed(a1)) accountFi.add(field);
    if (orderByAllowed(a2)) accountOb.add(field);

    for (let k = 0; k < REPORT_TYPES_SINGLE_COLUMN.length; k += 1) {
      const rt = REPORT_TYPES_SINGLE_COLUMN[k]!;
      const cell = vals[3 + k]!;
      if (fieldNamesAllowed(cell)) perType[rt]!.fieldNames.add(field);
      if (filterAllowed(cell)) perType[rt]!.filter.add(field);
      if (orderByAllowed(cell)) perType[rt]!.orderBy.add(field);
    }

    const searchMerged = mergeSearchCells(vals[9]!, vals[10]!);
    if (searchMerged.fieldNames) perType.SEARCH_QUERY_PERFORMANCE_REPORT!.fieldNames.add(field);
    if (searchMerged.filter) perType.SEARCH_QUERY_PERFORMANCE_REPORT!.filter.add(field);
    if (searchMerged.orderBy) perType.SEARCH_QUERY_PERFORMANCE_REPORT!.orderBy.add(field);
  }

  return {
    account: { fieldNames: accountFn, filter: accountFi, orderBy: accountOb },
    perType,
  };
}

function toUnionLiteral(set: Set<string>): string {
  const sorted = [...set].sort();
  return sorted.map((s) => JSON.stringify(s)).join(' | ');
}

const REPORT_TYPE_EXPORT_ALIASES: Record<
  Exclude<ReportTypeSingle, 'ACCOUNT_PERFORMANCE_REPORT'>,
  { fieldNames: string; filter: string; orderBy: string }
> = {
  AD_PERFORMANCE_REPORT: {
    fieldNames: 'ReportsFieldNamesAdPerformanceReport',
    filter: 'ReportsFilterFieldAdPerformanceReport',
    orderBy: 'ReportsOrderByFieldAdPerformanceReport',
  },
  ADGROUP_PERFORMANCE_REPORT: {
    fieldNames: 'ReportsFieldNamesAdgroupPerformanceReport',
    filter: 'ReportsFilterFieldAdgroupPerformanceReport',
    orderBy: 'ReportsOrderByFieldAdgroupPerformanceReport',
  },
  CAMPAIGN_PERFORMANCE_REPORT: {
    fieldNames: 'ReportsFieldNamesCampaignPerformanceReport',
    filter: 'ReportsFilterFieldCampaignPerformanceReport',
    orderBy: 'ReportsOrderByFieldCampaignPerformanceReport',
  },
  CRITERIA_PERFORMANCE_REPORT: {
    fieldNames: 'ReportsFieldNamesCriteriaPerformanceReport',
    filter: 'ReportsFilterFieldCriteriaPerformanceReport',
    orderBy: 'ReportsOrderByFieldCriteriaPerformanceReport',
  },
  CUSTOM_REPORT: {
    fieldNames: 'ReportsFieldNamesCustomReport',
    filter: 'ReportsFilterFieldCustomReport',
    orderBy: 'ReportsOrderByFieldCustomReport',
  },
  REACH_AND_FREQUENCY_PERFORMANCE_REPORT: {
    fieldNames: 'ReportsFieldNamesReachAndFrequencyPerformanceReport',
    filter: 'ReportsFilterFieldReachAndFrequencyPerformanceReport',
    orderBy: 'ReportsOrderByFieldReachAndFrequencyPerformanceReport',
  },
  SEARCH_QUERY_PERFORMANCE_REPORT: {
    fieldNames: 'ReportsFieldNamesSearchQueryPerformanceReport',
    filter: 'ReportsFilterFieldSearchQueryPerformanceReport',
    orderBy: 'ReportsOrderByFieldSearchQueryPerformanceReport',
  },
};

function main(): void {
  const md = readFileSync(FIELDS_LIST, 'utf8');
  const rows = parseFieldRows(md);
  const sets = buildSets(rows);

  const parts: string[] = [];
  parts.push(`/**
 * AUTO-GENERATED FILE — do not edit by hand.
 * Source: api-docs/dev/direct/doc/en/fields-list.md
 * Generator: scripts/generate-reports-field-mappings.ts
 */

import type { ReportsReportType } from './reports-report-type';
`);

  const accountFn = toUnionLiteral(sets.account.fieldNames);
  const accountFi = toUnionLiteral(sets.account.filter);
  const accountOb = toUnionLiteral(sets.account.orderBy);

  parts.push(`export type ReportsFieldNamesAccountPerformanceReport = ${accountFn || 'never'};`);
  parts.push(`export type ReportsFilterFieldAccountPerformanceReport = ${accountFi || 'never'};`);
  parts.push(`export type ReportsOrderByFieldAccountPerformanceReport = ${accountOb || 'never'};`);

  const allReportTypes: ReportTypeSingle[] = [...REPORT_TYPES_SINGLE_COLUMN, 'SEARCH_QUERY_PERFORMANCE_REPORT'];
  const uniqueRt = [...new Set(allReportTypes)];

  for (const rt of uniqueRt) {
    const p = sets.perType[rt]!;
    const names = REPORT_TYPE_EXPORT_ALIASES[rt as keyof typeof REPORT_TYPE_EXPORT_ALIASES];
    const fn = toUnionLiteral(p.fieldNames);
    const fi = toUnionLiteral(p.filter);
    const ob = toUnionLiteral(p.orderBy);
    parts.push(`export type ${names.fieldNames} = ${fn || 'never'};`);
    parts.push(`export type ${names.filter} = ${fi || 'never'};`);
    parts.push(`export type ${names.orderBy} = ${ob || 'never'};`);
  }

  parts.push(`
export type ReportsFieldNamesForReportType<R extends ReportsReportType> =
  R extends 'ACCOUNT_PERFORMANCE_REPORT'
    ? ReportsFieldNamesAccountPerformanceReport
    : R extends 'AD_PERFORMANCE_REPORT'
      ? ReportsFieldNamesAdPerformanceReport
      : R extends 'ADGROUP_PERFORMANCE_REPORT'
        ? ReportsFieldNamesAdgroupPerformanceReport
        : R extends 'CAMPAIGN_PERFORMANCE_REPORT'
          ? ReportsFieldNamesCampaignPerformanceReport
          : R extends 'CRITERIA_PERFORMANCE_REPORT'
            ? ReportsFieldNamesCriteriaPerformanceReport
            : R extends 'CUSTOM_REPORT'
              ? ReportsFieldNamesCustomReport
              : R extends 'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'
                ? ReportsFieldNamesReachAndFrequencyPerformanceReport
                : R extends 'SEARCH_QUERY_PERFORMANCE_REPORT'
                  ? ReportsFieldNamesSearchQueryPerformanceReport
                  : never;

export type ReportsFilterFieldForReportType<R extends ReportsReportType> =
  R extends 'ACCOUNT_PERFORMANCE_REPORT'
    ? ReportsFilterFieldAccountPerformanceReport
    : R extends 'AD_PERFORMANCE_REPORT'
      ? ReportsFilterFieldAdPerformanceReport
      : R extends 'ADGROUP_PERFORMANCE_REPORT'
        ? ReportsFilterFieldAdgroupPerformanceReport
        : R extends 'CAMPAIGN_PERFORMANCE_REPORT'
          ? ReportsFilterFieldCampaignPerformanceReport
          : R extends 'CRITERIA_PERFORMANCE_REPORT'
            ? ReportsFilterFieldCriteriaPerformanceReport
            : R extends 'CUSTOM_REPORT'
              ? ReportsFilterFieldCustomReport
              : R extends 'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'
                ? ReportsFilterFieldReachAndFrequencyPerformanceReport
                : R extends 'SEARCH_QUERY_PERFORMANCE_REPORT'
                  ? ReportsFilterFieldSearchQueryPerformanceReport
                  : never;

export type ReportsOrderByFieldForReportType<R extends ReportsReportType> =
  R extends 'ACCOUNT_PERFORMANCE_REPORT'
    ? ReportsOrderByFieldAccountPerformanceReport
    : R extends 'AD_PERFORMANCE_REPORT'
      ? ReportsOrderByFieldAdPerformanceReport
      : R extends 'ADGROUP_PERFORMANCE_REPORT'
        ? ReportsOrderByFieldAdgroupPerformanceReport
        : R extends 'CAMPAIGN_PERFORMANCE_REPORT'
          ? ReportsOrderByFieldCampaignPerformanceReport
          : R extends 'CRITERIA_PERFORMANCE_REPORT'
            ? ReportsOrderByFieldCriteriaPerformanceReport
            : R extends 'CUSTOM_REPORT'
              ? ReportsOrderByFieldCustomReport
              : R extends 'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'
                ? ReportsOrderByFieldReachAndFrequencyPerformanceReport
                : R extends 'SEARCH_QUERY_PERFORMANCE_REPORT'
                  ? ReportsOrderByFieldSearchQueryPerformanceReport
                  : never;
`);

  writeFileSync(OUT_FILE, `${parts.join('\n\n')}\n`, 'utf8');
  console.log(`Wrote ${OUT_FILE} (${rows.size} field rows parsed)`);
}

main();
