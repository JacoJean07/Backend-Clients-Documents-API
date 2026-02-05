import { IsEnum, IsNotEmpty, IsString, Length } from 'class-validator';

export enum ClientTypeDto {
    PERSONA = 'PERSONA',
    EMPRESA = 'EMPRESA',
}

export class CreateClientDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @Length(10, 13)
    document: string;

    @IsEnum(ClientTypeDto)
    type: ClientTypeDto;
}