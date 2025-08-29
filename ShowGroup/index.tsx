import React from "react"
import { Groups } from "../type"
import { ClassStud } from "../Class"

interface Type {
    group: Groups[]
    setGroup: Function

}
export const ShowGroup: React.FC<Type> = React.memo(
    ({ group, setGroup }: Type): JSX.Element => {
        const sele = (id: number): void => {
            setGroup([...group.filter(elem => elem.id !== id)])
        }
        const dele = (groupId:number, id: number): void => {
            const x =group.findIndex(elm=>elm.id==groupId)
            if(x!=-1){
                group[x].students = group[x].students.filter(elm=>elm.id!=id)
                setGroup([...group])
            }
        }
        return (<div>
            <table className="table table-bordered">
                <thead>
                    <tr><th>GroupName</th>
                        <th>Students</th> </tr>
                </thead>
                <tbody>
                    {group.map(elem => {
                        return (
                            <tr key={elem.id}>
                                <td>{elem.groupName}</td>
                                    <td><ClassStud dele={dele} groupId={elem.id} elm={elem.students} /></td>
                                    <td><button className="btn btn-dark form-control" onClick={() => sele(elem.id)} >&times;</button></td>

                            </tr>)})}
                </tbody>
            </table>
        </div>)
    }
) 