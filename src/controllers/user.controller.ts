import { Request, Response } from 'express'

const users = [
    { id: 1, name: 'maria', email: 'correo1' },
    { id: 2, name: 'juan', email: 'correo2' }
]

export const getUsers = (req: Request, res: Response) => {
    res.json(users)
}

export const getUserbyId = (req: Request, res: Response) => {
    const { id } = req.params
    const user = users.find(u => u.id === Number(id))

    if (!user) {
        res.status(404).json({ message: 'User not found' })
        return
    }
    res.json(user)
}

export const createUser = (req: Request, res: Response) => {
    const { name, email } = req.body
    const newUser = { id: users.length + 1, name, email }
    users.push(newUser)
    res.status(201).json(newUser)
}

export const updateUser = (req: Request, res: Response) => {
    const { id } = req.params
    const { name, email } = req.body
    const user = users.findIndex(u => u.id === Number(id))
    if (user === -1) {
        res.status(404).json({ message: 'User not found' })
        return
    }
    users[user] = { ...users[user], name, email }
    res.json(users[user])
}

export const deleteUser = (req: Request, res: Response) => {
    const { id } = req.params
    const { name, email } = req.body
    const user = users.findIndex(u => u.id === Number(id))
    if (user === -1) {
        res.status(404).json({ message: 'User not found' })
        return
    }
    users.splice(user, 1)
    res.json({ message: 'User removed' }) //I should add an state field to turn into -1 when something is deleted making it imposible to reach for users instead of removing it
}

export default { getUsers, getUserbyId, createUser, updateUser, deleteUser }