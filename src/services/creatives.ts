import { BaseService } from './base-service';
import type { CreativesAddParams, CreativesAddResponse, CreativesGetParams, CreativesGetResult } from '../types/creatives';

export class CreativesService extends BaseService {
  protected readonly serviceName = 'creatives';

  get(params: CreativesGetParams) {
    return this.call<CreativesGetResult>('get', params);
  }

  add(params: CreativesAddParams) {
    return this.call<CreativesAddResponse>('add', params);
  }
}

