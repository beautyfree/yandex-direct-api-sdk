import { BaseService } from './base-service';
import type { AdGroupsGetParams, AdGroupsGetResult, AdGroupsAddParams, AdGroupsUpdateParams } from '../types/ad-groups';
import type { IdsCriteria, AddResponse, UpdateResponse, DeleteResponse } from '../types/common';

export class AdGroupsService extends BaseService {
  protected readonly serviceName = 'adgroups';

  get(params: AdGroupsGetParams) {
    return this.call<AdGroupsGetResult>('get', params);
  }

  add(params: AdGroupsAddParams) {
    return this.call<AddResponse>('add', params);
  }

  update(params: AdGroupsUpdateParams) {
    return this.call<UpdateResponse>('update', params);
  }

  delete(params: { SelectionCriteria: IdsCriteria }) {
    return this.call<DeleteResponse>('delete', params);
  }
}
