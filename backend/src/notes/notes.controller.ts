import { Body, Controller, Get, Post } from '@nestjs/common';
import { NotesService } from './notes.service';

@Controller('notes')
export class NotesController {
    constructor(private readonly service: NotesService) {}

    @Get()
    getNotes() {
        return this.service.findAll();
    }

    @Post()
    createNote(@Body() body: {title: string }) {
        return this.service.create(body);
    }

}
