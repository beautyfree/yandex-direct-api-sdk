import { BaseService } from './base-service';
import type {
  BidsGetParams,
  BidsGetResult,
  BidsSetAutoParams,
  BidsSetAutoResponse,
  BidsSetParams,
  BidsSetResponse,
} from '../types/bids';

export class BidsService extends BaseService {
  protected readonly serviceName = 'bids';

  get(params: BidsGetParams) {
    return this.call<BidsGetResult>('get', params);
  }

  set(params: BidsSetParams) {
    return this.call<BidsSetResponse>('set', params);
  }

  setAuto(params: BidsSetAutoParams) {
    return this.call<BidsSetAutoResponse>('setAuto', params);
  }
}

