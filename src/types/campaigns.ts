import type { LimitOffset, IdsCriteria, CurrencyEnum, YesNoEnum } from './common';
import type { AddResponse, DeleteResponse, UpdateResponse, ArchiveResponse, UnarchiveResponse, SuspendResponse, ResumeResponse } from './common';

// ---------------------------------------------------------------------------
// Campaigns service (top-level envelope types)
// ---------------------------------------------------------------------------

export type CampaignTypeEnum = 'TEXT_CAMPAIGN' | 'MOBILE_APP_CAMPAIGN' | 'CPM_BANNER_CAMPAIGN' | 'UNIFIED_CAMPAIGN' | 'UNKNOWN';
export type CampaignStateEnum = 'ARCHIVED' | 'CONVERTED' | 'ENDED' | 'OFF' | 'ON' | 'SUSPENDED' | 'UNKNOWN';
export type CampaignStatusSelectionEnum = 'ACCEPTED' | 'DRAFT' | 'MODERATION' | 'REJECTED' | 'UNKNOWN';
export type CampaignStatusPaymentEnum = 'DISALLOWED' | 'ALLOWED';

export type CampaignFieldEnum =
  | 'Id'
  | 'Name'
  | 'StartDate'
  | 'Type'
  | 'Status'
  | 'State'
  | 'StatusPayment'
  | 'StatusClarification'
  | 'SourceId'
  | 'Statistics'
  | 'Currency'
  | 'Funds'
  | 'RepresentedBy'
  | 'DailyBudget'
  | 'EndDate'
  | 'NegativeKeywords'
  | 'ExcludedSites'
  | 'TimeTargeting'
  | 'ClientInfo'
  | 'Notification'
  | 'BlockedIps'
  | 'ExcludedAudienceTargetIds'
  | 'TimeZone'
  | 'Geo'
  | 'MinusKeywords';

export type TextCampaignFieldEnum =
  | 'CounterIds'
  | 'RelevantKeywords'
  | 'Settings'
  | 'BiddingStrategy'
  | 'PriorityGoals'
  | 'AttributionModel'
  | 'PackageBiddingStrategy'
  | 'CanBeUsedAsPackageBiddingStrategySource'
  | 'NegativeKeywordSharedSetIds';

export type TextCampaignSearchStrategyPlacementTypesFieldEnum =
  | 'SearchResults'
  | 'ProductGallery'
  | 'DynamicPlaces';

export type MobileAppCampaignFieldEnum =
  | 'Settings'
  | 'BiddingStrategy'
  | 'PackageBiddingStrategy'
  | 'CanBeUsedAsPackageBiddingStrategySource'
  | 'NegativeKeywordSharedSetIds';

export type CpmBannerCampaignFieldEnum =
  | 'CounterIds'
  | 'FrequencyCap'
  | 'VideoTarget'
  | 'Settings'
  | 'BiddingStrategy'
  | 'ExcludedSitesForVideoAds';

export type UnifiedCampaignFieldEnum =
  | 'CounterIds'
  | 'Settings'
  | 'BiddingStrategy'
  | 'PriorityGoals'
  | 'TrackingParams'
  | 'AttributionModel'
  | 'PackageBiddingStrategy'
  | 'CanBeUsedAsPackageBiddingStrategySource';

export type UnifiedCampaignSearchStrategyPlacementTypesFieldEnum =
  | 'SearchResults'
  | 'ProductGallery'
  | 'DynamicPlaces'
  | 'Maps'
  | 'SearchOrganizationList';

export type UnifiedCampaignPackageBiddingStrategyPlatformsFieldEnum =
  | 'SearchResult'
  | 'ProductGallery'
  | 'Maps'
  | 'SearchOrganizationList'
  | 'Network'
  | 'DynamicPlaces';

export interface CampaignsStatistics {
  Clicks: number;
  Impressions: number;
}

export type CampaignsFundsModeEnum = 'CAMPAIGN_FUNDS' | 'SHARED_ACCOUNT_FUNDS';

export interface CampaignsCampaignFundsParam {
  Sum: number;
  Balance: number;
  BalanceBonus: number;
  SumAvailableForTransfer?: number;
}

export interface CampaignsSharedAccountFundsParam {
  Refund?: number;
  Spend?: number;
}

export interface CampaignsFundsParam {
  Mode: CampaignsFundsModeEnum;
  CampaignFunds?: CampaignsCampaignFundsParam;
  SharedAccountFunds?: CampaignsSharedAccountFundsParam;
}

export interface CampaignsAssistant {
  Manager?: string | null;
  Agency?: string | null;
}

export type CampaignsDailyBudgetModeEnum = 'STANDARD' | 'DISTRIBUTED';

export interface CampaignsDailyBudget {
  Amount: number;
  Mode: CampaignsDailyBudgetModeEnum;
}

interface CampaignsStringArray {
  Items: string[];
}

interface CampaignsLongArray {
  Items: number[];
}

export interface CampaignsSmsSettings {
  Events?: [CampaignsSmsEventEnum, ...CampaignsSmsEventEnum[]];
  TimeFrom?: string;
  TimeTo?: string;
}

export type CampaignsCheckPositionIntervalEnum = 15 | 30 | 60;
export type CampaignsSmsEventEnum = 'MONITORING' | 'MODERATION' | 'MONEY_IN' | 'MONEY_OUT' | 'FINISHED';

export interface CampaignsEmailSettings {
  Email?: string;
  CheckPositionInterval?: CampaignsCheckPositionIntervalEnum;
  WarningBalance?: number;
  SendAccountNews?: YesNoEnum;
  SendWarnings?: YesNoEnum;
}

export interface CampaignsNotification {
  SmsSettings?: CampaignsSmsSettings;
  EmailSettings?: CampaignsEmailSettings;
}

export interface CampaignsTimeTargetingOnPublicHolidays {
  SuspendOnHolidays: YesNoEnum;
  BidPercent?: number;
  StartHour?: number;
  EndHour?: number;
}

export interface CampaignsTimeTargeting {
  Schedule: CampaignsStringArray;
  ConsiderWorkingWeekends: YesNoEnum;
  HolidaysSchedule?: CampaignsTimeTargetingOnPublicHolidays | null;
}

export interface CampaignsGeo {
  Regions?: CampaignsLongArray;
}

export interface CampaignsSelectionCriteria {
  Ids?: [number, ...number[]];
  Types?: [CampaignTypeEnum, ...CampaignTypeEnum[]];
  States?: [CampaignStateEnum, ...CampaignStateEnum[]];
  Statuses?: [CampaignStatusSelectionEnum, ...CampaignStatusSelectionEnum[]];
  StatusesPayment?: [CampaignStatusPaymentEnum, ...CampaignStatusPaymentEnum[]];
}

export interface CampaignsGetParams {
  SelectionCriteria?: CampaignsSelectionCriteria;
  FieldNames: [CampaignFieldEnum, ...CampaignFieldEnum[]];

  // Type-specific field names (return only if the corresponding Types filter is selected)
  TextCampaignFieldNames?: [TextCampaignFieldEnum, ...TextCampaignFieldEnum[]];
  TextCampaignSearchStrategyPlacementTypesFieldNames?: [
    TextCampaignSearchStrategyPlacementTypesFieldEnum,
    ...TextCampaignSearchStrategyPlacementTypesFieldEnum[],
  ];

  MobileAppCampaignFieldNames?: [MobileAppCampaignFieldEnum, ...MobileAppCampaignFieldEnum[]];
  CpmBannerCampaignFieldNames?: [CpmBannerCampaignFieldEnum, ...CpmBannerCampaignFieldEnum[]];

  UnifiedCampaignFieldNames?: [UnifiedCampaignFieldEnum, ...UnifiedCampaignFieldEnum[]];
  UnifiedCampaignSearchStrategyPlacementTypesFieldNames?: [
    UnifiedCampaignSearchStrategyPlacementTypesFieldEnum,
    ...UnifiedCampaignSearchStrategyPlacementTypesFieldEnum[],
  ];
  UnifiedCampaignPackageBiddingStrategyPlatformsFieldNames?: [
    UnifiedCampaignPackageBiddingStrategyPlatformsFieldEnum,
    ...UnifiedCampaignPackageBiddingStrategyPlatformsFieldEnum[],
  ];

  Page?: LimitOffset;
}

export interface CampaignGetItem {
  Id?: number;
  Name?: string;
  StartDate?: string;
  Type?: CampaignTypeEnum;
  Status?: CampaignStatusSelectionEnum;
  State?: CampaignStateEnum;
  StatusPayment?: CampaignStatusPaymentEnum;
  StatusClarification?: string;
  SourceId?: number | null;
  Currency?: CurrencyEnum;
  Statistics?: CampaignsStatistics;
  Funds?: CampaignsFundsParam;
  RepresentedBy?: CampaignsAssistant;
  DailyBudget?: CampaignsDailyBudget | null;
  EndDate?: string | null;
  NegativeKeywords?: CampaignsStringArray | null;
  BlockedIps?: CampaignsStringArray | null;
  ExcludedSites?: CampaignsStringArray | null;
  ClientInfo?: string | null;
  Notification?: CampaignsNotification | null;
  TimeTargeting?: CampaignsTimeTargeting;
  ExcludedAudienceTargetIds?: CampaignsLongArray | null;
  Geo?: CampaignsGeo | null;
  MinusKeywords?: CampaignsStringArray | null;
  TimeZone?: string;
}

export interface CampaignsGetResult {
  Campaigns: CampaignGetItem[];
  LimitedBy?: number;
}

export type CampaignsAddParams<TCampaign extends object = object> = {
  Campaigns: [TCampaign, ...TCampaign[]];
};

export type CampaignsUpdateParams<TCampaign extends object = object> = {
  Campaigns: [TCampaign, ...TCampaign[]];
};

export type CampaignsDeleteParams = {
  SelectionCriteria: IdsCriteria;
};

export type CampaignsArchiveParams = CampaignsDeleteParams;
export type CampaignsUnarchiveParams = CampaignsDeleteParams;
export type CampaignsSuspendParams = CampaignsDeleteParams;
export type CampaignsResumeParams = CampaignsDeleteParams;

// Re-export common response types for convenience
export type CampaignsAddResponse = AddResponse;
export type CampaignsUpdateResponse = UpdateResponse;
export type CampaignsDeleteResponse = DeleteResponse;
export type CampaignsArchiveResponse = ArchiveResponse;
export type CampaignsUnarchiveResponse = UnarchiveResponse;
export type CampaignsSuspendResponse = SuspendResponse;
export type CampaignsResumeResponse = ResumeResponse;

