import type { LimitOffset, IdsCriteria, AddResponse, DeleteResponse } from './common';

export type SitelinksSetFieldEnum = 'Id' | 'Sitelinks';
export type SitelinkFieldEnum = 'Title' | 'Href' | 'Description' | 'TurboPageId';

export interface SitelinksSetSelectionCriteria extends IdsCriteria {}

export interface SitelinksGetParams {
  SelectionCriteria?: SitelinksSetSelectionCriteria;
  FieldNames: [SitelinksSetFieldEnum, ...SitelinksSetFieldEnum[]];
  SitelinkFieldNames?: [SitelinkFieldEnum, ...SitelinkFieldEnum[]];
  Page?: LimitOffset;
}

export interface Sitelink {
  Title?: string;
  Href?: string | null;
  Description?: string | null;
  TurboPageId?: number | null;
}

export interface SitelinksSetGetItem {
  Id?: number;
  Sitelinks?: Sitelink[];
}

export interface SitelinksGetResult {
  SitelinksSets: SitelinksSetGetItem[];
  LimitedBy?: number;
}

export type SitelinkAddItem = {
  Title: string;
  Href?: string;
  Description?: string;
  TurboPageId?: number;
};

export type SitelinksSetAddItem = {
  Sitelinks: [SitelinkAddItem, ...SitelinkAddItem[]];
};

export type SitelinksAddParams = {
  SitelinksSets: [SitelinksSetAddItem, ...SitelinksSetAddItem[]];
};

export type SitelinksDeleteParams = {
  SelectionCriteria: IdsCriteria;
};

export type SitelinksAddResponse = AddResponse;
export type SitelinksDeleteResponse = DeleteResponse;

