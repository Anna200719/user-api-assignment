import { Request, Response } from 'express'
import { userService } from '../services/userService'
import { CreateUserRequest, UserQueryParams } from '../models/user'

export class UserController {
  
  async createUser(req: Request, res: Response) {
    try {
      const userData: CreateUserRequest = req.body
      const newUser = userService.createUser(userData)
      
      res.status(201).json({
        success: true,
        data: newUser,
        message: 'User created successfully'
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create user'
      })
    }
  }

  async getUsers(req: Request, res: Response) {
    try {
      const queryParams: UserQueryParams = {
        city: req.query.city as string,
        age: req.query.age ? Number(req.query.age) : undefined,
        limit: req.query.limit ? Number(req.query.limit) : undefined,
        offset: req.query.offset ? Number(req.query.offset) : undefined
      }

      const users = userService.getUsers(queryParams)
      const totalCount = userService.getTotalCount(queryParams)

      res.status(200).json({
        success: true,
        data: users,
        pagination: {
          total: totalCount,
          count: users.length,
          offset: queryParams.offset || 0,
          limit: queryParams.limit || totalCount
        }
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to retrieve users'
      })
    }
  }

  async getUserById(req: Request, res: Response) {
    try {
      const { id } = req.params
      const user = userService.getUserById(id)

      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        })
      }

      res.status(200).json({
        success: true,
        data: user
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to retrieve user'
      })
    }
  }
}

export const userController = new UserController()