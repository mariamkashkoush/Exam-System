import { IChoices } from "./ichoices";

export interface IQuestion {
    id : number;
    questionText: string;
    examId: number;
    choises: IChoices[];

}
