import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { S3Service } from '../s3/s3.service';
import { CreateClientDto } from './dto/create-client.dto';
import { EditClientDto } from './dto/edit-client.dto';

@Injectable()
export class ClientsService {
    constructor(
        private prisma: PrismaService,
        private s3Service: S3Service,
    ) { }

    async create(data: CreateClientDto) {
        return this.prisma.client.create({
            data: {
                name: data.name,
                type: data.type,
                document: data.document,
            },
        });
    }

    async edit(id: string, data: EditClientDto) {
        return this.prisma.client.update({
            where: {
                id,
            },
            data: {
                name: data.name,
                type: data.type,
                document: data.document,
            },
        });
    }

    async delete(id: string) {
        return this.prisma.client.delete({
            where: { id },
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
            where: { id },
            include: { documents: true },
        })
    }


    async uploadDocument(clientId: string, file: Express.Multer.File) {
        const upload = await this.s3Service.uploadFile(file);

        return this.prisma.document.create({
            data: {
                type: 'CEDULA',
                url: upload.url,
                clientId,
            },
        });
    }

    async getDocuments(clientId: string) {
        return this.prisma.document.findMany({
            where: {
                clientId,
            },
        })
    }
}
