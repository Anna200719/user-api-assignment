import { User, CreateUserRequest, UserQueryParams } from '../models/user'
import { randomUUID } from 'crypto'

export class UserService {
  private users: User[] = []

  createUser(userData: CreateUserRequest): User {
    const existingUser = this.users.find(user => user.email === userData.email)
    if (existingUser) {
      throw new Error('User with this email already exists')
    }

    const newUser: User = {
      id: randomUUID(),
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    this.users.push(newUser)
    return newUser
  }

  getUsers(queryParams: UserQueryParams = {}): User[] {
    let filteredUsers = [...this.users]

    if (queryParams.city) {
      filteredUsers = filteredUsers.filter(user => 
        user.city.toLowerCase().includes(queryParams.city!.toLowerCase())
      )
    }

    if (queryParams.age) {
      filteredUsers = filteredUsers.filter(user => user.age === queryParams.age)
    }

    const offset = queryParams.offset || 0
    const limit = queryParams.limit || filteredUsers.length
    
    return filteredUsers.slice(offset, offset + limit)
  }

  getUserById(id: string): User | null {
    return this.users.find(user => user.id === id) || null
  }

  getTotalCount(queryParams: UserQueryParams = {}): number {
    let filteredUsers = [...this.users]

    if (queryParams.city) {
      filteredUsers = filteredUsers.filter(user => 
        user.city.toLowerCase().includes(queryParams.city!.toLowerCase())
      )
    }

    if (queryParams.age) {
      filteredUsers = filteredUsers.filter(user => user.age === queryParams.age)
    }

    return filteredUsers.length
  }

  clearUsers(): void {
    this.users = []
  }
}

export const userService = new UserService()