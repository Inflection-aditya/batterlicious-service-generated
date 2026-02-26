import { PaymentMethods } from '../typeorm/models/payment.methods.entity';
import { PaymentMethodsResponseDto } from '../../domain.types/payment.methods.types';

///////////////////////////////////////////////////////////////////////////////////

export class PaymentMethodsMapper {

    static toResponseDto = (paymentMethods: PaymentMethods): PaymentMethodsResponseDto => {
        if (paymentMethods == null) {
            return null;
        }
        const dto: PaymentMethodsResponseDto = {
            id: paymentMethods.id,
                        UserId: paymentMethods.UserId,
            MethodType: paymentMethods.MethodType,
            MethodName: paymentMethods.MethodName,
            IsDefualt: paymentMethods.IsDefualt,
            IsActive: paymentMethods.IsActive,
            
        };
        return dto;
    };

}
