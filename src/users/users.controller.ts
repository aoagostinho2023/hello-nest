import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import type { User } from './user.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // POST /users  -> cria usuário
  @Post()
  create(@Body() body: CreateUserDto): User {
    return this.usersService.create(body);
  }

  // GET /users   -> lista todos
  @Get()
  findAll(): User[] {
    return this.usersService.findAll();
  }

  // GET /users/:id -> busca um
  @Get(':id')
  findOne(@Param('id') id: string): User {
    return this.usersService.findOne(id);
  }

  // DELETE /users/:id -> remove
  @Delete(':id')
  remove(@Param('id') id: string): { message: string } {
    this.usersService.remove(id);
    return { message: 'User deleted' };
  }
}
