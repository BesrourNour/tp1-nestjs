
import { Body, Controller, Post , Patch, Param, ParseIntPipe, Delete, HttpCode, HttpStatus, Get, Query} from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { TodoEntity } from './entities/todo.entity';
import { TodoService } from './todo.service';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { GetTodosQueryDto } from './dto/get-todos-query.dto';

@Controller('todos')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  // Créer un Todo
  @Post()
  addTodo(@Body() createTodoDto: CreateTodoDto): Promise<TodoEntity> {
    return this.todoService.addTodo(createTodoDto);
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
    @Param('id', ParseIntPipe) id: number, // prend l'id de l'URL et le convertit en entier
    @Body() updateTodoDto: UpdateTodoDto, // prend le corps de la requête et le convertit en objet UpdateTodoDto
  ) {
    return this.todoService.updateTodo(id, updateTodoDto);
  }
  
  // Supprimer définitivement
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // code 204, pour indiquer que la réponse(suppression réussie) n'a pas de contenu
  deleteTodo(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.deleteTodo(id);
  }
  
  // Supprimer temporairement
  @Delete(':id/soft')
  @HttpCode(HttpStatus.NO_CONTENT)
  softDeleteTodo(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.softDeleteTodo(id);
  }
  
  // Restaurer un Todo
  @Patch(':id/restore')
  restoreTodo(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.restoreTodo(id);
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
