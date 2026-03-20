import type { YesNoEnum } from './common';

export type ChangesCheckFieldNamesEnum = 'CampaignIds' | 'AdGroupIds' | 'AdIds' | 'CampaignsStat';

export interface CheckCampaignStatItem {
  CampaignId: number;
  BorderDate: string;
}

export interface CheckResponseIds {
  CampaignIds?: number[];
  AdGroupIds?: number[];
  AdIds?: number[];
}

export interface CheckResponseModified {
  CampaignIds?: number[];
  AdGroupIds?: number[];
  AdIds?: number[];
  CampaignsStat?: CheckCampaignStatItem[];
}

type ChangesCheckTarget =
  | {
      CampaignIds: [number, ...number[]];
      AdGroupIds?: never;
      AdIds?: never;
    }
  | {
      CampaignIds?: never;
      AdGroupIds: [number, ...number[]];
      AdIds?: never;
    }
  | {
      CampaignIds?: never;
      AdGroupIds?: never;
      AdIds: [number, ...number[]];
    };

export type ChangesCheckParams = ChangesCheckTarget & {
  Timestamp: string;
  FieldNames: [ChangesCheckFieldNamesEnum, ...ChangesCheckFieldNamesEnum[]];
};

export interface ChangesCheckResult {
  Modified?: CheckResponseModified;
  NotFound?: CheckResponseIds;
  Unprocessed?: CheckResponseIds;
  Timestamp: string;
}

// ---------------------------------------------------------------------------
// checkCampaigns
// ---------------------------------------------------------------------------

export type CampaignChangesInEnum = 'SELF' | 'CHILDREN' | 'STAT';

export interface CampaignChangesItem {
  CampaignId: number;
  ChangesIn: CampaignChangesInEnum[];
}

export interface ChangesCheckCampaignsParams {
  Timestamp: string;
}

export interface ChangesCheckCampaignsResult {
  Campaigns: CampaignChangesItem[];
  Timestamp: string;
}

// ---------------------------------------------------------------------------
// checkDictionaries
// ---------------------------------------------------------------------------

export interface ChangesCheckDictionariesParams {
  Timestamp?: string;
}

export interface ChangesCheckDictionariesResult {
  TimeZonesChanged?: YesNoEnum;
  RegionsChanged?: YesNoEnum;
  InterestsChanged?: YesNoEnum;
  Timestamp?: string;
}

