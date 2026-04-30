const UserService = require('../services/user.service');
const { AppError } = require('../middleware/errorHandler');
const redisClient = require('../database/redis');
const db = require('../config/database');

class UserController {
  static async register(req, res, next) {
    try {
      const { name, username, email, phone, password } = req.body;
      const user = await UserService.register({ name, username, email, phone, password });
      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        payload: user,
      });
    } catch (error) {
      next(error);
    }
  }

  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const { token, user } = await UserService.login(email, password);
      // Return only user data (no token) for /user/login
      res.status(200).json({
        success: true,
        message: 'Login successful',
        payload: user,
      });
    } catch (error) {
      next(error);
    }
  }


  static async getTransactionHistory(req, res, next) {
    try {
      const userId = req.user.userId;
      const history = await UserService.getTransactionHistory(userId);
      res.status(200).json({
        success: true,
        message: 'Transaction history retrieved',
        payload: history,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getTotalSpent(req, res, next) {
    try {
      const userId = req.user.userId;
      const totalSpent = await UserService.getTotalSpent(userId);
      res.status(200).json({
        success: true,
        message: 'Total spent retrieved',
        payload: { total_spent: totalSpent },
      });
    } catch (error) {
      next(error);
    }
  }
  static async getUserByEmail(req, res, next) {
    try {
      const { email } = req.params;
      const cacheKey = `user:${email}`; 
      const cachedData = await redisClient.get(cacheKey); 

      if (cachedData) {
        console.log('Cache HIT'); 
        return res.status(200).json({
          success: true,
          message: 'User retrieved from cache',
          source: 'cache',
          payload: JSON.parse(cachedData),
        });
      }
      console.log('Cache MISS');
      const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
      const user = result.rows[0];

      if (!user) {
        return next(new AppError('User not found', 404));
      }

      await redisClient.set(cacheKey, JSON.stringify(user), 'EX', 60);
      return res.status(200).json({
        success: true,
        message: 'User retrieved successfully', 
        source: 'database',
        payload: user,
      });

    } catch (error) {
      next(error);
    }
  }
  static async updateProfile(req, res, next) {
  try {
    const { id, name, username, email, phone, password, balance } = req.body;
    const updatedUser = await UserService.updateProfile(id, { name, username, email, phone, password, balance });
    
    if (updatedUser.email) {
      const cacheKey = `user:${updatedUser.email}`;
      await redisClient.del(cacheKey);
      console.log(`Cache invalidated for key: ${cacheKey}`);
    }

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      payload: updatedUser,
    });
  } catch (error) {
    next(error);
  }
}
}
module.exports = UserController;