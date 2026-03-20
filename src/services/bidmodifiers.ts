import { BaseService } from './base-service';
import type {
  BidModifiersAddParams,
  BidModifiersAddResponse,
  BidModifiersDeleteParams,
  BidModifiersDeleteResponse,
  BidModifiersGetParams,
  BidModifiersGetResult,
  BidModifiersSetParams,
  BidModifiersSetResponse,
} from '../types/bidmodifiers';

export class BidModifiersService extends BaseService {
  protected readonly serviceName = 'bidmodifiers';

  get(params: BidModifiersGetParams) {
    return this.call<BidModifiersGetResult>('get', params);
  }

  add(params: BidModifiersAddParams) {
    return this.call<BidModifiersAddResponse>('add', params);
  }

  set(params: BidModifiersSetParams) {
    return this.call<BidModifiersSetResponse>('set', params);
  }

  delete(params: BidModifiersDeleteParams) {
    return this.call<BidModifiersDeleteResponse>('delete', params);
  }
}

