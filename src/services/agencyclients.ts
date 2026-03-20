import { BaseService } from './base-service';
import type {
  AgencyClientsAddPassportOrganizationMemberParams,
  AgencyClientsAddPassportOrganizationMemberResponse,
  AgencyClientsAddPassportOrganizationParams,
  AgencyClientsAddPassportOrganizationResponse,
  AgencyClientsAddParams,
  AgencyClientsAddResponse,
  AgencyClientsGetParams,
  AgencyClientsGetResult,
  AgencyClientsUpdateParams,
  AgencyClientsUpdateResponse,
} from '../types/agencyclients';

export class AgencyClientsService extends BaseService {
  protected readonly serviceName = 'agencyclients';

  get(params: AgencyClientsGetParams) {
    return this.call<AgencyClientsGetResult>('get', params);
  }

  add(params: AgencyClientsAddParams) {
    return this.call<AgencyClientsAddResponse>('add', params);
  }

  update(params: AgencyClientsUpdateParams) {
    return this.call<AgencyClientsUpdateResponse>('update', params);
  }

  addPassportOrganization(params: AgencyClientsAddPassportOrganizationParams) {
    return this.call<AgencyClientsAddPassportOrganizationResponse>('addPassportOrganization', params);
  }

  addPassportOrganizationMember(params: AgencyClientsAddPassportOrganizationMemberParams) {
    return this.call<AgencyClientsAddPassportOrganizationMemberResponse>('addPassportOrganizationMember', params);
  }
}

