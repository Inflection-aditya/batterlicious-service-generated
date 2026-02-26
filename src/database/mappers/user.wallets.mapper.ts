import { UserWallets } from '../typeorm/models/user.wallets.entity';
import { UserWalletsResponseDto } from '../../domain.types/user.wallets.types';

///////////////////////////////////////////////////////////////////////////////////

export class UserWalletsMapper {

    static toResponseDto = (userWallets: UserWallets): UserWalletsResponseDto => {
        if (userWallets == null) {
            return null;
        }
        const dto: UserWalletsResponseDto = {
            id: userWallets.id,
                        UserId: userWallets.UserId,
            Balance: userWallets.Balance,
            
        };
        return dto;
    };

}
