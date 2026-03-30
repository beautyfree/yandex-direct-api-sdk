import type { YesNoEnum } from './common';
import type {
  ReportsFieldNamesForReportType,
  ReportsFilterFieldForReportType,
  ReportsOrderByFieldForReportType,
} from './reports-field-mappings.generated';
import type { ReportsReportType } from './reports-report-type';

export type { ReportsReportType };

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

/** Filter row using any known API field name (see `ReportsFilterItemFor` for report-type-specific fields). */
export interface ReportsFilterItem {
  Field: ReportsFieldName;
  Operator: ReportsFilterOperator;
  Values: [string, ...string[]];
}

export interface ReportsFilterItemFor<R extends ReportsReportType> {
  Field: ReportsFilterFieldForReportType<R>;
  Operator: ReportsFilterOperator;
  Values: [string, ...string[]];
}

export interface ReportsSelectionCriteriaCustomDateFor<R extends ReportsReportType> {
  DateFrom: string;
  DateTo: string;
  Filter?: [ReportsFilterItemFor<R>, ...ReportsFilterItemFor<R>[]];
}

export interface ReportsSelectionCriteriaNonCustomDateFor<R extends ReportsReportType> {
  // For non-CUSTOM_DATE values, DateFrom/DateTo are not allowed (spec note).
  Filter?: [ReportsFilterItemFor<R>, ...ReportsFilterItemFor<R>[]];
}

/** Order-by row using any known API field name (see `ReportsOrderByItemFor` for report-type-specific fields). */
export interface ReportsOrderByItem {
  Field: ReportsFieldName;
  SortOrder?: ReportsSortOrder;
}

export interface ReportsOrderByItemFor<R extends ReportsReportType> {
  Field: ReportsOrderByFieldForReportType<R>;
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

/**
 * Reports fields from report-format docs (+ a few filter-only fields used in compatibility/type docs).
 */
export type ReportsFieldName =
  | 'AdFormat'
  | 'AdGroupId'
  | 'AdGroupName'
  | 'AdID'
  | 'AdId'
  | 'AdNetworkType'
  | 'Age'
  | 'AvgClickPosition'
  | 'AvgCpc'
  | 'AvgCpm'
  | 'AvgEffectiveBid'
  | 'AvgImpressionFrequency'
  | 'AvgImpressionPosition'
  | 'AvgPageviews'
  | 'AvgTrafficVolume'
  | 'AvgVideoCompleteCost'
  | 'BounceRate'
  | 'Bounces'
  | 'CampaignID'
  | 'CampaignId'
  | 'CampaignName'
  | 'CampaignUrlPath'
  | 'CampaignType'
  | 'CarrierType'
  | 'Clicks'
  | 'ClickType'
  | 'ClientLogin'
  | 'ConversionRate'
  | 'Conversions'
  | 'Cost'
  | 'CostPerConversion'
  | 'CPV'
  | 'Criteria'
  | 'CriteriaId'
  | 'CriteriaType'
  | 'Criterion'
  | 'CriterionId'
  | 'CriterionType'
  | 'Ctr'
  | 'Date'
  | 'Device'
  | 'ExternalNetworkName'
  | 'Gender'
  | 'GoalsRoi'
  | 'ImpressionReach'
  | 'Impressions'
  | 'IncomeGrade'
  | 'LocationOfPresenceId'
  | 'LocationOfPresenceName'
  | 'MatchedKeyword'
  | 'MatchType'
  | 'MobilePlatform'
  | 'Month'
  | 'Placement'
  | 'Profit'
  | 'PurchaseRevenue'
  | 'PurchaseProfit'
  | 'PurchaseGoalsRoi'
  | 'Quarter'
  | 'Query'
  | 'Revenue'
  | 'RlAdjustmentId'
  | 'Sessions'
  | 'Slot'
  | 'TargetingCategory'
  | 'TargetingLocationId'
  | 'TargetingLocationName'
  | 'VideoComplete'
  | 'VideoCompleteRate'
  | 'VideoFirstQuartile'
  | 'VideoFirstQuartileRate'
  | 'VideoMidpoint'
  | 'VideoMidpointRate'
  | 'VideoThirdQuartile'
  | 'VideoThirdQuartileRate'
  | 'VideoViews'
  | 'VideoViewsRate'
  | 'Week'
  | 'WeightedCtr'
  | 'WeightedImpressions'
  | 'Year'
  | 'AudienceTargetId'
  | 'DynamicTextAdTargetId'
  | 'Keyword'
  | 'SmartAdTargetId';

export interface ReportsPage {
  Limit: number;
  Offset?: number;
}

type IncludesValue<
  TTuple extends readonly ReportsFieldName[],
  TValue extends ReportsFieldName,
> = TValue extends TTuple[number] ? true : false;

type NonReachReportType = Exclude<ReportsReportType, 'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'>;

type ReportsReportDefinitionBase<
  R extends ReportsReportType,
  FieldNames extends readonly ReportsFieldName[] & readonly ReportsFieldNamesForReportType<R>[],
> = {
  /**
   * Columns in the report. Required and must contain at least one item.
   * Allowed columns depend on `ReportType` (see fields-list in API docs; generated as `ReportsFieldNamesForReportType<R>`).
   */
  FieldNames: FieldNames extends readonly [ReportsFieldName, ...ReportsFieldName[]]
    ? FieldNames
    : [ReportsFieldNamesForReportType<R>, ...ReportsFieldNamesForReportType<R>[]];

  ReportName: string;
  ReportType: R;
  Format: ReportsFormat;
  IncludeVAT: YesNoEnum;
  /** Deprecated by API docs and optional in the request spec. */
  IncludeDiscount?: YesNoEnum;

  Goals?: [string, ...string[]];
  AttributionModels?: [ReportsAttributionModel, ...ReportsAttributionModel[]];

  OrderBy?: [ReportsOrderByItemFor<R>, ...ReportsOrderByItemFor<R>[]];
  Page?: ReportsPage;
};

type ReportsReportDefinitionNonReach<
  FieldNames extends readonly ReportsFieldName[] = readonly ReportsFieldName[],
> = NonReachReportType extends infer R
  ? R extends NonReachReportType
    ? ReportsReportDefinitionBase<R, FieldNames & readonly ReportsFieldNamesForReportType<R>[]> &
        (
          | {
              ReportType: R;
              DateRangeType: 'CUSTOM_DATE';
              SelectionCriteria: ReportsSelectionCriteriaCustomDateFor<R>;
            }
          | {
              ReportType: R;
              DateRangeType: Exclude<ReportsDateRangeType, 'CUSTOM_DATE'>;
              SelectionCriteria: ReportsSelectionCriteriaNonCustomDateFor<R>;
            }
        )
    : never
  : never;

type ReportsReportDefinitionReach<FieldNames extends readonly ReportsFieldName[]> =
  | (ReportsReportDefinitionBase<
      'REACH_AND_FREQUENCY_PERFORMANCE_REPORT',
      FieldNames & readonly ReportsFieldNamesForReportType<'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'>[]
    > & {
      ReportType: 'REACH_AND_FREQUENCY_PERFORMANCE_REPORT';
      FieldNames: IncludesValue<
        FieldNames extends readonly [ReportsFieldName, ...ReportsFieldName[]]
          ? FieldNames
          : [ReportsFieldName, ...ReportsFieldName[]],
        'CampaignId'
      > extends true
        ? FieldNames extends readonly [ReportsFieldName, ...ReportsFieldName[]]
          ? FieldNames
          : [
              ReportsFieldNamesForReportType<'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'>,
              ...ReportsFieldNamesForReportType<'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'>[],
            ]
        : never;
      DateRangeType: 'CUSTOM_DATE';
      SelectionCriteria: ReportsSelectionCriteriaCustomDateFor<'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'>;
    })
  | (ReportsReportDefinitionBase<
      'REACH_AND_FREQUENCY_PERFORMANCE_REPORT',
      FieldNames & readonly ReportsFieldNamesForReportType<'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'>[]
    > & {
      ReportType: 'REACH_AND_FREQUENCY_PERFORMANCE_REPORT';
      FieldNames: IncludesValue<
        FieldNames extends readonly [ReportsFieldName, ...ReportsFieldName[]]
          ? FieldNames
          : [ReportsFieldName, ...ReportsFieldName[]],
        'CampaignId'
      > extends true
        ? FieldNames extends readonly [ReportsFieldName, ...ReportsFieldName[]]
          ? FieldNames
          : [
              ReportsFieldNamesForReportType<'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'>,
              ...ReportsFieldNamesForReportType<'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'>[],
            ]
        : never;
      DateRangeType: Exclude<ReportsDateRangeType, 'CUSTOM_DATE'>;
      SelectionCriteria: ReportsSelectionCriteriaNonCustomDateFor<'REACH_AND_FREQUENCY_PERFORMANCE_REPORT'>;
    });

export type ReportsReportDefinition<
  FieldNames extends readonly ReportsFieldName[] = readonly ReportsFieldName[],
> = ReportsReportDefinitionNonReach<FieldNames> | ReportsReportDefinitionReach<FieldNames>;

export interface ReportsRequestBody<
  FieldNames extends readonly ReportsFieldName[] = readonly ReportsFieldName[],
> {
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

export type ReportsRequestOptionsFor<
  TDefinition extends ReportsReportDefinition<readonly ReportsFieldName[]>,
> = TDefinition['ReportType'] extends 'SEARCH_QUERY_PERFORMANCE_REPORT'
  ? Omit<ReportsRequestOptions, 'processingMode'> & {
      processingMode?: Exclude<ReportsProcessingMode, 'online'>;
    }
  : ReportsRequestOptions;

export type ReportsTsvRowValue = string;

export interface ReportsTsvReportResult<FieldNames extends readonly ReportsFieldName[]> {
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

export type ReportsRequestResult<FieldNames extends readonly ReportsFieldName[]> =
  | ReportsTsvReportResult<FieldNames>
  | ReportsPendingResult;

// Re-export generated field-mapping helpers for advanced typing.
export type {
  ReportsFieldNamesForReportType,
  ReportsFilterFieldForReportType,
  ReportsOrderByFieldForReportType,
} from './reports-field-mappings.generated';
