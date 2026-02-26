import { DeliveryPartner } from '../typeorm/models/delivery.partner.entity';
import { DeliveryPartnerResponseDto } from '../../domain.types/delivery.partner.types';

///////////////////////////////////////////////////////////////////////////////////

export class DeliveryPartnerMapper {

    static toResponseDto = (deliveryPartner: DeliveryPartner): DeliveryPartnerResponseDto => {
        if (deliveryPartner == null) {
            return null;
        }
        const dto: DeliveryPartnerResponseDto = {
            id: deliveryPartner.id,
                        PartnerName: deliveryPartner.PartnerName,
            PartnerType: deliveryPartner.PartnerType,
            Phone: deliveryPartner.Phone,
            Email: deliveryPartner.Email,
            VehicleType: deliveryPartner.VehicleType,
            VehicleNo: deliveryPartner.VehicleNo,
            LicenseNo: deliveryPartner.LicenseNo,
            CoverageAreas: deliveryPartner.CoverageAreas,
            Rating: deliveryPartner.Rating,
            
        };
        return dto;
    };

}
