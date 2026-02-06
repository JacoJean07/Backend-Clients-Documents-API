import { IsEnum, IsOptional, IsString, Length } from 'class-validator';

export enum ClientType {
    PERSONA = 'PERSONA',
    EMPRESA = 'EMPRESA',
}

export class EditClientDto {
    @IsOptional()
    @IsString()
    name?: string
  
    @IsOptional()
    @IsString()
    document?: string
  
    @IsOptional()
    @IsEnum(ClientType)
    type?: ClientType
  }