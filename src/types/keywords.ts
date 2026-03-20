import type { LimitOffset, IdsCriteria, AddResponse, UpdateResponse, DeleteResponse, SuspendResponse, ResumeResponse, PriorityEnum, YesNoEnum, AtLeastOne } from './common';

// ---------------------------------------------------------------------------
// Enums (string literal unions)
// ---------------------------------------------------------------------------

export type KeywordStateSelectionEnum = 'OFF' | 'ON' | 'SUSPENDED';

export type KeywordStatusSelectionEnum = 'ACCEPTED' | 'DRAFT' | 'REJECTED' | 'UNKNOWN';

export type KeywordServingStatusEnum = 'ELIGIBLE' | 'RARELY_SERVED';

export type KeywordAutotargetingCategoryEnum = 'EXACT' | 'ALTERNATIVE' | 'COMPETITOR' | 'BROADER' | 'ACCESSORY';

export type AutotargetingSettingsCategoriesFieldEnum = 'Exact' | 'Narrow' | 'Alternative' | 'Accessory' | 'Broader';

export type AutotargetingSettingsBrandOptionsFieldEnum = 'WithoutBrands' | 'WithAdvertiserBrand' | 'WithCompetitorsBrand';

export type KeywordFieldEnum =
  | 'Id'
  | 'Keyword'
  | 'State'
  | 'Status'
  | 'ServingStatus'
  | 'AdGroupId'
  | 'CampaignId'
  | 'Bid'
  | 'AutotargetingSearchBidIsAuto'
  | 'ContextBid'
  | 'StrategyPriority'
  | 'UserParam1'
  | 'UserParam2'
  | 'Productivity'
  | 'StatisticsSearch'
  | 'StatisticsNetwork'
  | 'AutotargetingCategories';

// ---------------------------------------------------------------------------
// Selection / request params
// ---------------------------------------------------------------------------

type KeywordsSelectionCriteriaBase = {
  Ids?: [number, ...number[]];
  AdGroupIds?: [number, ...number[]];
  CampaignIds?: [number, ...number[]];
  States?: [KeywordStateSelectionEnum, ...KeywordStateSelectionEnum[]];
  Statuses?: [KeywordStatusSelectionEnum, ...KeywordStatusSelectionEnum[]];
  ServingStatuses?: [KeywordServingStatusEnum, ...KeywordServingStatusEnum[]];
  ModifiedSince?: string;
};

type KeywordsSelectionRequiredKey = 'Ids' | 'AdGroupIds' | 'CampaignIds';

type KeywordsSelectionRequiredPart = Pick<KeywordsSelectionCriteriaBase, KeywordsSelectionRequiredKey>;
export type KeywordsSelectionCriteria = AtLeastOne<KeywordsSelectionRequiredPart> &
  Partial<Omit<KeywordsSelectionCriteriaBase, KeywordsSelectionRequiredKey>>;

export interface KeywordsGetParams {
  SelectionCriteria: KeywordsSelectionCriteria;
  FieldNames: [KeywordFieldEnum, ...KeywordFieldEnum[]];
  AutotargetingSettingsCategoriesFieldNames?: [
    AutotargetingSettingsCategoriesFieldEnum,
    ...AutotargetingSettingsCategoriesFieldEnum[],
  ];
  AutotargetingSettingsBrandOptionsFieldNames?: [
    AutotargetingSettingsBrandOptionsFieldEnum,
    ...AutotargetingSettingsBrandOptionsFieldEnum[],
  ];
  Page?: LimitOffset;
}

export interface Statistics {
  Clicks: number;
  Impressions: number;
}

export interface KeywordAutotargetingCategoryGetItem {
  Category: KeywordAutotargetingCategoryEnum;
  Value: YesNoEnum;
}

export interface KeywordAutotargetingCategoriesGet {
  Items: KeywordAutotargetingCategoryGetItem[];
}

export interface AutotargetingSettingsGet {
  Categories: {
    Exact: YesNoEnum;
    Narrow: YesNoEnum;
    Alternative: YesNoEnum;
    Accessory: YesNoEnum;
    Broader: YesNoEnum;
  };
  BrandOptions: {
    WithoutBrands: YesNoEnum;
    WithAdvertiserBrand: YesNoEnum;
    WithCompetitorsBrand: YesNoEnum;
  };
}

export interface KeywordGetItem {
  Id?: number;
  Keyword?: string;
  AdGroupId?: number;
  CampaignId?: number;
  CampaignID?: number;
  UserParam1?: string | null;
  UserParam2?: string | null;
  Bid?: number;
  AutotargetingSearchBidIsAuto?: YesNoEnum;
  ContextBid?: number;
  StrategyPriority?: PriorityEnum | null;
  State?: KeywordStateSelectionEnum;
  Status?: KeywordStatusSelectionEnum;
  ServingStatus?: KeywordServingStatusEnum;
  Productivity?: null;
  StatisticsSearch?: Statistics;
  StatisticsNetwork?: Statistics;
  AutotargetingCategories?: KeywordAutotargetingCategoriesGet | null;
  AutotargetingSettings?: AutotargetingSettingsGet | null;
}

export interface KeywordsGetResult {
  Keywords: KeywordGetItem[];
  LimitedBy?: number;
}

// ---------------------------------------------------------------------------
// Add / Update request payloads
// ---------------------------------------------------------------------------

export interface AutotargetingCategoriesAddItem {
  Category: KeywordAutotargetingCategoryEnum;
  Value: YesNoEnum;
}

type AutotargetingSettingsAddBase = {
  Categories?: Partial<Record<AutotargetingSettingsCategoriesFieldEnum, YesNoEnum>>;
  BrandOptions?: Partial<Record<AutotargetingSettingsBrandOptionsFieldEnum, YesNoEnum>>;
};
export type AutotargetingSettingsAdd = AtLeastOne<AutotargetingSettingsAddBase>;

export interface KeywordAddItem {
  Keyword: string;
  AdGroupId: number;
  Bid?: number;
  AutotargetingSearchBidIsAuto?: YesNoEnum;
  ContextBid?: number;
  StrategyPriority?: PriorityEnum;
  UserParam1?: string;
  UserParam2?: string;
  AutotargetingCategories?: [AutotargetingCategoriesAddItem, ...AutotargetingCategoriesAddItem[]];
  AutotargetingSettings?: AutotargetingSettingsAdd;
}

export interface KeywordsAddParams {
  Keywords: [KeywordAddItem, ...KeywordAddItem[]];
}

export interface AutotargetingCategoriesUpdateItem {
  Category: KeywordAutotargetingCategoryEnum;
  Value: YesNoEnum;
}

type AutotargetingSettingsUpdateItemBase = {
  Categories?: Partial<Record<AutotargetingSettingsCategoriesFieldEnum, YesNoEnum>>;
  BrandOptions?: Partial<Record<AutotargetingSettingsBrandOptionsFieldEnum, YesNoEnum>>;
};
export type AutotargetingSettingsUpdateItem = AtLeastOne<AutotargetingSettingsUpdateItemBase>;

type KeywordUpdateAutotargetingPayload =
  | {
      AutotargetingCategories: [AutotargetingCategoriesUpdateItem, ...AutotargetingCategoriesUpdateItem[]];
      AutotargetingSettings?: never;
    }
  | {
      AutotargetingCategories?: never;
      AutotargetingSettings: AutotargetingSettingsUpdateItem;
    }
  | {
      AutotargetingCategories?: never;
      AutotargetingSettings?: never;
    };

type KeywordUpdateItemBase = {
  Id: number;
  Keyword?: string;
  UserParam1?: string | null;
  UserParam2?: string | null;
} & KeywordUpdateAutotargetingPayload;

type KeywordUpdateMutableBase = Omit<KeywordUpdateItemBase, 'Id'>;
export type KeywordUpdateItem = { Id: number } & AtLeastOne<KeywordUpdateMutableBase>;

export interface KeywordsUpdateParams {
  Keywords: [KeywordUpdateItem, ...KeywordUpdateItem[]];
}

export type KeywordsDeleteParams = {
  SelectionCriteria: IdsCriteria;
};

export type KeywordsSuspendParams = {
  SelectionCriteria: IdsCriteria;
};

export type KeywordsResumeParams = {
  SelectionCriteria: IdsCriteria;
};

// ---------------------------------------------------------------------------
// Response aliases
// ---------------------------------------------------------------------------

export type KeywordsAddResponse = AddResponse;
export type KeywordsUpdateResponse = UpdateResponse;
export type KeywordsDeleteResponse = DeleteResponse;
export type KeywordsSuspendResponse = SuspendResponse;
export type KeywordsResumeResponse = ResumeResponse;

