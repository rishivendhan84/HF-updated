import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const SECRET = () => process.env.JWT_SECRET || 'happy_dev_secret_change_me';

export function signToken(userId) {
  return jwt.sign({ sub: userId }, SECRET(), { expiresIn: '7d' });
}

/** Require a valid Bearer token; attaches req.user. */
export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ error: 'Authentication required' });

    const payload = jwt.verify(token, SECRET());
    const user = await User.findById(payload.sub);
    if (!user) return res.status(401).json({ error: 'Invalid session' });

    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}
