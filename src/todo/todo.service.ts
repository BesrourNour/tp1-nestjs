import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NotFoundException, BadRequestException,  ForbiddenException } from '@nestjs/common';

import { Repository } from 'typeorm'; // offre les méthodes CRUD
import { TodoEntity } from './entities/todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { StatusEnum } from './enums/status.enum';
import { GetTodosQueryDto } from './dto/get-todos-query.dto';

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(TodoEntity)
    private readonly todoRepository: Repository<TodoEntity>,
  ) {}

  // Création d'un Todo
  // Version 1 : création réelle dans la base de données
 async addTodo(
  createTodoDto: CreateTodoDto,
  userId: number,
): Promise<TodoEntity> {
  const todo = this.todoRepository.create({
    ...createTodoDto,
    userId: userId,
    status: StatusEnum.TODO,
  });

  return this.todoRepository.save(todo);
}
  // Version 2 : simulation sans enregistrement en base de données
  addTodoWithoutDatabase(
    createTodoDto: CreateTodoDto,
  ): Partial<TodoEntity> {
    return {
      id: 1,
      ...createTodoDto,
      status: StatusEnum.TODO,
      createdAt: new Date(),
    };
  }

  // Modifier un Todo existant
async updateTodo(
  id: number,
  updateTodoDto: UpdateTodoDto,
  userId: number,
): Promise<TodoEntity> {

  const todo = await this.todoRepository.findOneBy({ id });

  if (!todo) {
    throw new NotFoundException('Todo introuvable');
  }

  if (todo.userId !== userId) {
    throw new ForbiddenException(
      'Vous ne pouvez pas modifier le Todo d un autre utilisateur',
    );
  }

  Object.assign(todo, updateTodoDto);

  return this.todoRepository.save(todo);
}

  // Supprimer définitivement un Todo
async deleteTodo(
  id: number,
  userId: number,
): Promise<void> {

  const todo = await this.todoRepository.findOne({
    where: { id },
    withDeleted: true,
  });

  if (!todo) {
    throw new NotFoundException('Todo introuvable');
  }

  if (todo.userId !== userId) {
    throw new ForbiddenException(
      'Vous ne pouvez pas supprimer le Todo d un autre utilisateur',
    );
  }

  await this.todoRepository.delete(id);
}

  // Supprimer temporairement un Todo
 async softDeleteTodo(
  id: number,
  userId: number,
): Promise<void> {

  const todo = await this.todoRepository.findOneBy({ id });

  if (!todo) {
    throw new NotFoundException('Todo introuvable');
  }

  if (todo.userId !== userId) {
    throw new ForbiddenException(
      'Vous ne pouvez pas supprimer le Todo d un autre utilisateur',
    );
  }

  await this.todoRepository.softDelete(id);
}
  // Restaurer un Todo supprimé temporairement
async restoreTodo(
  id: number,
  userId: number,
): Promise<void> {

  const todo = await this.todoRepository.findOne({
    where: { id },
    withDeleted: true,
  });

  if (!todo) {
    throw new NotFoundException('Todo introuvable');
  }

  if (todo.userId !== userId) {
    throw new ForbiddenException(
      'Vous ne pouvez pas restaurer le Todo d un autre utilisateur',
    );
  }

  if (todo.deletedAt === null) {
    throw new BadRequestException(
      'Ce Todo n’est pas supprimé temporairement',
    );
  }

  await this.todoRepository.restore(id);
}

  // Compter le nombre de Todos par statut
  async countTodosByStatus(): Promise<Record<StatusEnum, number>> { // Record<StatusEnum, number> = objet js dont les clés sont de type StatusEnum et les valeurs sont de type number
    const counts: Record<StatusEnum, number> = {
      [StatusEnum.TODO]: 0, // initialisation à 0
      [StatusEnum.IN_PROGRESS]: 0,
      [StatusEnum.DONE]: 0,
    };

    const rows = await this.todoRepository
      .createQueryBuilder('todo') // crée un alias pour la table TodoEntity
      .select('todo.status', 'status')
      .addSelect('COUNT(todo.id)', 'count')
      .groupBy('todo.status')
      .getRawMany<{ status: StatusEnum; count: string }>();  // retourne un tableau d'objets bruts avec les colonnes sélectionnées

    for (const row of rows) {
      counts[row.status] = Number(row.count);
    }

    return counts;
  }

  // Récupérer tous les Todos
  // ancienne version :
  //async findAllTodos(): Promise<TodoEntity[]> {
  //  return this.todoRepository.find();
  //}

  // nouvelle version avec recherche, filtrage et pagination
  async findAllTodos(query: GetTodosQueryDto) {
    const { search, status } = query;
    const page = query.page ?? 1; // si page est undefined ou null, on prend 1 par défaut
    const limit = query.limit ?? 10;

    const queryBuilder =
      this.todoRepository.createQueryBuilder('todo');

    // Recherche dans le nom OU la description
    if (search?.trim()) {
      queryBuilder.andWhere(
        '(todo.name LIKE :search OR todo.description LIKE :search)',
        { search: `%${search.trim()}%` },
      );
    }

    // Filtre facultatif par statut
    if (status) {
      queryBuilder.andWhere('todo.status = :status', {
        status,
      });
    }

    // Pagination
    queryBuilder
      .orderBy('todo.id', 'ASC')
      .skip((page - 1) * limit)
      .take(limit);

    const [todos, total] =
      await queryBuilder.getManyAndCount();

    return {
      data: todos,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  // Récupérer un Todo par son ID
  async findTodoById(id: number): Promise<TodoEntity> {
    const todo = await this.todoRepository.findOneBy({ id });

    if (!todo) {
      throw new NotFoundException(
        `Todo avec l'id ${id} introuvable`,
      );
    }

    return todo;
  }
}