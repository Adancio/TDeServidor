import { Request, Response, NextFunction } from 'express'

export const allowRoles = (roles: string[]) => {

  return (req: Request, res: Response, next: NextFunction) => {
    const role = req.query.role as string  
    
    if (roles.includes(role)) {
      next()
    } else {
      res.status(403).json({ message: 'Access denied' })
    }
  }
}