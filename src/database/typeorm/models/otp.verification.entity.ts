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
import { OtpPurpose } from '../../../domain.types/enums/otp.purpose.enum';


////////////////////////////////////////////////////////////////////////

@Entity({ name: 'otp_verifications' })
export class OtpVerification {
    
        @PrimaryGeneratedColumn('uuid')
        id : string;

        @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    Phone : string;

    @Column({ type: 'varchar', length: 64, nullable: false,  })
    @Max(64)
    @Min(0)
    Otp : string;

    @Column({ type: 'enum', enum: OtpPurpose, nullable: false,  })
    Purpose : OtpPurpose;

    @Column({ type: 'boolean', nullable: false, default: false })
    IsVerified : boolean;

    @Column({ type: 'int', nullable: false, default: 0 })
    @Max(64)
    @Min(0)
    Attempts : number;

    @Column({ type: 'timestamp', nullable: false,  })
    ExpiresAt : Date;

    @Column({ type: 'timestamp', nullable: false,  })
    VerifiedAt : Date;


    
    
    @CreateDateColumn()
    CreatedAt : Date;

    @UpdateDateColumn()
    UpdatedAt : Date;

    @DeleteDateColumn()
    DeletedAt : Date;
    
}
