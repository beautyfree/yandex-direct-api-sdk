import type { LimitOffset, AtLeastOne } from './common';

export type TurboPageFieldEnum = 'Id' | 'Name' | 'Href' | 'PreviewHref' | 'TurboSiteHref' | 'BoundWithHref';

type TurboPagesSelectionCriteriaBase = {
  Ids?: [number, ...number[]];
  BoundWithHrefs?: [string, ...string[]];
};

export type TurboPagesSelectionCriteria = AtLeastOne<TurboPagesSelectionCriteriaBase>;

export interface TurboPagesGetParams {
  SelectionCriteria?: TurboPagesSelectionCriteria;
  FieldNames: [TurboPageFieldEnum, ...TurboPageFieldEnum[]];
  Page?: LimitOffset;
}

export interface TurboPageGetItem {
  Id?: number;
  Name?: string;
  Href?: string;
  PreviewHref?: string;
  TurboSiteHref?: string;
  BoundWithHref?: string;
}

export interface TurboPagesGetResult {
  TurboPages: TurboPageGetItem[];
  LimitedBy?: number;
}

