import {
    Controller,
    Post,
    Param,
    UploadedFiles,
    UseInterceptors,
    Get,
  } from '@nestjs/common'
  import { FilesInterceptor } from '@nestjs/platform-express'
  import { DocumentsService } from './documents.service'
  
  @Controller('documents')
  export class DocumentsController {
    constructor(private readonly documentsService: DocumentsService) {}
  
    @Post(':clientId')
    @UseInterceptors(FilesInterceptor('files'))
    upload(
      @Param('clientId') clientId: string,
      @UploadedFiles() files: Express.Multer.File[],
    ) {
      return this.documentsService.upload(clientId, files)
    }
  
    @Get(':clientId')
    list(@Param('clientId') clientId: string) {
      return this.documentsService.list(clientId)
    }
  }
  