export const environment = {
    examApiUrlBase:"http://localhost:5288/api" ,
    ExamApiRoutes:{
        exams:{
            getAll:'/exam',
            getById:(id:number)=>`/exam/${id}`,
            add:'/exam',
            update:(id:number)=>`/exam?id=${id}`,
            delete:(id:number)=>`/exam?id=${id}`

            
        },
        Auth:{

            login:'/Auth/login',
            register:'/Auth/register',
            me:'/Auth/me',
            logout:'/Auth/logout'


        }, 
        Question :{
            getAll:'/question',
            getById:(id:number)=>`/question/${id}`,
            getByExamId:(id:number)=>`/question/by-exam/${id}`,
            add:'/question',
            
            update:(id:number)=>`/question?id=${id}`,
            delete:(id:number)=>`/question?id=${id}`
        },
        UserExamResult:{
            getAll:"/UserExamResult",
            add:"/UserExamResult",
            update:"/UserExamResult",
            delete:(id:number)=>`/UserExamResult/${id}`,
            getById:(id:number)=>`/UserExamResult/${id}`,

        }

        },
        

    

};
