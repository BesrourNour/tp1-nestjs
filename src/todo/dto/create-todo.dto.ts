import { IsEnum, IsNotEmpty, IsString, MaxLength, MinLength,IsOptional } from 'class-validator';
import { VALIDATION_MESSAGES } from '../../common/constants/validation-messages';
import { StatusEnum } from '../enums/status.enum';



export class CreateTodoDto { // définit les champs que le user doit envoyer pour créer un todo
  @IsString({
    message: VALIDATION_MESSAGES.NAME_MUST_BE_STRING,
  })
  @IsNotEmpty({
    message: VALIDATION_MESSAGES.NAME_REQUIRED,
  })
  @MinLength(3, {
    message: VALIDATION_MESSAGES.NAME_MIN_LENGTH,
  })
  @MaxLength(10, {
    message: VALIDATION_MESSAGES.NAME_MAX_LENGTH,
  })
  name: string;

  @IsString({
    message: VALIDATION_MESSAGES.DESCRIPTION_MUST_BE_STRING,
  })
  @IsNotEmpty({
    message: VALIDATION_MESSAGES.DESCRIPTION_REQUIRED,
  })
  @MinLength(10, {
    message: VALIDATION_MESSAGES.DESCRIPTION_MIN_LENGTH,
  })
  description: string;

  @IsOptional()
  @IsEnum(StatusEnum, {
    message:  VALIDATION_MESSAGES.STATUS_INVALID,
  })
  status?: StatusEnum;

}
