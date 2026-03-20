import { BaseService } from './base-service';
import type {
  RetargetingListsAddParams,
  RetargetingListsDeleteParams,
  RetargetingListsGetParams,
  RetargetingListsGetResult,
  RetargetingListsUpdateParams,
} from '../types/retargetinglists';
import type {
  AddResponse,
  UpdateResponse,
  DeleteResponse,
} from '../types/common';

export class RetargetingListsService extends BaseService {
  protected readonly serviceName = 'retargetinglists';

  get(params: RetargetingListsGetParams) {
    return this.call<RetargetingListsGetResult>('get', params);
  }

  add(params: RetargetingListsAddParams) {
    return this.call<AddResponse>('add', params);
  }

  update(params: RetargetingListsUpdateParams) {
    return this.call<UpdateResponse>('update', params);
  }

  delete(params: RetargetingListsDeleteParams) {
    return this.call<DeleteResponse>('delete', params);
  }
}

