import { SubscriptionPlan } from '../typeorm/models/subscription.plan.entity';
import { SubscriptionPlanResponseDto } from '../../domain.types/subscription.plan.types';

///////////////////////////////////////////////////////////////////////////////////

export class SubscriptionPlanMapper {

    static toResponseDto = (subscriptionPlan: SubscriptionPlan): SubscriptionPlanResponseDto => {
        if (subscriptionPlan == null) {
            return null;
        }
        const dto: SubscriptionPlanResponseDto = {
            id: subscriptionPlan.id,
                        PlanName: subscriptionPlan.PlanName,
            Description: subscriptionPlan.Description,
            Duration: subscriptionPlan.Duration,
            PricePerDay: subscriptionPlan.PricePerDay,
            TotalPrice: subscriptionPlan.TotalPrice,
            
        };
        return dto;
    };

}
