import type { YesNoEnum } from './common';

export type ReportsProcessingMode = 'online' | 'offline' | 'auto';

export type ReportsFormat = 'TSV';

export type ReportsSortOrder = 'ASCENDING' | 'DESCENDING';

export type ReportsDateRangeType =
  | 'TODAY'
  | 'YESTERDAY'
  | 'LAST_3_DAYS'
  | 'LAST_5_DAYS'
  | 'LAST_7_DAYS'
  | 'LAST_14_DAYS'
  | 'LAST_30_DAYS'
  | 'LAST_90_DAYS'
  | 'LAST_365_DAYS'
  | 'THIS_WEEK_MON_TODAY'
  | 'THIS_WEEK_SUN_TODAY'
  | 'LAST_WEEK'
  | 'LAST_BUSINESS_WEEK'
  | 'LAST_WEEK_SUN_SAT'
  | 'THIS_MONTH'
  | 'LAST_MONTH'
  | 'ALL_TIME'
  | 'CUSTOM_DATE'
  | 'AUTO';

export type ReportsReportType =
  | 'ACCOUNT_PERFORMANCE_REPORT'
  | 'CAMPAIGN_PERFORMANCE_REPORT'
  | 'ADGROUP_PERFORMANCE_REPORT'
  | 'AD_PERFORMANCE_REPORT'
  | 'CRITERIA_PERFORMANCE_REPORT'
  | 'CUSTOM_REPORT'
  | 'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'
  | 'SEARCH_QUERY_PERFORMANCE_REPORT';

export type ReportsFilterOperator =
  | 'EQUALS'
  | 'NOT_EQUALS'
  | 'IN'
  | 'NOT_IN'
  | 'LESS_THAN'
  | 'GREATER_THAN'
  | 'STARTS_WITH_IGNORE_CASE'
  | 'DOES_NOT_START_WITH_IGNORE_CASE'
  | 'STARTS_WITH_ANY_IGNORE_CASE'
  | 'DOES_NOT_START_WITH_ALL_IGNORE_CASE';

export interface ReportsFilterItem {
  Field: string;
  Operator: ReportsFilterOperator;
  Values: [string, ...string[]];
}

export interface ReportsSelectionCriteriaCustomDate {
  DateFrom: string;
  DateTo: string;
  Filter?: [ReportsFilterItem, ...ReportsFilterItem[]];
}

export interface ReportsSelectionCriteriaNonCustomDate {
  // For non-CUSTOM_DATE values, DateFrom/DateTo are not allowed (spec note).
  Filter?: [ReportsFilterItem, ...ReportsFilterItem[]];
}

export interface ReportsOrderByItem {
  Field: string;
  SortOrder?: ReportsSortOrder;
}

export type ReportsAttributionModel =
  | 'FC'
  | 'LC'
  | 'LSC'
  | 'LYDC'
  | 'FCCD'
  | 'LSCCD'
  | 'LYDCCD'
  | 'AUTO';

export interface ReportsPage {
  Limit: number;
  Offset?: number;
}

type ReportsReportDefinitionBase<FieldNames extends readonly string[]> = {
  /**
   * Columns in the report. Required and must contain at least one item.
   */
  FieldNames: FieldNames extends readonly [string, ...string[]] ? FieldNames : [string, ...string[]];

  ReportName: string;
  ReportType: ReportsReportType;
  Format: ReportsFormat;
  IncludeVAT: YesNoEnum;
  /** Deprecated by API docs and optional in the request spec. */
  IncludeDiscount?: YesNoEnum;

  Goals?: [string, ...string[]];
  AttributionModels?: [ReportsAttributionModel, ...ReportsAttributionModel[]];

  OrderBy?: [ReportsOrderByItem, ...ReportsOrderByItem[]];
  Page?: ReportsPage;
};

export type ReportsReportDefinition<
  FieldNames extends readonly string[] = readonly string[],
> =
  | (ReportsReportDefinitionBase<FieldNames> & {
      DateRangeType: 'CUSTOM_DATE';
      SelectionCriteria: ReportsSelectionCriteriaCustomDate;
    })
  | (ReportsReportDefinitionBase<FieldNames> & {
      DateRangeType: Exclude<ReportsDateRangeType, 'CUSTOM_DATE'>;
      SelectionCriteria: ReportsSelectionCriteriaNonCustomDate;
    });

export interface ReportsRequestBody<FieldNames extends readonly string[] = readonly string[]> {
  params: ReportsReportDefinition<FieldNames>;
}

export interface ReportsRequestOptions {
  processingMode?: ReportsProcessingMode;

  /**
   * Per API docs, only `returnMoneyInMicros: false` affects behavior.
   * If set to false, monetary values in the report are returned with up to two decimal points.
   * If omitted (or true), this header is not sent and values are returned in micros.
   */
  returnMoneyInMicros?: boolean;

  skipReportHeader?: boolean;
  skipColumnHeader?: boolean;
  skipReportSummary?: boolean;

  /**
   * If `getReport` is polling offline, this is the maximum number of additional polls
   * after the initial request (status 201/202).
   */
  maxPollAttempts?: number;

  /**
   * Override waiting time between polls, in milliseconds.
   * If not set, the service uses the `retryIn` response header (seconds) when present.
   */
  pollDelayMs?: number;
}

export type ReportsTsvRowValue = string;

export interface ReportsTsvReportResult<FieldNames extends readonly string[]> {
  reportName?: string;
  dateFrom?: string;
  dateTo?: string;
  columns: FieldNames;
  rows: Array<{ [K in FieldNames[number]]: ReportsTsvRowValue }>;
  totalRows?: number;
}

export interface ReportsPendingResult {
  status: 201 | 202;
  requestId: string;
  retryInSeconds?: number;
  reportsInQueue?: number;
}

export type ReportsRequestResult<FieldNames extends readonly string[]> =
  | ReportsTsvReportResult<FieldNames>
  | ReportsPendingResult;

