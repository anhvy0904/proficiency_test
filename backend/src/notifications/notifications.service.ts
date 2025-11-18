import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  getNotifications() {
    return [
      {
        id: 1,
        title: 'Lịch khám bác sĩ',
        message: 'Ngày mai 9:00 có lịch khám định kỳ',
        time: '2 giờ trước',
        type: 'appointment',
        read: false,
      },
      {
        id: 2,
        title: 'Kết quả xét nghiệm',
        message: 'Kết quả xét nghiệm đã có, vui lòng xem chi tiết',
        time: '1 ngày trước',
        type: 'result',
        read: false,
      },
      {
        id: 3,
        title: 'Nhắc nhở',
        message: 'Đã đến giờ uống thuốc',
        time: '3 giờ trước',
        type: 'reminder',
        read: true,
      },
    ];
  }
}
