
import { Body, Controller, Post , Patch, Param, ParseIntPipe, Delete, HttpCode, HttpStatus, Get, Query, Req} from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { TodoEntity } from './entities/todo.entity';
import { TodoService } from './todo.service';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { GetTodosQueryDto } from './dto/get-todos-query.dto';
import { Request } from 'express';


type AuthenticatedRequest = Request & {
  userId: number;
};

@Controller('todos')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  // Créer un Todo
 @Post()
  addTodo(
  @Body() createTodoDto: CreateTodoDto,
  @Req() req: AuthenticatedRequest,
  ): Promise<TodoEntity> {
  return this.todoService.addTodo(
    createTodoDto,
    req.userId,
  );
}

  // Créer un Todo sans base de données
  @Post('test-without-database')
  addTodoWithoutDatabase(
  @Body() createTodoDto: CreateTodoDto,
) {
  return this.todoService.addTodoWithoutDatabase(createTodoDto);
  }

  // Modifier un Todo
  @Patch(':id')
  updateTodo(
  @Param('id', ParseIntPipe) id: number,
  @Body() updateTodoDto: UpdateTodoDto,
  @Req() req: AuthenticatedRequest,
) {
  return this.todoService.updateTodo(
    id,
    updateTodoDto,
    req.userId,
  );
}
  // Supprimer définitivement
 @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteTodo(
  @Param('id', ParseIntPipe) id: number,
  @Req() req: AuthenticatedRequest,
) {
  return this.todoService.deleteTodo(
    id,
    req.userId,
  );
}
  
 @Delete(':id/soft')
@HttpCode(HttpStatus.NO_CONTENT)
softDeleteTodo(
  @Param('id', ParseIntPipe) id: number,
  @Req() req: AuthenticatedRequest,
) {
  return this.todoService.softDeleteTodo(id, req.userId);
}
  
  // Restaurer un Todo
@Patch(':id/restore')
restoreTodo(
  @Param('id', ParseIntPipe) id: number,
  @Req() req: AuthenticatedRequest,
) {
  return this.todoService.restoreTodo(id, req.userId);
}

  // Compter les Todos par statut
@Get('stats/status')
countTodosByStatus() {
  return this.todoService.countTodosByStatus();
}

// Récupérer tous les Todos
// ancienne version :
//@Get()
//findAllTodos() {
//  return this.todoService.findAllTodos();
//}

// nouvelle version :
@Get()
findAllTodos(
  @Query() query: GetTodosQueryDto,
) {
  return this.todoService.findAllTodos(query);
}

// Récupérer un Todo par son ID
@Get(':id')
findTodoById(
  @Param('id', ParseIntPipe) id: number,
) {
  return this.todoService.findTodoById(id);
}



}
