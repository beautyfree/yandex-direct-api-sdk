import type { LimitOffset, YesNoEnum, PriorityEnum, ExceptionNotification, AtLeastOne } from './common';

export type KeywordBidsServingStatusEnum = 'ELIGIBLE' | 'RARELY_SERVED';

export type KeywordBidFieldEnum =
  | 'KeywordId'
  | 'AdGroupId'
  | 'CampaignId'
  | 'ServingStatus'
  | 'StrategyPriority';

export type KeywordBidSearchFieldEnum = 'Bid' | 'AutotargetingSearchBidIsAuto' | 'AuctionBids';
export type KeywordBidNetworkFieldEnum = 'Bid' | 'Coverage';

type KeywordBidsSelectionCriteriaBase = {
  CampaignIds?: [number, ...number[]];
  AdGroupIds?: [number, ...number[]];
  KeywordIds?: [number, ...number[]];
  ServingStatuses?: [KeywordBidsServingStatusEnum, ...KeywordBidsServingStatusEnum[]];
};

type KeywordBidsSelectionRequiredKey = 'CampaignIds' | 'AdGroupIds' | 'KeywordIds';

type KeywordBidsSelectionRequiredPart = Pick<KeywordBidsSelectionCriteriaBase, KeywordBidsSelectionRequiredKey>;
export type KeywordBidsSelectionCriteria = AtLeastOne<KeywordBidsSelectionRequiredPart> &
  Partial<Omit<KeywordBidsSelectionCriteriaBase, KeywordBidsSelectionRequiredKey>>;

export interface KeywordBidsGetParams {
  SelectionCriteria: KeywordBidsSelectionCriteria;
  FieldNames: [KeywordBidFieldEnum, ...KeywordBidFieldEnum[]];
  SearchFieldNames?: [KeywordBidSearchFieldEnum, ...KeywordBidSearchFieldEnum[]];
  NetworkFieldNames?: [KeywordBidNetworkFieldEnum, ...KeywordBidNetworkFieldEnum[]];
  Page?: LimitOffset;
}

export interface AuctionBidItem {
  TrafficVolume: number;
  Bid: number;
  Price: number;
}

export interface AuctionBids {
  AuctionBidItems: AuctionBidItem[];
}

export interface Search {
  Bid: number;
  AutotargetingSearchBidIsAuto: YesNoEnum;
  AuctionBids?: AuctionBids | null;
}

export interface NetworkCoverageItem {
  Probability: number;
  Bid: number;
}

export interface Coverage {
  CoverageItems: NetworkCoverageItem[];
}

export interface Network {
  Bid: number;
  Coverage?: Coverage | null;
}

export interface KeywordBidGetItem {
  CampaignID?: number;
  CampaignId: number;
  AdGroupId: number;
  KeywordId: number;
  ServingStatus: KeywordBidsServingStatusEnum;
  StrategyPriority?: PriorityEnum | null;
  Search?: Search;
  Network?: Network;
}

export interface KeywordBidsGetResult {
  KeywordBids: KeywordBidGetItem[];
  LimitedBy?: number;
}

// ---------------------------------------------------------------------------
// set
// ---------------------------------------------------------------------------

export type KeywordBidItemRef =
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

export type KeywordBidSetItemPayload =
  | {
      // For manual strategies (in search).
      SearchBid: number;
      AutotargetingSearchBidIsAuto?: YesNoEnum;
      // For manual strategies (in networks).
      NetworkBid?: number;
      // For automatic strategies.
      StrategyPriority?: PriorityEnum;
    }
  | {
      SearchBid?: number;
      AutotargetingSearchBidIsAuto: YesNoEnum;
      NetworkBid?: number;
      StrategyPriority?: PriorityEnum;
    }
  | {
      SearchBid?: number;
      AutotargetingSearchBidIsAuto?: YesNoEnum;
      NetworkBid: number;
      StrategyPriority?: PriorityEnum;
    }
  | {
      SearchBid?: number;
      AutotargetingSearchBidIsAuto?: YesNoEnum;
      NetworkBid?: number;
      StrategyPriority: PriorityEnum;
    };

export type KeywordBidSetItem = KeywordBidItemRef & KeywordBidSetItemPayload;
export type KeywordBidSetItemList = [KeywordBidSetItem, ...KeywordBidSetItem[]];

export interface KeywordBidsSetParams {
  KeywordBids: KeywordBidSetItemList;
}

export interface KeywordBidActionResult {
  CampaignID?: number;
  CampaignId?: number;
  AdGroupId?: number;
  KeywordId?: number;
  Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
  Errors?: [ExceptionNotification, ...ExceptionNotification[]];
}

export interface KeywordBidsSetResponse {
  SetResults: [KeywordBidActionResult, ...KeywordBidActionResult[]];
}

// ---------------------------------------------------------------------------
// setAuto
// ---------------------------------------------------------------------------

export type BiddingRule =
  | {
      SearchByTrafficVolume: {
        TargetTrafficVolume: number;
        IncreasePercent?: number;
        BidCeiling?: number;
      };
      NetworkByCoverage?: never;
    }
  | {
      NetworkByCoverage: {
        TargetCoverage: number;
        IncreasePercent?: number;
        BidCeiling?: number;
      };
      SearchByTrafficVolume?: never;
    };

export type KeywordBidSetAutoItem = KeywordBidItemRef & {
  BiddingRule: BiddingRule;
};
export type KeywordBidSetAutoItemList = [KeywordBidSetAutoItem, ...KeywordBidSetAutoItem[]];

export interface KeywordBidsSetAutoParams {
  KeywordBids: KeywordBidSetAutoItemList;
}

export interface KeywordBidsSetAutoResponse {
  SetAutoResults: [KeywordBidActionResult, ...KeywordBidActionResult[]];
}

