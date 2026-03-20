import type { ExceptionNotification, IdsCriteria, YesNoEnum } from './common';

// ---------------------------------------------------------------------------
// hasSearchVolume
// ---------------------------------------------------------------------------

export type HasSearchVolumeFieldEnum =
  | 'Keyword'
  | 'RegionIds'
  | 'AllDevices'
  | 'MobilePhones'
  | 'Tablets'
  | 'Desktops';

export interface HasSearchVolumeSelectionCriteria {
  Keywords: [string, ...string[]];
  RegionIds: [number, ...number[]];
}

export interface HasSearchVolumeParams {
  SelectionCriteria: HasSearchVolumeSelectionCriteria;
  FieldNames: [HasSearchVolumeFieldEnum, ...HasSearchVolumeFieldEnum[]];
}

export interface HasSearchVolumeItem {
  Keyword: string;
  RegionIds: number[];
  AllDevices: YesNoEnum;
  MobilePhones: YesNoEnum;
  Tablets: YesNoEnum;
  Desktops: YesNoEnum;
}

export interface HasSearchVolumeResult {
  HasSearchVolumeResults: HasSearchVolumeItem[];
}

// ---------------------------------------------------------------------------
// deduplicate
// ---------------------------------------------------------------------------

export type DeduplicateOperationEnum = 'MERGE_DUPLICATES' | 'ELIMINATE_OVERLAPPING';

export interface DeduplicateRequestItem {
  Id?: number;
  Keyword: string;
  Weight?: number;
}

export interface DeduplicateParams {
  Keywords: [DeduplicateRequestItem, ...DeduplicateRequestItem[]];
  Operation?: [DeduplicateOperationEnum, ...DeduplicateOperationEnum[]];
}

export interface DeduplicateResponseAddItem {
  Keyword: string;
}

export interface DeduplicateResponseUpdateItem {
  Id: number;
  Keyword: string;
}

export interface DeduplicateErrorItem {
  Position: number;
  Warnings: [ExceptionNotification, ...ExceptionNotification[]];
  Errors: [ExceptionNotification, ...ExceptionNotification[]];
}

export interface DeduplicateResult {
  Add: DeduplicateResponseAddItem[];
  Update: DeduplicateResponseUpdateItem[];
  Delete: IdsCriteria;
  Failure: DeduplicateErrorItem[];
}

