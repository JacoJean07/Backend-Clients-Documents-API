import { IsEnum, IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export enum ClientTypeDto {
    PERSONA = 'PERSONA',
    EMPRESA = 'EMPRESA',
}

export class CreateClientDto {
    @IsString()
    @IsOptional()
    name: string;

    @IsString()
    @IsOptional()
    @Length(10, 13)
    document: string;

    @IsOptional()
    @IsEnum(ClientTypeDto)
    type: ClientTypeDto;
}