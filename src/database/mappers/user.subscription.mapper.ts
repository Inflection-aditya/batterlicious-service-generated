import { UserSubscription } from '../typeorm/models/user.subscription.entity';
import { UserSubscriptionResponseDto } from '../../domain.types/user.subscription.types';

///////////////////////////////////////////////////////////////////////////////////

export class UserSubscriptionMapper {

    static toResponseDto = (userSubscription: UserSubscription): UserSubscriptionResponseDto => {
        if (userSubscription == null) {
            return null;
        }
        const dto: UserSubscriptionResponseDto = {
            id: userSubscription.id,
                        UserId: userSubscription.UserId,
            DeliveryTime: userSubscription.DeliveryTime,
            Status: userSubscription.Status,
            StartDate: userSubscription.StartDate,
            EndDate: userSubscription.EndDate,
            SubscriptionName: userSubscription.SubscriptionName,
            TotalAmount: userSubscription.TotalAmount,
            UsersAddressId: userSubscription.UsersAddress?.id,
            SubscriptionPlanId: userSubscription.SubscriptionPlan?.id,
            /*
            UsersAddress: userSubscription.UsersAddress? {
            UserId: userSubscription.UsersAddress.UserId,
            AddressType: userSubscription.UsersAddress.AddressType,
            AddressLine1: userSubscription.UsersAddress.AddressLine1,
            City: userSubscription.UsersAddress.City,
            PostalCode: userSubscription.UsersAddress.PostalCode,
            IsDefault: userSubscription.UsersAddress.IsDefault,
            AddressLine2: userSubscription.UsersAddress.AddressLine2,
            State: userSubscription.UsersAddress.State,            } : null,
            SubscriptionPlan: userSubscription.SubscriptionPlan? {
            PlanName: userSubscription.SubscriptionPlan.PlanName,
            Description: userSubscription.SubscriptionPlan.Description,
            Duration: userSubscription.SubscriptionPlan.Duration,
            PricePerDay: userSubscription.SubscriptionPlan.PricePerDay,
            TotalPrice: userSubscription.SubscriptionPlan.TotalPrice,            } : null
*/

        };
        return dto;
    };

}
