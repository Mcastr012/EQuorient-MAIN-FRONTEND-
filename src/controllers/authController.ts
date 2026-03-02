import { z } from 'zod';
import { Request, Response } from 'express';
import User from '../models/User';
import { AppError } from '../utils/AppError';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const REFRESH_COOKIE = 'refreshToken';
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env['NODE_ENV'] === 'production',
  sameSite: 'strict' as const,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
};

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = loginSchema.parse(req.body);

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
  }

  const match = await user.comparePassword(password);
  if (!match) {
    throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
  }

  const accessToken = signAccessToken(String(user._id));
  const refreshToken = signRefreshToken(String(user._id));

  res.cookie(REFRESH_COOKIE, refreshToken, COOKIE_OPTIONS);

  res.json({
    data: {
      accessToken,
      user: { _id: user._id, email: user.email, username: user.username },
    },
  });
}

export async function refresh(req: Request, res: Response): Promise<void> {
  const token: string | undefined = req.cookies[REFRESH_COOKIE];
  if (!token) {
    throw new AppError('No refresh token', 401, 'UNAUTHORIZED');
  }

  const payload = verifyRefreshToken(token);
  const user = await User.findById(payload.userId);
  if (!user) {
    throw new AppError('User not found', 401, 'UNAUTHORIZED');
  }

  const accessToken = signAccessToken(String(user._id));

  res.json({ data: { accessToken } });
}

export async function logout(_req: Request, res: Response): Promise<void> {
  res.clearCookie(REFRESH_COOKIE, {
    httpOnly: true,
    secure: process.env['NODE_ENV'] === 'production',
    sameSite: 'strict',
  });
  res.status(200).json({ data: { message: 'Logged out' } });
}
