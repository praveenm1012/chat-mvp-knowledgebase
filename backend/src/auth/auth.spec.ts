import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from './entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

describe('Auth', () => {
  let service: AuthService;
  let controller: AuthController;
  let userRepository: jest.Mocked<Repository<User>>;
  let jwtService: jest.Mocked<JwtService>;

  const mockUserRepository = {
    find: jest.fn(),
    findOne: jest.fn(),
    save: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findOneOrFail: jest.fn(),
  };

  const mockJwtService = {
    sign: jest.fn(),
    verify: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        AuthService,
        {
          provide: getRepositoryToken(User),
          useValue: mockUserRepository,
        },
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    controller = module.get<AuthController>(AuthController);
    userRepository = module.get(getRepositoryToken(User));
    jwtService = module.get(JwtService);
  });

  // ── Register ─────────────────────────────────────────────────────────────

  describe('POST /auth/register', () => {
    const registerDto: RegisterDto = {
      email: 'test@example.com',
      password: 'StrongPass123!',
    };

    it('should register a new user and return id, email, created_at', async () => {
      const savedUser: Partial<User> = {
        id: 'uuid-1234',
        email: registerDto.email,
        passwordHash: 'hashed_password',
        createdAt: new Date('2024-01-01T00:00:00.000Z'),
      };

      userRepository.findOne.mockResolvedValue(null);
      userRepository.create.mockReturnValue(savedUser as User);
      userRepository.save.mockResolvedValue(savedUser as User);

      const result = await controller.register(registerDto);

      expect(userRepository.findOne).toHaveBeenCalledWith({ where: { email: registerDto.email } });
      expect(userRepository.create).toHaveBeenCalled();
      expect(userRepository.save).toHaveBeenCalled();
      expect(result).toEqual({
        id: 'uuid-1234',
        email: registerDto.email,
        created_at: '2024-01-01T00:00:00.000Z',
      });
    });

    it('should throw ConflictException if email is already in use', async () => {
      const existingUser: Partial<User> = {
        id: 'uuid-existing',
        email: registerDto.email,
      };

      userRepository.findOne.mockResolvedValue(existingUser as User);

      await expect(controller.register(registerDto)).rejects.toThrow(ConflictException);
      expect(userRepository.save).not.toHaveBeenCalled();
    });
  });

  // ── Login ─────────────────────────────────────────────────────────────────

  describe('POST /auth/login', () => {
    const loginDto: LoginDto = {
      email: 'test@example.com',
      password: 'StrongPass123!',
    };

    it('should return an access_token on valid credentials', async () => {
      const hashedPassword = await bcrypt.hash(loginDto.password, 12);
      const existingUser: Partial<User> = {
        id: 'uuid-1234',
        email: loginDto.email,
        passwordHash: hashedPassword,
      };

      userRepository.findOne.mockResolvedValue(existingUser as User);
      mockJwtService.sign.mockReturnValue('signed.jwt.token');

      const result = await controller.login(loginDto);

      expect(userRepository.findOne).toHaveBeenCalledWith({ where: { email: loginDto.email } });
      expect(jwtService.sign).toHaveBeenCalledWith({ sub: 'uuid-1234', email: loginDto.email });
      expect(result).toEqual({ access_token: 'signed.jwt.token' });
    });

    it('should throw UnauthorizedException if user does not exist', async () => {
      userRepository.findOne.mockResolvedValue(null);

      await expect(controller.login(loginDto)).rejects.toThrow(UnauthorizedException);
      expect(jwtService.sign).not.toHaveBeenCalled();
    });

    it('should throw UnauthorizedException if password is incorrect', async () => {
      const hashedPassword = await bcrypt.hash('DifferentPassword!', 12);
      const existingUser: Partial<User> = {
        id: 'uuid-1234',
        email: loginDto.email,
        passwordHash: hashedPassword,
      };

      userRepository.findOne.mockResolvedValue(existingUser as User);

      await expect(controller.login(loginDto)).rejects.toThrow(UnauthorizedException);
      expect(jwtService.sign).not.toHaveBeenCalled();
    });
  });
});
