import { BaseService } from './base-service';
import type {
  StrategiesAddParams,
  StrategiesGetParams,
  StrategiesGetResult,
  StrategiesUpdateParams,
  StrategiesArchiveParams,
  StrategiesUnarchiveParams,
} from '../types/strategies';
import type {
  AddResponse,
  UpdateResponse,
  ArchiveResponse,
  UnarchiveResponse,
} from '../types/common';

export class StrategiesService extends BaseService {
  protected readonly serviceName = 'strategies';

  get(params: StrategiesGetParams) {
    return this.call<StrategiesGetResult>('get', params);
  }

  add(params: StrategiesAddParams) {
    return this.call<AddResponse>('add', params);
  }

  update(params: StrategiesUpdateParams) {
    return this.call<UpdateResponse>('update', params);
  }

  archive(params: StrategiesArchiveParams) {
    return this.call<ArchiveResponse>('archive', params);
  }

  unarchive(params: StrategiesUnarchiveParams) {
    return this.call<UnarchiveResponse>('unarchive', params);
  }
}

