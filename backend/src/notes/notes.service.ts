import { Injectable } from '@nestjs/common';

@Injectable()
export class NotesService {
    private notes: { title: string }[] = [];

    findAll() {
        return this.notes;
    }

    create(note: { title: string }) {
        this.notes.push(note);
        return note;
    }
}
