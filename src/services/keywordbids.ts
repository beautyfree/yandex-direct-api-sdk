import { BaseService } from './base-service';
import type {
  KeywordBidsGetParams,
  KeywordBidsGetResult,
  KeywordBidsSetAutoParams,
  KeywordBidsSetAutoResponse,
  KeywordBidsSetParams,
  KeywordBidsSetResponse,
} from '../types/keywordbids';

export class KeywordBidsService extends BaseService {
  protected readonly serviceName = 'keywordbids';

  get(params: KeywordBidsGetParams) {
    return this.call<KeywordBidsGetResult>('get', params);
  }

  set(params: KeywordBidsSetParams) {
    return this.call<KeywordBidsSetResponse>('set', params);
  }

  setAuto(params: KeywordBidsSetAutoParams) {
    return this.call<KeywordBidsSetAutoResponse>('setAuto', params);
  }
}

