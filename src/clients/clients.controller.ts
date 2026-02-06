import { Controller, Body, Post, Get, Put, Delete, Param, UploadedFile, UseInterceptors, NotFoundException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { EditClientDto } from './dto/edit-client.dto';

@Controller('clients')
export class ClientsController {
    constructor(private readonly clientsService: ClientsService) { }

    @Post()
    create(@Body() dto: CreateClientDto) {
        return this.clientsService.create(dto);
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        const client = await this.clientsService.findOne(id)

        if (!client) {
            throw new NotFoundException('Cliente no encontrado');
        }

        return client
    }

    @Get()
    findAll() {
        return this.clientsService.findAll();
    }

    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() dto: EditClientDto,
    ) {
        return this.clientsService.edit(id, dto);
    }

    @Post(':id/documents')
    @UseInterceptors(FileInterceptor('file'))
    uploadDocument(
        @Param('id') id: string,
        @UploadedFile() file: Express.Multer.File,
    ) {
        return this.clientsService.uploadDocument(id, file);
    }

    @Get(':id/documents')
    getDocuments(@Param('id') id: string) {
        return this.clientsService.getDocuments(id)
    }
}
