import { BaseService } from './base-service';
import type { BusinessesGetParams, BusinessesGetResult } from '../types/businesses';

export class BusinessesService extends BaseService {
  protected readonly serviceName = 'businesses';

  get(params: BusinessesGetParams) {
    return this.call<BusinessesGetResult>('get', params);
  }
}

