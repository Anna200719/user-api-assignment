import { Request, Response, NextFunction } from 'express'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_AGE = 0 // in production, consider minimum age requirements (e.g., 16-21)
const MAX_AGE = 150
const MIN_LIMIT = 1
const MAX_LIMIT = 100

const isValidEmail = (email: string): boolean => {
  return EMAIL_REGEX.test(email)
}

const validateStringField = (value: any, fieldName: string, required = false): string | null => {
  if (required && (!value || typeof value !== 'string' || value.trim().length === 0)) {
    return `${fieldName} is required and must be a non-empty string`
  }
  if (value !== undefined && (typeof value !== 'string' || value.trim().length === 0)) {
    return `${fieldName} must be a non-empty string`
  }
  return null
}

const validateAge = (age: any): string | null => {
  if (age === undefined) return null
  
  // reject null, strings, objects explicitly  
  if (age === null || typeof age === 'string' && isNaN(Number(age))) {
    return `Age must be a valid number between ${MIN_AGE} and ${MAX_AGE}`
  }
  
  const ageNum = Number(age)
  if (isNaN(ageNum) || ageNum < MIN_AGE || ageNum > MAX_AGE) {
    return `Age must be a valid number between ${MIN_AGE} and ${MAX_AGE}`
  }
  return null
}

const collectErrors = (validations: (string | null)[]): string[] => {
  return validations.filter(error => error !== null) as string[]
}

export const validateCreateUser = (req: Request, res: Response, next: NextFunction) => {
  const { name, email, city, age } = req.body

  const errors = collectErrors([
    validateStringField(name, 'Name', true),
    validateStringField(email, 'Email', true),
    validateStringField(city, 'City', true),
    validateAge(age),
    email && !isValidEmail(email) ? 'Email format is invalid' : null
  ])

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    })
  }

  next()
}

export const validateUserQuery = (req: Request, res: Response, next: NextFunction) => {
  const { age, limit, offset } = req.query

  const errors = collectErrors([
    validateAge(age),
    limit && (isNaN(Number(limit)) || Number(limit) < MIN_LIMIT || Number(limit) > MAX_LIMIT) 
      ? `Limit must be a number between ${MIN_LIMIT} and ${MAX_LIMIT}` : null,
    offset && (isNaN(Number(offset)) || Number(offset) < 0) 
      ? 'Offset must be a non-negative number' : null
  ])

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    })
  }

  next()
}