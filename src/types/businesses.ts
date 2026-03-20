import type { LimitOffset, YesNoEnum } from './common';

export type BusinessFieldEnum =
  | 'Id'
  | 'Name'
  | 'Address'
  | 'Phone'
  | 'ProfileUrl'
  | 'InternalUrl'
  | 'IsPublished'
  | 'MergedIds'
  | 'Rubric'
  | 'Urls'
  | 'HasOffice';

export interface BusinessesSelectionCriteria {
  Ids: [number, ...number[]];
}

export interface BusinessesGetParams {
  SelectionCriteria?: BusinessesSelectionCriteria;
  FieldNames: [BusinessFieldEnum, ...BusinessFieldEnum[]];
  Page?: LimitOffset;
}

interface ArrayOfLong {
  Items: number[];
}

interface ArrayOfString {
  Items: string[];
}

export interface BusinessGetItem {
  Id?: number;
  Name?: string;
  Address?: string | null;
  Phone?: string;
  ProfileUrl?: string;
  InternalUrl?: string;
  IsPublished?: YesNoEnum;
  MergedIds?: ArrayOfLong;
  Rubric?: string;
  Urls?: ArrayOfString;
  HasOffice?: YesNoEnum;
}

export interface BusinessesGetResult {
  Businesses: BusinessGetItem[];
  LimitedBy?: number;
}

