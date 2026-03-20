import type { LimitOffset, IdsCriteria, AddResponse, UpdateResponse, DeleteResponse, YesNoEnum, AtLeastOne } from './common';

export type BusinessTypeEnum = 'RETAIL' | 'HOTELS' | 'REALTY' | 'AUTOMOBILES' | 'FLIGHTS' | 'OTHER';
export type SourceTypeEnum = 'URL' | 'FILE';

export type FeedStatusEnum = 'NEW' | 'UPDATING' | 'DONE' | 'ERROR';

export type FeedFieldEnum =
  | 'Id'
  | 'Name'
  | 'BusinessType'
  | 'SourceType'
  | 'FilterSchema'
  | 'UpdatedAt'
  | 'CampaignIds'
  | 'NumberOfItems'
  | 'Status'
  | 'TitleAndTextSources';

export type UrlFeedFieldEnum = 'Login' | 'Url' | 'RemoveUtmTags';
export type FileFeedFieldEnum = 'Filename';

export interface FeedsSelectionCriteria {
  Ids: [number, ...number[]];
}

export interface UrlFeedGet {
  Url?: string;
  RemoveUtmTags?: YesNoEnum;
  Login?: string | null;
}

export interface FileFeedGet {
  Filename?: string;
}

export interface FeedsGetParams {
  SelectionCriteria?: FeedsSelectionCriteria;
  FieldNames: [FeedFieldEnum, ...FeedFieldEnum[]];
  UrlFeedFieldNames?: [UrlFeedFieldEnum, ...UrlFeedFieldEnum[]];
  FileFeedFieldNames?: [FileFeedFieldEnum, ...FileFeedFieldEnum[]];
  Page?: LimitOffset;
}

interface ArrayOfLong {
  Items: number[];
}

export interface TitleAndTextSourcesGet {
  Items: string[];
}

export interface FeedGetItem {
  Id?: number;
  Name?: string;
  BusinessType?: BusinessTypeEnum;
  SourceType?: SourceTypeEnum;
  FilterSchema?: string;
  UpdatedAt?: string | null;
  CampaignIds?: ArrayOfLong | null;
  FileFeed?: FileFeedGet | null;
  NumberOfItems?: number | null;
  Status?: FeedStatusEnum;
  UrlFeed?: UrlFeedGet | null;
  TitleAndTextSources?: TitleAndTextSourcesGet | null;
}

export interface FeedsGetResult {
  Feeds: FeedGetItem[];
  LimitedBy?: number;
}

// ---------------------------------------------------------------------------
// add
// ---------------------------------------------------------------------------

export interface UrlFeedAdd {
  Url: string;
  RemoveUtmTags?: YesNoEnum;
  Login?: string;
  Password?: string;
}

export interface FileFeedAdd {
  Data: string; // base64-encoded data
  Filename: string;
}

export type FeedAddSource =
  | {
      SourceType: 'URL';
      UrlFeed: UrlFeedAdd;
      FileFeed?: never;
    }
  | {
      SourceType: 'FILE';
      FileFeed: FileFeedAdd;
      UrlFeed?: never;
    };

export type FeedAddItem = FeedAddSource & {
  Name: string;
  BusinessType: BusinessTypeEnum;
  SourceType: SourceTypeEnum;
};

export interface FeedsAddParams {
  Feeds: [FeedAddItem, ...FeedAddItem[]];
}

export type FeedsAddResponse = AddResponse;

// ---------------------------------------------------------------------------
// update
// ---------------------------------------------------------------------------

type UrlFeedUpdateBase = {
  Url?: string;
  Login?: string | null;
  Password?: string | null;
  RemoveUtmTags?: YesNoEnum;
};
export type UrlFeedUpdate = AtLeastOne<UrlFeedUpdateBase>;

export interface FileFeedUpdate {
  Data: string; // base64-encoded data
  Filename: string;
}

type FeedUpdateItemBase = {
  Id: number;
  Name?: string;
  UrlFeed?: UrlFeedUpdate;
  FileFeed?: FileFeedUpdate;
};

export type FeedUpdateItem = { Id: number } & AtLeastOne<Omit<FeedUpdateItemBase, 'Id'>>;

export interface FeedsUpdateParams {
  Feeds: [FeedUpdateItem, ...FeedUpdateItem[]];
}

export type FeedsUpdateResponse = UpdateResponse;

// ---------------------------------------------------------------------------
// delete
// ---------------------------------------------------------------------------

export type FeedsDeleteParams = {
  SelectionCriteria: IdsCriteria;
};

export type FeedsDeleteResponse = DeleteResponse;

