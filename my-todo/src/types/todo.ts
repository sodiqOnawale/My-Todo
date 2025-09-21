export interface Todo {
    id: string
    text: string
    completed: boolean
    createdAt: Date
    updatedAt: Date
    dueDAte: Date
    dueTime: string
}

export type FilterType = "all" | "active" | "completed" | "overdue" | "today" | "upcoming" 