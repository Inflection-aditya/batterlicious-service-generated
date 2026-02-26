import { DeliveryCharges } from '../typeorm/models/delivery.charges.entity';
import { DeliveryChargesResponseDto } from '../../domain.types/delivery.charges.types';

///////////////////////////////////////////////////////////////////////////////////

export class DeliveryChargesMapper {

    static toResponseDto = (deliveryCharges: DeliveryCharges): DeliveryChargesResponseDto => {
        if (deliveryCharges == null) {
            return null;
        }
        const dto: DeliveryChargesResponseDto = {
            id: deliveryCharges.id,
                        ServiceType: deliveryCharges.ServiceType,
            MinDistance: deliveryCharges.MinDistance,
            MaxDistance: deliveryCharges.MaxDistance,
            BaseCharge: deliveryCharges.BaseCharge,
            PerKmCharge: deliveryCharges.PerKmCharge,
            
        };
        return dto;
    };

}
