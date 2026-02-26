// import { IsUrl } from "class-validator";
import "reflect-metadata";
import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    JoinColumn,
    OneToOne,
    ManyToOne,
    OneToMany,
    ManyToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
    JoinTable,
} from 'typeorm';
import { uuid } from "../../../domain.types/miscellaneous/system.types";
import { IsEmail, Max, Min , IsUrl } from "class-validator";
import { NotificationType } from '../../../domain.types/enums/notification.type.enum';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'user_notifications' })
export class UserNotification {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'uuid', nullable: false,  })
    UserId : string;

    @Column({ type: 'enum', enum: NotificationType, nullable: false,  })
    NotificationType : NotificationType;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    Title : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    Message : string;

    @Column({ type: 'boolean', nullable: false, default: false })
    IsRead : boolean;

    @Column({ type: 'boolean', nullable: false, default: false })
    IsPushSent : boolean;


    
    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
