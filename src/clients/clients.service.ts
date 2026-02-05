import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClientDto } from './dto/create-client.dto';

@Injectable()
export class ClientsService {
    constructor(private prisma: PrismaService) {}

    async create(data: CreateClientDto) {
        return this.prisma.client.create({
            data: {
                name: data.name,
                type: data.type,
                document: data.document,
            },
        });
    }

    async findAll() {
        return this.prisma.client.findMany({
            include: {
                documents: true,
            },
        });
    }
    
    async findOne(id: string) {
        return this.prisma.client.findUnique({
            where: {
                id,
            },
            include: {
                documents: true,
            },
        });
    }
}
