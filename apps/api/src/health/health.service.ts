import { Injectable } from '@nestjs/common';
import { HealthResponseSchema, type HealthResponse } from '@flux/contracts';

@Injectable()
export class HealthService {
  getStatus(): HealthResponse {
    return HealthResponseSchema.parse({
      service: 'flux-api',
      version: '0.1.0',
      status: 'ok',
      timestamp: new Date().toISOString(),
    });
  }
}
