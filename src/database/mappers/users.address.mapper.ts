import { UsersAddress } from '../typeorm/models/users.address.entity';
import { UsersAddressResponseDto } from '../../domain.types/users.address.types';

///////////////////////////////////////////////////////////////////////////////////

export class UsersAddressMapper {

    static toResponseDto = (usersAddress: UsersAddress): UsersAddressResponseDto => {
        if (usersAddress == null) {
            return null;
        }
        const dto: UsersAddressResponseDto = {
            id: usersAddress.id,
                        UserId: usersAddress.UserId,
            AddressType: usersAddress.AddressType,
            AddressLine1: usersAddress.AddressLine1,
            City: usersAddress.City,
            PostalCode: usersAddress.PostalCode,
            IsDefault: usersAddress.IsDefault,
            AddressLine2: usersAddress.AddressLine2,
            State: usersAddress.State,
            
        };
        return dto;
    };

}
