import React from "react";
export type Groups={
    id:number;
    groupName:string;
    students:Student[]
  }
  export type Student={
  id:number;
  name:string;
  surname:string;
  phone:number;
  email:string;
  registerDate:Date;
  lessons:string[]
  }
