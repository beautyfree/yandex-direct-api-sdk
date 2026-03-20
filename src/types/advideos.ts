import type { LimitOffset, ExceptionNotification } from './common';

export type AdVideoStatusEnum = 'READY' | 'ERROR' | 'CONVERTING' | 'NEW';

export type AdVideosFieldEnum = 'Id' | 'Status';

export interface AdVideosSelectionCriteria {
  Ids: [string, ...string[]];
}

export interface AdVideosGetParams {
  Page?: LimitOffset;
  SelectionCriteria: AdVideosSelectionCriteria;
  FieldNames: [AdVideosFieldEnum, ...AdVideosFieldEnum[]];
}

export interface AdVideoGetItem {
  Id: string;
  Status: AdVideoStatusEnum;
}

export interface AdVideosGetResult {
  AdVideos: AdVideoGetItem[];
  LimitedBy?: number;
}

export interface AdVideoUrlAddItem {
  Url: string;
  VideoData?: never;
}

export interface AdVideoDataAddItem {
  VideoData: string; // base64-encoded binary data
  Url?: never;
}

export type AdVideoAddItem = (AdVideoUrlAddItem | AdVideoDataAddItem) & {
  Name: string;
};

export interface AdVideosAddParams {
  AdVideos: [AdVideoAddItem, ...AdVideoAddItem[]];
}

export interface AdVideoActionResult {
  Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
  Errors?: [ExceptionNotification, ...ExceptionNotification[]];
  Id: string;
}

export interface AdVideosAddResult {
  AddResults: [AdVideoActionResult, ...AdVideoActionResult[]];
}

