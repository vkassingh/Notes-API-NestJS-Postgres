import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  NotFoundException, 
} from '@nestjs/common';
import { NotesService } from './notes.service';
import { Note } from './note.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';


@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

@Get()
  findAll(): Promise<Note[]> {
    return this.notesService.findAll();
  }


@Get(':id')
async findOne(@Param('id') id: string): Promise<Note> {
  const note = await this.notesService.findOne(+id);
  if (!note) {
    throw new NotFoundException(`Note with ID ${id} not found`);
  }
  return note;
}

@Post()
  create(@Body() createNoteDto: CreateNoteDto): Promise<Note> {
    return this.notesService.create(createNoteDto);
  }

@Put(':id')
async update(
  @Param('id') id: string,
  @Body() updateNoteDto: UpdateNoteDto,
): Promise<Note> {
  const note = await this.notesService.update(+id, updateNoteDto);
  if (!note) {
    throw new NotFoundException(`Note with ID ${id} not found`);
  }
  return note;
}

@Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.notesService.remove(+id);
  }
}