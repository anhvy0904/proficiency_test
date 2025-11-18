import { Injectable } from '@nestjs/common';

@Injectable()
export class RemindersService {
  getReminders() {
    return [
      {
        id: 1,
        title: 'Uống thuốc',
        time: '08:00',
        description: 'Uống thuốc huyết áp',
        completed: false,
      },
      {
        id: 2,
        title: 'Tập thể dục dưỡng sinh',
        time: '06:30',
        description: 'Tập thể dục buổi sáng',
        completed: true,
      },
    ];
  }
}
