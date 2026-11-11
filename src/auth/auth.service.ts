import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { User, UserRole } from '../user/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  // INSCRIPTION
  async register(registerDto: RegisterDto) {
    const { username, email, password } = registerDto; // extrait les champs du DTO

    // Vérifier l'unicité du username et de l'email
    const existingUser = await this.userRepository
      .createQueryBuilder('user')
      .where('user.username = :username', { username })
      .orWhere('user.email = :email', { email })
      .getOne(); // renvoie le premier résultat ou null si aucun résultat n'est trouvé

    if (existingUser) {
      throw new ConflictException( // erreur 409
        'Ce nom d’utilisateur ou cet e-mail est déjà utilisé',
      );
    }

    // Hacher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10); // await car bcrypt est asynchrone(CPU-intensive)

    // Créer le nouvel utilisateur
    const user = this.userRepository.create({ // instancie l'entité sans l'enregistrer dans la BD
      username,
      email,
      password: hashedPassword,
      role: UserRole.USER,
    });

    const savedUser = await this.userRepository.save(user);

    // Créer le token JWT
    const accessToken = await this.generateToken(savedUser);

    // Ne pas renvoyer le hash du mot de passe
    return {
      message: 'Inscription réussie',
      user: {
        id: savedUser.id,
        username: savedUser.username,
        email: savedUser.email,
        role: savedUser.role,
      },
      access_token: accessToken,
    };
  }

  // CONNEXION (Passport a déjà validé l'utilisateur)
  async login(user: Pick<User, 'id' | 'username' | 'email' | 'role'>) {
    const accessToken = await this.generateToken(user);

    return {
      message: 'Connexion réussie',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      access_token: accessToken,
    };
  }

  // Validation de l'utilisateur pour la stratégie locale de passport
  async validateUser(username: string, password: string) {
    const user = await this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.username = :username', { username })
      .getOne();

    if (!user) {
      return null;
    }

    const passwordIsValid = await bcrypt.compare(password, user.password);

    if (!passwordIsValid) {
      return null;
    }

    // Ne jamais retourner le mot de passe au contrôleur
    const { password: _, ...safeUser } = user;
    return safeUser;
  }

  // Génération du JWT
  private async generateToken(
    user: Pick<User, 'id' | 'username' | 'role'>,
  ): Promise<string> {
    const payload = {
      sub: user.id, // sub : convention JWT pour subject, ici l'id de l'utilisateur
      username: user.username,
      role: user.role,
    };

    return this.jwtService.signAsync(payload);
  }

}