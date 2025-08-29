import React from "react";
import { Groups, Student } from "../type";
import { group } from "console";

interface Type {
    elm:Student[]
   dele:Function;
   groupId:number
 
}
export const ClassStud: React.FC<Type> = React.memo(
    ({elm,groupId,dele}: Type): JSX.Element => {
   
    return (<div>
        <table className="table table-bordered">
                <thead>
                    <tr style={{fontSize:"19px"}}>
                        <td>id</td>
                        <td>Name</td>
                        <td>Surname</td>
                        <td>Email address</td>
                        <td>Phone</td>
                        <td>Date</td>
                        <td>Lessons</td>
                        <td>delete</td>
                    </tr>
                </thead>
            <tbody>
                {elm.map((elm,i)=>{

                    return( <tr key={i}>
                        <td>{elm.id}</td>
                        <td>{elm.name}</td>
                        <td>{elm.surname}</td>
                        <td>{elm.email}</td>
                        <td>{elm.phone}</td>
                        <td>{elm.registerDate.toDateString()}</td>
                        <td><ul>
                        {elm.lessons.map((ele,i)=>{
                            return(<li key={i}>{ele}</li>)
                        })}
                            </ul></td>
                            <td><button className="btn btn-danger" onClick={()=>dele(groupId,elm.id)}>delete student</button></td>
    
                    </tr>)
                })}
         
              
            </tbody>
        </table>
    </div>)
})