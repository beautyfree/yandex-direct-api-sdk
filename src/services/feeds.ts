import { BaseService } from './base-service';
import type {
  FeedsAddParams,
  FeedsDeleteParams,
  FeedsGetParams,
  FeedsGetResult,
  FeedsUpdateParams,
  FeedsAddResponse,
  FeedsDeleteResponse,
  FeedsUpdateResponse,
} from '../types/feeds';

export class FeedsService extends BaseService {
  protected readonly serviceName = 'feeds';

  get(params: FeedsGetParams) {
    return this.call<FeedsGetResult>('get', params);
  }

  add(params: FeedsAddParams) {
    return this.call<FeedsAddResponse>('add', params);
  }

  update(params: FeedsUpdateParams) {
    return this.call<FeedsUpdateResponse>('update', params);
  }

  delete(params: FeedsDeleteParams) {
    return this.call<FeedsDeleteResponse>('delete', params);
  }
}

