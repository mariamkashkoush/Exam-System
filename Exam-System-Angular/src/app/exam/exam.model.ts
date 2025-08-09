export interface Exam {
    id: number,
    title: string,
    description: string,
    createdAt: string, 
    userId:string,    
}

export interface AddUpdateExam{
    title:string,
    description:string
}

