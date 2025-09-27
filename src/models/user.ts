export interface User {
    id: string
    name: string
    email: string
    city: string
    age?: number
    createdAt: Date
    updatedAt: Date
  }
  
  export interface CreateUserRequest {
    name: string
    email: string
    city: string
    age?: number
  }
  
  export interface UserQueryParams {
    city?: string
    age?: number
    limit?: number
    offset?: number
  }