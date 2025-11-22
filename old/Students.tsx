import { Student } from "./Student";


export function Students() {

    const students = [
        {id:0, name:"Tihon", age:18, score:0},
        {id:1, name:"Shura", age:20, score:0},
        {id:2, name:"Sasha", age:20, score:0}
    ]


    const result = students.map(s => <Student prop={s} key={s.id}></Student>)

    return (
        <ul>
            {result}
        </ul>
    );


}