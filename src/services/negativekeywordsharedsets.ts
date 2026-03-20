import { BaseService } from './base-service';
import type {
  NegativeKeywordSharedSetsAddParams,
  NegativeKeywordSharedSetsDeleteParams,
  NegativeKeywordSharedSetsGetParams,
  NegativeKeywordSharedSetsGetResult,
  NegativeKeywordSharedSetsUpdateParams,
} from '../types/negativekeywordsharedsets';
import type {
  AddResponse,
  UpdateResponse,
  DeleteResponse,
} from '../types/common';

export class NegativeKeywordSharedSetsService extends BaseService {
  protected readonly serviceName = 'negativekeywordsharedsets';

  get(params: NegativeKeywordSharedSetsGetParams) {
    return this.call<NegativeKeywordSharedSetsGetResult>('get', params);
  }

  add(params: NegativeKeywordSharedSetsAddParams) {
    return this.call<AddResponse>('add', params);
  }

  update(params: NegativeKeywordSharedSetsUpdateParams) {
    return this.call<UpdateResponse>('update', params);
  }

  delete(params: NegativeKeywordSharedSetsDeleteParams) {
    return this.call<DeleteResponse>('delete', params);
  }
}

