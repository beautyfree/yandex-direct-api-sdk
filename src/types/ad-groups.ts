import type { LimitOffset, YesNoEnum, AtLeastOne } from './common';

// ---------------------------------------------------------------------------
// Enums (string literal unions)
// ---------------------------------------------------------------------------

/** Type of ad group */
export type AdGroupTypesEnum =
  | 'TEXT_AD_GROUP'
  | 'MOBILE_APP_AD_GROUP'
  | 'DYNAMIC_TEXT_AD_GROUP'
  | 'CPM_BANNER_AD_GROUP'
  | 'CPM_VIDEO_AD_GROUP'
  | 'SMART_AD_GROUP'
  | 'UNIFIED_AD_GROUP';

/** Subtype of ad group */
export type AdGroupSubtypeEnum =
  | 'WEBPAGE'
  | 'FEED'
  | 'NONE'
  | 'KEYWORDS'
  | 'USER_PROFILE';

/** Ad group moderation / review status */
export type AdGroupStatusEnum =
  | 'ACCEPTED'
  | 'DRAFT'
  | 'MODERATION'
  | 'PREACCEPTED'
  | 'REJECTED';

/** Status values accepted in SelectionCriteria.Statuses (same values) */
export type AdGroupStatusSelectionEnum = AdGroupStatusEnum;

/** Serving status for the ad group */
export type ServingStatusEnum = 'ELIGIBLE' | 'RARELY_SERVED';

/** Status of the app icon moderation */
export type ModerationStatusEnum = 'ACCEPTED' | 'MODERATION' | 'REJECTED';

/** App icon status used for selection criteria filtering */
export type AdGroupAppIconStatusSelectionEnum = ModerationStatusEnum;

/** Device type for mobile app ad groups */
export type DeviceTypeEnum = 'DEVICE_TYPE_MOBILE' | 'DEVICE_TYPE_TABLET';

/** Carrier / connection type for mobile app ad groups */
export type CarrierEnum = 'WI_FI_ONLY' | 'WI_FI_AND_CELLULAR';

/** Mobile operating system type */
export type MobileOperatingSystemTypeEnum = 'IOS' | 'ANDROID' | 'OS_TYPE_UNKNOWN';

/** Availability of the app in the app store */
export type AppAvailabilityStatusEnum = 'UNPROCESSED' | 'AVAILABLE' | 'NOT_AVAILABLE';

/** Processing status for a domain URL or feed source */
export type SourceProcessingStatusEnum = 'EMPTY_RESULT' | 'PROCESSED' | 'UNKNOWN' | 'UNPROCESSED';

/** Source type for DynamicTextFeedAdGroup */
export type SourceTypeGetEnum = 'RETAIL_FEED' | 'UNKNOWN';

/** Autotargeting category */
export type AutotargetingCategoryEnum =
  | 'EXACT'
  | 'ALTERNATIVE'
  | 'COMPETITOR'
  | 'BROADER'
  | 'ACCESSORY';

// ---------------------------------------------------------------------------
// Field-name enums (used in the get request to choose returned fields)
// ---------------------------------------------------------------------------

/** Top-level ad group field names for the get method */
export type AdGroupFieldEnum =
  | 'Id'
  | 'Name'
  | 'CampaignId'
  | 'RegionIds'
  | 'RestrictedRegionIds'
  | 'NegativeKeywords'
  | 'NegativeKeywordSharedSetIds'
  | 'TrackingParams'
  | 'Status'
  | 'ServingStatus'
  | 'Type'
  | 'Subtype';

/** Field names for MobileAppAdGroup */
export type MobileAppAdGroupFieldEnum =
  | 'StoreUrl'
  | 'TargetDeviceType'
  | 'TargetCarrier'
  | 'TargetOperatingSystemVersion'
  | 'AppIconModeration'
  | 'AppOperatingSystemType'
  | 'AppAvailabilityStatus';

/** Field names for DynamicTextAdGroup (website source) */
export type DynamicTextAdGroupFieldEnum =
  | 'DomainUrl'
  | 'DomainUrlProcessingStatus'
  | 'AutotargetingCategories';

/** Field names for DynamicTextFeedAdGroup (feed source) */
export type DynamicTextFeedAdGroupFieldEnum =
  | 'Source'
  | 'FeedId'
  | 'SourceType'
  | 'SourceProcessingStatus'
  | 'AutotargetingCategories';

/** Field names for SmartAdGroup */
export type SmartAdGroupFieldEnum =
  | 'FeedId'
  | 'AdTitleSource'
  | 'AdBodySource';

/** Field names for TextAdGroupFeedParams */
export type TextAdGroupFeedParamsFieldEnum =
  | 'FeedId'
  | 'FeedCategoryIds';

/** Field names for UnifiedAdGroup */
export type UnifiedAdGroupFieldEnum = 'OfferRetargeting';

// ---------------------------------------------------------------------------
// Wrapper / helper types used by the API
// ---------------------------------------------------------------------------

export interface ArrayOfString {
  Items: string[];
}

export interface ArrayOfLong {
  Items: number[];
}

// ---------------------------------------------------------------------------
// Autotargeting categories items
// ---------------------------------------------------------------------------

export interface AutotargetingCategoryGetItem {
  Category: AutotargetingCategoryEnum;
  Value: YesNoEnum;
}

export interface AutotargetingCategoryAddItem {
  Category: AutotargetingCategoryEnum;
  Value: YesNoEnum;
}

export interface AutotargetingCategoryUpdateItem {
  Category: AutotargetingCategoryEnum;
  Value: YesNoEnum;
}

// ---------------------------------------------------------------------------
// ExtensionModeration
// ---------------------------------------------------------------------------

export interface ExtensionModeration {
  Status: ModerationStatusEnum;
  StatusClarification?: string;
}

// ---------------------------------------------------------------------------
// Type-specific GET structures
// ---------------------------------------------------------------------------

/** Parameters of a mobile app ad group (get response) */
export interface MobileAppAdGroupGet {
  StoreUrl?: string;
  TargetDeviceType?: DeviceTypeEnum[];
  TargetCarrier?: CarrierEnum;
  TargetOperatingSystemVersion?: string;
  AppIconModeration?: ExtensionModeration | null;
  AppOperatingSystemType?: MobileOperatingSystemTypeEnum;
  AppAvailabilityStatus?: AppAvailabilityStatusEnum;
}

/** Parameters of a dynamic text ad group with a website source (get response) */
export interface DynamicTextAdGroupGet {
  DomainUrl?: string;
  DomainUrlProcessingStatus?: SourceProcessingStatusEnum;
  AutotargetingCategories?: { Items: AutotargetingCategoryGetItem[] } | null;
}

/** Parameters of a dynamic text ad group with a feed source (get response) */
export interface DynamicTextFeedAdGroupGet {
  Source?: string;
  FeedId?: number;
  SourceType?: SourceTypeGetEnum;
  SourceProcessingStatus?: SourceProcessingStatusEnum;
  AutotargetingCategories?: { Items: AutotargetingCategoryGetItem[] } | null;
}

/** Parameters of a smart ad group (get response) */
export interface SmartAdGroupGet {
  FeedId?: number;
  AdTitleSource?: string | null;
  AdBodySource?: string | null;
}

/** Parameters of a Text & Image ads group feed params (get response) */
export interface TextAdGroupFeedParamsGet {
  FeedId?: number | null;
  FeedCategoryIds?: ArrayOfLong | null;
}

/** Parameters of a unified performance group (get response) */
export interface UnifiedAdGroupGet {
  OfferRetargeting?: YesNoEnum;
}

// ---------------------------------------------------------------------------
// AdGroupGetItem (the full item returned by get)
// ---------------------------------------------------------------------------

export interface AdGroupGetItem {
  /** ID of the ad group */
  Id?: number;
  /** Name of the group */
  Name?: string;
  /** The campaign ID */
  CampaignId?: number;
  /** IDs of regions where ad impressions are enabled or disabled */
  RegionIds?: number[];
  /** IDs of regions where ads will not be served due to legal restrictions */
  RestrictedRegionIds?: ArrayOfLong | null;
  /** Negative keywords shared by all the ad group's keywords */
  NegativeKeywords?: ArrayOfString | null;
  /** IDs of sets of negative keywords (max 3) */
  NegativeKeywordSharedSetIds?: ArrayOfLong | null;
  /** GET parameters for tracking traffic sources */
  TrackingParams?: string;
  /** Group status */
  Status?: AdGroupStatusEnum;
  /** Serving status for the ad group */
  ServingStatus?: ServingStatusEnum;
  /** Type of ad group */
  Type?: AdGroupTypesEnum;
  /** Subtype of ad group */
  Subtype?: AdGroupSubtypeEnum;

  /** Parameters of a group for app promotion */
  MobileAppAdGroup?: MobileAppAdGroupGet;
  /** Parameters for a group of dynamic ads (website source) */
  DynamicTextAdGroup?: DynamicTextAdGroupGet;
  /** Parameters for a group of dynamic ads (feed source) */
  DynamicTextFeedAdGroup?: DynamicTextFeedAdGroupGet;
  /** Parameters for ad group of smart banners */
  SmartAdGroup?: SmartAdGroupGet;
  /** Parameters of a Text & Image ads group */
  TextAdGroupFeedParams?: TextAdGroupFeedParamsGet;
  /** Parameters of a unified performance group */
  UnifiedAdGroup?: UnifiedAdGroupGet;
}

// ---------------------------------------------------------------------------
// Type-specific ADD structures
// ---------------------------------------------------------------------------

/** Parameters of a mobile app ad group (add request) */
export interface MobileAppAdGroupAdd {
  StoreUrl: string;
  TargetDeviceType: [DeviceTypeEnum, ...DeviceTypeEnum[]];
  TargetCarrier: CarrierEnum;
  TargetOperatingSystemVersion: string;
}

/** Parameters of a dynamic text ad group with a website source (add request) */
export interface DynamicTextAdGroupAdd {
  DomainUrl: string;
  AutotargetingCategories?: [AutotargetingCategoryAddItem, ...AutotargetingCategoryAddItem[]];
}

/** Parameters of a dynamic text ad group with a feed source (add request) */
export interface DynamicTextFeedAdGroupAdd {
  FeedId: number;
  AutotargetingCategories?: [AutotargetingCategoryAddItem, ...AutotargetingCategoryAddItem[]];
}

/** Empty structure to create a CPM banner group with keywords subtype */
export type CpmBannerKeywordsAdGroupAdd = Record<string, never>;

/** Empty structure to create a CPM banner group with user-profile subtype */
export type CpmBannerUserProfileAdGroupAdd = Record<string, never>;

/** Empty structure to create a CPM video ad group */
export type CpmVideoAdGroupAdd = Record<string, never>;

/** Parameters of a smart ad group (add request) */
export interface SmartAdGroupAdd {
  FeedId: number;
  AdTitleSource?: string;
  AdBodySource?: string;
}

/** Parameters of a unified performance group (add request) */
export interface UnifiedAdGroupAdd {
  OfferRetargeting: YesNoEnum;
}

/** Parameters of a Text & Image ads group feed params (add request) */
export interface TextAdGroupFeedParamsAdd {
  FeedId: number;
  FeedCategoryIds?: ArrayOfLong;
}

// ---------------------------------------------------------------------------
// AdGroupAddItem
// ---------------------------------------------------------------------------

export interface AdGroupAddItem {
  /** Name of the ad group (1-255 characters) */
  Name: string;
  /** ID of the campaign the group is being added to */
  CampaignId: number;
  /** IDs of regions where ad impressions are enabled or disabled */
  RegionIds: [number, ...number[]];
  /** Negative keywords shared by all the ad group's keywords */
  NegativeKeywords?: ArrayOfString;
  /** IDs of sets of negative keywords (max 3) */
  NegativeKeywordSharedSetIds?: ArrayOfLong;
  /** GET parameters for tracking traffic sources (max 1024 characters) */
  TrackingParams?: string;

  /** Parameters for app promotion group */
  MobileAppAdGroup?: MobileAppAdGroupAdd;
  /** Parameters for a dynamic text ad group (website source) */
  DynamicTextAdGroup?: DynamicTextAdGroupAdd;
  /** Parameters for a dynamic text ad group (feed source) */
  DynamicTextFeedAdGroup?: DynamicTextFeedAdGroupAdd;
  /** Empty structure to create a CPM banner keywords group */
  CpmBannerKeywordsAdGroup?: CpmBannerKeywordsAdGroupAdd;
  /** Empty structure to create a CPM banner user-profile group */
  CpmBannerUserProfileAdGroup?: CpmBannerUserProfileAdGroupAdd;
  /** Empty structure to create a CPM video ad group */
  CpmVideoAdGroup?: CpmVideoAdGroupAdd;
  /** Parameters for a smart ad group */
  SmartAdGroup?: SmartAdGroupAdd;
  /** Parameters for a unified performance group */
  UnifiedAdGroup?: UnifiedAdGroupAdd;
  /** Parameters of a Text & Image ads group */
  TextAdGroupFeedParams?: TextAdGroupFeedParamsAdd;
}

// ---------------------------------------------------------------------------
// Type-specific UPDATE structures
// ---------------------------------------------------------------------------

/** Parameters of a mobile app ad group (update request) */
type MobileAppAdGroupUpdateBase = {
  TargetDeviceType?: [DeviceTypeEnum, ...DeviceTypeEnum[]];
  TargetCarrier?: CarrierEnum;
  TargetOperatingSystemVersion?: string;
};
export type MobileAppAdGroupUpdate = AtLeastOne<MobileAppAdGroupUpdateBase>;

/** Parameters of a dynamic text ad group with a website source (update request) */
export interface DynamicTextAdGroupUpdate {
  DomainUrl: string;
  AutotargetingCategories?: [AutotargetingCategoryUpdateItem, ...AutotargetingCategoryUpdateItem[]];
}

/** Parameters of a dynamic text ad group with a feed source (update request) */
type DynamicTextFeedAdGroupUpdateBase = {
  AutotargetingCategories?: [AutotargetingCategoryUpdateItem, ...AutotargetingCategoryUpdateItem[]];
};
export type DynamicTextFeedAdGroupUpdate = AtLeastOne<DynamicTextFeedAdGroupUpdateBase>;

/** Parameters of a smart ad group (update request) */
type SmartAdGroupUpdateBase = {
  AdTitleSource?: string | null;
  AdBodySource?: string | null;
};
export type SmartAdGroupUpdate = AtLeastOne<SmartAdGroupUpdateBase>;

/** Parameters of a Text & Image ads group feed params (update request) */
type TextAdGroupFeedParamsUpdateBase = {
  FeedId?: number | null;
  FeedCategoryIds?: ArrayOfLong | null;
};
export type TextAdGroupFeedParamsUpdate = AtLeastOne<TextAdGroupFeedParamsUpdateBase>;

/** Parameters of a unified performance group (update request) */
type UnifiedAdGroupUpdateBase = {
  OfferRetargeting?: YesNoEnum;
};
export type UnifiedAdGroupUpdate = AtLeastOne<UnifiedAdGroupUpdateBase>;

// ---------------------------------------------------------------------------
// AdGroupUpdateItem
// ---------------------------------------------------------------------------

type AdGroupUpdateItemBase = {
  /** ID of the group to update */
  Id: number;
  /** Name of the ad group (1-255 characters) */
  Name?: string;
  /** IDs of regions where ad impressions are enabled or disabled */
  RegionIds?: [number, ...number[]];
  /** Negative keywords shared by all the ad group's keywords */
  NegativeKeywords?: ArrayOfString | null;
  /** IDs of sets of negative keywords (max 3) */
  NegativeKeywordSharedSetIds?: ArrayOfLong | null;
  /** GET parameters for tracking traffic sources (max 1024 characters) */
  TrackingParams?: string;

  /** Parameters for app promotion group */
  MobileAppAdGroup?: MobileAppAdGroupUpdate;
  /** Parameters for a dynamic text ad group (website source) */
  DynamicTextAdGroup?: DynamicTextAdGroupUpdate;
  /** Parameters for a dynamic text ad group (feed source) */
  DynamicTextFeedAdGroup?: DynamicTextFeedAdGroupUpdate;
  /** Parameters for a smart ad group */
  SmartAdGroup?: SmartAdGroupUpdate;
  /** Parameters of a Text & Image ads group */
  TextAdGroupFeedParams?: TextAdGroupFeedParamsUpdate;
  /** Parameters for a unified performance group */
  UnifiedAdGroup?: UnifiedAdGroupUpdate;
};

export type AdGroupUpdateItem = { Id: number } & AtLeastOne<Omit<AdGroupUpdateItemBase, 'Id'>>;

// ---------------------------------------------------------------------------
// Selection criteria for the get method
// ---------------------------------------------------------------------------

type AdGroupsSelectionCriteriaBase = {
  /** Selects groups of the specified campaigns (1-10 items) */
  CampaignIds?: [number, ...number[]];
  /** Selects groups with the specified IDs (1-10000 items) */
  Ids?: [number, ...number[]];
  /** Selects groups of the specified types */
  Types?: [AdGroupTypesEnum, ...AdGroupTypesEnum[]];
  /** Selects groups with the specified statuses */
  Statuses?: [AdGroupStatusSelectionEnum, ...AdGroupStatusSelectionEnum[]];
  /** Selects groups with the specified serving statuses */
  ServingStatuses?: [ServingStatusEnum, ...ServingStatusEnum[]];
  /** Selects groups based on results of app icon review */
  AppIconStatuses?: [AdGroupAppIconStatusSelectionEnum, ...AdGroupAppIconStatusSelectionEnum[]];
  /** Selects ad groups that use at least one of the specified sets of negative keywords */
  NegativeKeywordSharedSetIds?: [number, ...number[]];
};

type AdGroupsSelectionRequiredPart = Pick<AdGroupsSelectionCriteriaBase, 'CampaignIds' | 'Ids'>;
export type AdGroupsSelectionCriteria = AtLeastOne<AdGroupsSelectionRequiredPart> &
  Partial<Omit<AdGroupsSelectionCriteriaBase, 'CampaignIds' | 'Ids'>>;

// ---------------------------------------------------------------------------
// Get request params
// ---------------------------------------------------------------------------

export interface AdGroupsGetParams {
  /** Group selection criteria */
  SelectionCriteria: AdGroupsSelectionCriteria;
  /** Names of top-level parameters to get */
  FieldNames: [AdGroupFieldEnum, ...AdGroupFieldEnum[]];
  /** Names of parameters for a mobile app ad group */
  MobileAppAdGroupFieldNames?: [MobileAppAdGroupFieldEnum, ...MobileAppAdGroupFieldEnum[]];
  /** Names of parameters for a dynamic text ad group (website source) */
  DynamicTextAdGroupFieldNames?: [DynamicTextAdGroupFieldEnum, ...DynamicTextAdGroupFieldEnum[]];
  /** Names of parameters for a dynamic text ad group (feed source) */
  DynamicTextFeedAdGroupFieldNames?: [DynamicTextFeedAdGroupFieldEnum, ...DynamicTextFeedAdGroupFieldEnum[]];
  /** Names of parameters for a smart ad group */
  SmartAdGroupFieldNames?: [SmartAdGroupFieldEnum, ...SmartAdGroupFieldEnum[]];
  /** Names of parameters for a Text & Image ads group with feed */
  TextAdGroupFeedParamsFieldNames?: [TextAdGroupFeedParamsFieldEnum, ...TextAdGroupFeedParamsFieldEnum[]];
  /** Names of parameters for a unified performance group */
  UnifiedAdGroupFieldNames?: [UnifiedAdGroupFieldEnum, ...UnifiedAdGroupFieldEnum[]];
  /** Pagination settings */
  Page?: LimitOffset;
}

// ---------------------------------------------------------------------------
// Get response result
// ---------------------------------------------------------------------------

export interface AdGroupsGetResult {
  /** Groups of ads */
  AdGroups: AdGroupGetItem[];
  /** Sequential number of the last object returned (present if paginated) */
  LimitedBy?: number;
}

// ---------------------------------------------------------------------------
// Add / Update request params
// ---------------------------------------------------------------------------

export interface AdGroupsAddParams {
  /** The groups to add (max 1000) */
  AdGroups: [AdGroupAddItem, ...AdGroupAddItem[]];
}

export interface AdGroupsUpdateParams {
  /** The groups to update (max 1000) */
  AdGroups: [AdGroupUpdateItem, ...AdGroupUpdateItem[]];
}
