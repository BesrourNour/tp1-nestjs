import { IsEnum, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

import { StatusEnum } from '../enums/status.enum';
import { VALIDATION_MESSAGES } from '../../common/constants/validation-messages';

export class UpdateTodoDto {
  // @IsOptional: Mehouch Obligatoire, el client ynajem yeb3athou wala la. Ama ken ba3athou, el validation tetgud.
  @IsOptional()
  @IsString({ message: VALIDATION_MESSAGES.NAME_MUST_BE_STRING })
  @MinLength(3, { message: VALIDATION_MESSAGES.NAME_MIN_LENGTH })
  @MaxLength(10, { message: VALIDATION_MESSAGES.NAME_MAX_LENGTH })
  name?: string;

  @IsOptional()
  @IsString({ message: VALIDATION_MESSAGES.DESCRIPTION_MUST_BE_STRING })
  @MinLength(10, { message: VALIDATION_MESSAGES.DESCRIPTION_MIN_LENGTH })
  description?: string;

  // "Le statut doit être une des valeurs de vos status" => @IsEnum(StatusEnum)
  @IsOptional()
  @IsEnum(StatusEnum, { message: VALIDATION_MESSAGES.STATUS_INVALID })
  status?: StatusEnum;
}


// njmo naamlo haka =>  
// import { PartialType } from '@nestjs/mapped-types';
//import { CreateTodoDto } from './create-todo.dto';
// export class UpdateTodoDto extends PartialType(CreateTodoDto) {}