/** Pagination input */
export interface LimitOffset {
  Limit?: number;
  Offset?: number;
}

/** Single error/warning in an operation result */
export interface ExceptionNotification {
  Code: number;
  Message: string;
  Details?: string;
}

/** Result of an add/update/delete/suspend/resume/archive/unarchive/moderate operation */
export interface ActionResult {
  Id?: number;
  Warnings?: [ExceptionNotification, ...ExceptionNotification[]];
  Errors?: [ExceptionNotification, ...ExceptionNotification[]];
}

export interface AddResponse {
  AddResults: [ActionResult, ...ActionResult[]];
}

export interface UpdateResponse {
  UpdateResults: [ActionResult, ...ActionResult[]];
}

export interface DeleteResponse {
  DeleteResults: [ActionResult, ...ActionResult[]];
}

export interface SuspendResponse {
  SuspendResults: [ActionResult, ...ActionResult[]];
}

export interface ResumeResponse {
  ResumeResults: [ActionResult, ...ActionResult[]];
}

export interface ArchiveResponse {
  ArchiveResults: [ActionResult, ...ActionResult[]];
}

export interface UnarchiveResponse {
  UnarchiveResults: [ActionResult, ...ActionResult[]];
}

export interface ModerateResponse {
  ModerateResults: [ActionResult, ...ActionResult[]];
}

export interface SetResponse {
  SetResults: [ActionResult, ...ActionResult[]];
}

/** Standard request for ID-based selection */
export interface IdsCriteria {
  Ids: [number, ...number[]];
}

/** Utility type: at least one property must be present */
export type AtLeastOne<T extends object> = {
  [K in keyof T]-?: Required<Pick<T, K>> & Partial<Omit<T, K>>;
}[keyof T];

export type YesNoEnum = 'YES' | 'NO';

export type CurrencyEnum = 'RUB' | 'USD' | 'EUR' | 'CHF' | 'TRY' | 'UAH' | 'BYN' | 'KZT';

export type StateEnum = 'ON' | 'OFF' | 'SUSPENDED';

export type PriorityEnum = 'LOW' | 'NORMAL' | 'HIGH';
