import { BaseService } from './base-service';
import type { LeadsGetParams, LeadsGetResult } from '../types/leads';

export class LeadsService extends BaseService {
  protected readonly serviceName = 'leads';

  get(params: LeadsGetParams) {
    return this.call<LeadsGetResult>('get', params);
  }
}

