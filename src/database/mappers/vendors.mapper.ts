import { Vendors } from '../typeorm/models/vendors.entity';
import { VendorsResponseDto } from '../../domain.types/vendors.types';

///////////////////////////////////////////////////////////////////////////////////

export class VendorsMapper {

    static toResponseDto = (vendors: Vendors): VendorsResponseDto => {
        if (vendors == null) {
            return null;
        }
        const dto: VendorsResponseDto = {
            id: vendors.id,
                        BusinessName: vendors.BusinessName,
            BusinessType: vendors.BusinessType,
            Description: vendors.Description,
            Logo: vendors.Logo,
            ContactPhone: vendors.ContactPhone,
            ContactEmail: vendors.ContactEmail,
            OpeningHours: vendors.OpeningHours,
            Rating: vendors.Rating,
            UsersAddressId: vendors.UsersAddress?.id,
            /*
            UsersAddress: vendors.UsersAddress? {
            UserId: vendors.UsersAddress.UserId,
            AddressType: vendors.UsersAddress.AddressType,
            AddressLine1: vendors.UsersAddress.AddressLine1,
            City: vendors.UsersAddress.City,
            PostalCode: vendors.UsersAddress.PostalCode,
            IsDefault: vendors.UsersAddress.IsDefault,
            AddressLine2: vendors.UsersAddress.AddressLine2,
            State: vendors.UsersAddress.State,            } : null
*/

        };
        return dto;
    };

}
