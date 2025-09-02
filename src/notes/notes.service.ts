import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note } from './note.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';


@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private notesRepository: Repository<Note>,
  ) {}

  async findAll(): Promise<Note[]> {
    return this.notesRepository.find();
  }

  async findOne(id: number): Promise<Note | null> {
    return this.notesRepository.findOne({ where: { id } });
  }

  async create(createNoteDto: CreateNoteDto): Promise<Note> {
    const newNote = this.notesRepository.create(createNoteDto);
    return this.notesRepository.save(newNote);
  }

  async update(id: number, updateNoteDto: UpdateNoteDto): Promise<Note | null> {
    await this.notesRepository.update(id, updateNoteDto);
    return this.notesRepository.findOne({ where: { id } });
  }

  async remove(id: number): Promise<void> {
    await this.notesRepository.delete(id);
  }
}