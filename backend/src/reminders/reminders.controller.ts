import { Controller, Get } from '@nestjs/common';
import { RemindersService } from './reminders.service';

@Controller('reminders')
export class RemindersController {
  constructor(private readonly remindersService: RemindersService) {}

  @Get()
  getReminders() {
    return this.remindersService.getReminders();
  }
}
