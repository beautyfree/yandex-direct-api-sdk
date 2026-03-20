import type { LimitOffset, YesNoEnum, PriorityEnum, ExceptionNotification, AtLeastOne } from './common';

// ---------------------------------------------------------------------------
// get
// ---------------------------------------------------------------------------

export type BidsServingStatusEnum = 'ELIGIBLE' | 'RARELY_SERVED';

export type BidFieldEnum =
  | 'KeywordId'
  | 'AdGroupId'
  | 'CampaignId'
  | 'ServingStatus'
  | 'StrategyPriority'
  | 'Bid'
  | 'AutotargetingSearchBidIsAuto'
  | 'ContextBid'
  | 'CompetitorsBids'
  | 'SearchPrices'
  | 'ContextCoverage'
  | 'MinSearchPrice'
  | 'CurrentSearchPrice'
  | 'AuctionBids';

export type SearchPricesPositionEnum = 'PREMIUMFIRST' | 'PREMIUMBLOCK' | 'FOOTERFIRST' | 'FOOTERBLOCK';

export type AuctionBidsPositionEnum =
  | 'P11'
  | 'P12'
  | 'P13'
  | 'P14'
  | 'P21'
  | 'P22'
  | 'P23'
  | 'P24';

type BidsSelectionCriteriaBase = {
  KeywordIds?: [number, ...number[]];
  AdGroupIds?: [number, ...number[]];
  CampaignIds?: [number, ...number[]];
  ServingStatuses?: [BidsServingStatusEnum, ...BidsServingStatusEnum[]];
};

type BidsSelectionRequiredKey = 'KeywordIds' | 'AdGroupIds' | 'CampaignIds';

type BidsSelectionRequiredPart = Pick<BidsSelectionCriteriaBase, BidsSelectionRequiredKey>;
export type BidsSelectionCriteria = AtLeastOne<BidsSelectionRequiredPart> &
  Partial<Omit<BidsSelectionCriteriaBase, BidsSelectionRequiredKey>>;

export interface SearchPriceItem {
  Position: SearchPricesPositionEnum;
  Price: number;
}

export interface ContextCoverageItem {
  Probability: number;
  Price: number;
}

export interface BidsAuctionBidItem {
  Position: AuctionBidsPositionEnum;
  Bid: number;
  Price: number;
}

export interface BidGetItem {
  CampaignID?: number;
  CampaignId: number;
  AdGroupId: number;
  KeywordId: number;
  ServingStatus: BidsServingStatusEnum;
  Bid?: number;
  AutotargetingSearchBidIsAuto?: YesNoEnum;
  ContextBid?: number;
  StrategyPriority?: PriorityEnum | null;
  CompetitorsBids?: number[];
  SearchPrices?: SearchPriceItem[];
  ContextCoverage?: { Items: ContextCoverageItem[] } | null;
  MinSearchPrice?: number | null;
  CurrentSearchPrice?: number | null;
  AuctionBids?: BidsAuctionBidItem[];
}

export interface BidsGetParams {
  SelectionCriteria: BidsSelectionCriteria;
  FieldNames: [BidFieldEnum, ...BidFieldEnum[]];
  Page?: LimitOffset;
}

export interface BidsGetResult {
  Bids: BidGetItem[];
  LimitedBy?: number;
}

// ---------------------------------------------------------------------------
// set
// ---------------------------------------------------------------------------

export type BidItemRef =
  | ({
      CampaignId: number;
      CampaignID?: number;
    } & {
      AdGroupId?: never;
      KeywordId?: never;
    })
  | ({
      CampaignID: number;
      CampaignId?: number;
    } & {
      AdGroupId?: never;
      KeywordId?: never;
    })
  | {
      AdGroupId: number;
      CampaignId?: never;
      CampaignID?: never;
      KeywordId?: never;
    }
  | {
      KeywordId: number;
      CampaignId?: never;
      CampaignID?: never;
      AdGroupId?: never;
    };

export type BidSetPayload =
  | {
      Bid: number;
      AutotargetingSearchBidIsAuto?: YesNoEnum;
      ContextBid?: number;
      StrategyPriority?: PriorityEnum;
    }
  | {
      Bid?: number;
      AutotargetingSearchBidIsAuto: YesNoEnum;
      ContextBid?: number;
      StrategyPriority?: PriorityEnum;
    }
  | {
      Bid?: number;
      AutotargetingSearchBidIsAuto?: YesNoEnum;
      ContextBid: number;
      StrategyPriority?: PriorityEnum;
    }
  | {
      Bid?: number;
      AutotargetingSearchBidIsAuto?: YesNoEnum;
      ContextBid?: number;
      StrategyPriority: PriorityEnum;
    };

export type BidSetItem = BidItemRef & BidSetPayload;
export type BidSetItemList = [BidSetItem, ...BidSetItem[]];

export interface BidsSetParams {
  Bids: BidSetItemList;
}

export interface BidActionResult {
  CampaignID?: number;
  CampaignId?: number;
  AdGroupId?: number;
  KeywordId?: number;
  Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
  Errors?: [ExceptionNotification, ...ExceptionNotification[]];
}

export interface BidsSetResponse {
  SetResults: [BidActionResult, ...BidActionResult[]];
}

// ---------------------------------------------------------------------------
// setAuto
// ---------------------------------------------------------------------------

export type BidSetAutoPositionEnum =
  | 'PREMIUMFIRST'
  | 'PREMIUMBLOCK'
  | 'FOOTERFIRST'
  | 'FOOTERBLOCK'
  | 'P11'
  | 'P12'
  | 'P13'
  | 'P14'
  | 'P21'
  | 'P22'
  | 'P23'
  | 'P24';

export type BidSetAutoCalculateByEnum = 'VALUE' | 'DIFF';

export type BidSetAutoScopeEnum = 'SEARCH' | 'NETWORK';
export type BidSetAutoScopeList = [BidSetAutoScopeEnum, ...BidSetAutoScopeEnum[]];

export type BidSetAutoItem = BidItemRef & {
  MaxBid: number;
  Position?: BidSetAutoPositionEnum;
  IncreasePercent?: number;
  CalculateBy?: BidSetAutoCalculateByEnum;
  ContextCoverage?: number;
  Scope: BidSetAutoScopeList;
};
export type BidSetAutoItemList = [BidSetAutoItem, ...BidSetAutoItem[]];

export interface BidsSetAutoParams {
  Bids: BidSetAutoItemList;
}

export interface BidsSetAutoResponse {
  SetAutoResults: [BidActionResult, ...BidActionResult[]];
}

