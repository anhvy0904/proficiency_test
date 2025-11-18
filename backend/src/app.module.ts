import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';
import { RemindersModule } from './reminders/reminders.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [HealthModule, RemindersModule, NotificationsModule],
})
export class AppModule {}
