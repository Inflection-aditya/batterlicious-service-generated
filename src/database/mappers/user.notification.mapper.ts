import { UserNotification } from '../typeorm/models/user.notification.entity';
import { UserNotificationResponseDto } from '../../domain.types/user.notification.types';

///////////////////////////////////////////////////////////////////////////////////

export class UserNotificationMapper {

    static toResponseDto = (userNotification: UserNotification): UserNotificationResponseDto => {
        if (userNotification == null) {
            return null;
        }
        const dto: UserNotificationResponseDto = {
            id: userNotification.id,
                        UserId: userNotification.UserId,
            NotificationType: userNotification.NotificationType,
            Title: userNotification.Title,
            Message: userNotification.Message,
            IsRead: userNotification.IsRead,
            IsPushSent: userNotification.IsPushSent,
            
        };
        return dto;
    };

}
