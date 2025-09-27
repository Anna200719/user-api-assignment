import { UserService } from '../../src/services/userService'
import { CreateUserRequest } from '../../src/models/user'

describe('UserService', () => {
  let userService: UserService

  beforeEach(() => {
    userService = new UserService()
  })

  describe('createUser', () => {
    const validUserData: CreateUserRequest = {
      name: 'John Doe',
      email: 'john@example.com',
      city: 'New York',
      age: 30
    }

    it('should create a user successfully', () => {
      const user = userService.createUser(validUserData)

      expect(user).toMatchObject({
        name: 'John Doe',
        email: 'john@example.com',
        city: 'New York',
        age: 30
      })
      expect(user.id).toBeDefined()
      expect(user.createdAt).toBeInstanceOf(Date)
      expect(user.updatedAt).toBeInstanceOf(Date)
    })

    it('should throw error for duplicate email', () => {
      userService.createUser(validUserData)

      expect(() => {
        userService.createUser(validUserData)
      }).toThrow('User with this email already exists')
    })

    it('should create user without age', () => {
      const userWithoutAge = {
        name: 'Jane Doe',
        email: 'jane@example.com',
        city: 'London'
      }

      const user = userService.createUser(userWithoutAge)
      expect(user.age).toBeUndefined()
    })
  })

  describe('getUsers', () => {
    beforeEach(() => {
      userService.createUser({ name: 'John', email: 'john@test.com', city: 'New York', age: 30 })
      userService.createUser({ name: 'Jane', email: 'jane@test.com', city: 'London', age: 25 })
      userService.createUser({ name: 'Bob', email: 'bob@test.com', city: 'New York', age: 35 })
    })

    it('should return all users when no filters', () => {
      const users = userService.getUsers()
      expect(users).toHaveLength(3)
    })

    it('should filter users by city', () => {
      const users = userService.getUsers({ city: 'New York' })
      expect(users).toHaveLength(2)
      expect(users.every(user => user.city === 'New York')).toBe(true)
    })

    it('should filter users by age', () => {
      const users = userService.getUsers({ age: 30 })
      expect(users).toHaveLength(1)
      expect(users[0].name).toBe('John')
    })

    it('should apply pagination', () => {
      const users = userService.getUsers({ limit: 2, offset: 1 })
      expect(users).toHaveLength(2)
    })

    it('should filter by city case-insensitive', () => {
      const users = userService.getUsers({ city: 'new york' })
      expect(users).toHaveLength(2)
    })
  })

  describe('getUserById', () => {
    it('should return user when found', () => {
      const createdUser = userService.createUser({
        name: 'Test User',
        email: 'test@example.com',
        city: 'Test City'
      })

      const foundUser = userService.getUserById(createdUser.id)
      expect(foundUser).toEqual(createdUser)
    })

    it('should return null when user not found', () => {
      const user = userService.getUserById('non-existent-id')
      expect(user).toBeNull()
    })
  })
})