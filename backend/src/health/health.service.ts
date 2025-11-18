import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  getHealthStatus() {
    return {
      greeting: 'Xin chào Ông',
      status: 'Hôm nay Ông có vẻ tốt',
      heartRate: 80,
      heartRateUnit: 'nhịp/phút',
      timestamp: new Date().toISOString(),
    };
  }
}
