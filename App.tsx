import React, { useState } from 'react';
import { Groups, Student } from './type';
import { ShowGroup } from './ShowGroup';
import { ClassStud } from './Class';


function App() {

  const [group, setGroup] = useState<Groups[]>([
    { id: 1, groupName: 'BK201', students: [
      { id: 1, name: 'Aram', surname: "Aramyan", phone: 87965323241, email: 'Aramyan@mail', registerDate: new Date(2015, 4, 11), lessons: ['Javascript', 'React', 'Node'] },
      { id: 2, name: 'Arsen', surname: "Bamyan", phone: 86445323241, email: 'Bamyan@mail', registerDate: new Date(2014, 3, 11), lessons: ['Javascript'] },
      { id: 3, name: 'Aram', surname: "Aramyan", phone: 87965323241, email: 'Aramyan@mail', registerDate: new Date(2015, 4, 11), lessons: ['Javascript', 'Node'] },
    ] },
    { id: 2, groupName: 'BK206', students: [{ id: 2, name: 'Aren', surname: "Aryan", phone: 65413213201, email: 'Aryan@mail', registerDate: new Date(1997, 5, 10), lessons: ['Javascript', 'React'] }] },
    { id: 3, groupName: 'DH606', students: [{ id: 3, name: 'Maria', surname: "Makaryan", phone: 6946456460, email: 'Aryan@mail', registerDate: new Date(2005, 5, 10), lessons: ['Javascript', 'Angular', 'C++'] }] },
  ])

  return (
    <div className="App">
      <ShowGroup setGroup={setGroup} group={group} />

    </div>
  );
}

export default App;
