import { BaseService } from './base-service';
import type {
  ClientsGetParams,
  ClientGetResult,
  ClientsUpdateParams,
  ClientsUpdateResponse,
} from '../types/clients';

export class ClientsService extends BaseService {
  protected readonly serviceName = 'clients';

  get(params: ClientsGetParams) {
    return this.call<ClientGetResult>('get', params);
  }

  update(params: ClientsUpdateParams) {
    return this.call<ClientsUpdateResponse>('update', params);
  }
}

