import type { LimitOffset } from './common';

export type LeadFieldEnum = 'SubmittedAt' | 'TurboPageId' | 'TurboPageName' | 'Id' | 'Data';

export interface LeadsSelectionCriteria {
  TurboPageIds: [number, ...number[]];
  DateTimeFrom?: string;
  DateTimeTo?: string;
}

export interface LeadsGetParams {
  SelectionCriteria: LeadsSelectionCriteria;
  FieldNames: [LeadFieldEnum, ...LeadFieldEnum[]];
  Page?: LimitOffset;
}

export interface LeadDataItem {
  Name: string;
  Value: string;
}

export interface LeadGetItem {
  Id: string;
  SubmittedAt: string;
  TurboPageId: string;
  TurboPageName: string;
  Data: LeadDataItem[];
}

export interface LeadsGetResult {
  Leads: LeadGetItem[];
  LimitedBy?: number;
}

