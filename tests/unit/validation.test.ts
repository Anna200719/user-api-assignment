import { Request, Response, NextFunction } from 'express'
import { validateCreateUser, validateUserQuery } from '../../src/middleware/validation'

describe('Validation Middleware', () => {
  let req: Partial<Request>
  let res: Partial<Response>
  let next: NextFunction

  beforeEach(() => {
    req = {}
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    }
    next = jest.fn()
  })

  describe('validateCreateUser', () => {
    it('should pass validation with valid data', () => {
      req.body = {
        name: 'John Doe',
        email: 'john@example.com',
        city: 'New York',
        age: 30
      }

      validateCreateUser(req as Request, res as Response, next)

      expect(next).toHaveBeenCalled()
      expect(res.status).not.toHaveBeenCalled()
    })

    it('should fail when required fields are missing', () => {
      req.body = {}

      validateCreateUser(req as Request, res as Response, next)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith({
        error: 'Validation failed',
        details: expect.arrayContaining([
          expect.stringContaining('Name is required'),
          expect.stringContaining('Email is required'),
          expect.stringContaining('City is required')
        ])
      })
      expect(next).not.toHaveBeenCalled()
    })

    it('should fail with empty strings', () => {
      req.body = {
        name: '   ',
        email: '',
        city: '   '
      }

      validateCreateUser(req as Request, res as Response, next)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith({
        error: 'Validation failed',
        details: expect.arrayContaining([
          expect.stringContaining('Name is required'),
          expect.stringContaining('Email is required'),
          expect.stringContaining('City is required')
        ])
      })
    })

    it('should fail with invalid email formats', () => {
      const invalidEmails = [
        'invalid-email',
        '@example.com',
        'user@',
        'user@domain',
        'user.domain.com',
        'user space@domain.com'
      ]

      invalidEmails.forEach(email => {
        req.body = {
          name: 'John Doe',
          email: email,
          city: 'New York'
        }

        validateCreateUser(req as Request, res as Response, next)

        expect(res.status).toHaveBeenCalledWith(400)
        expect(res.json).toHaveBeenCalledWith({
          error: 'Validation failed',
          details: ['Email format is invalid']
        })

        // Reset mocks for next iteration
        jest.clearAllMocks()
      })
    })

    it('should fail with age boundary values', () => {
      const invalidAges = [-1, 151, 'invalid', null]

      invalidAges.forEach(age => {
        req.body = {
          name: 'John Doe',
          email: 'john@example.com',
          city: 'New York',
          age: age
        }

        validateCreateUser(req as Request, res as Response, next)

        expect(res.status).toHaveBeenCalledWith(400)
        expect(res.json).toHaveBeenCalledWith({
          error: 'Validation failed',
          details: ['Age must be a valid number between 0 and 150']
        })

        jest.clearAllMocks()
      })
    })

    it('should pass with age boundary valid values', () => {
      const validAges = [0, 150]

      validAges.forEach(age => {
        req.body = {
          name: 'John Doe',
          email: 'john@example.com',
          city: 'New York',
          age: age
        }

        validateCreateUser(req as Request, res as Response, next)

        expect(next).toHaveBeenCalled()
        expect(res.status).not.toHaveBeenCalled()

        jest.clearAllMocks()
      })
    })
  })

  describe('validateUserQuery', () => {
    it('should pass with valid query parameters', () => {
      req.query = {
        city: 'New York',
        age: '30',
        limit: '10',
        offset: '0'
      }

      validateUserQuery(req as Request, res as Response, next)

      expect(next).toHaveBeenCalled()
      expect(res.status).not.toHaveBeenCalled()
    })

    it('should fail with invalid limit boundary values', () => {
      const invalidLimits = ['0', '101', '-1', 'invalid']

      invalidLimits.forEach(limit => {
        req.query = { limit }

        validateUserQuery(req as Request, res as Response, next)

        expect(res.status).toHaveBeenCalledWith(400)
        expect(res.json).toHaveBeenCalledWith({
          error: 'Validation failed',
          details: ['Limit must be a number between 1 and 100']
        })

        jest.clearAllMocks()
      })
    })

    it('should pass with valid limit boundary values', () => {
      const validLimits = ['1', '100']

      validLimits.forEach(limit => {
        req.query = { limit }

        validateUserQuery(req as Request, res as Response, next)

        expect(next).toHaveBeenCalled()
        expect(res.status).not.toHaveBeenCalled()

        jest.clearAllMocks()
      })
    })

    it('should fail with invalid offset values', () => {
      const invalidOffsets = ['-1', 'invalid']

      invalidOffsets.forEach(offset => {
        req.query = { offset }

        validateUserQuery(req as Request, res as Response, next)

        expect(res.status).toHaveBeenCalledWith(400)
        expect(res.json).toHaveBeenCalledWith({
          error: 'Validation failed',
          details: ['Offset must be a non-negative number']
        })

        jest.clearAllMocks()
      })
    })

    it('should handle multiple validation errors', () => {
      req.query = {
        age: '200',
        limit: '150',
        offset: '-5'
      }

      validateUserQuery(req as Request, res as Response, next)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith({
        error: 'Validation failed',
        details: expect.arrayContaining([
          'Age must be a valid number between 0 and 150',
          'Limit must be a number between 1 and 100',
          'Offset must be a non-negative number'
        ])
      })
    })
  })
})