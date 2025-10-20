let employee1=
{
    name: "esraa",
    age : 32,
    ismanager:false,
    jobTitle:"web developer",
    address:{
        country:"Egypt",
        city:"cairo"
    },
    skills:["html","css","react","javascript"],
    salary:[12000,14500,16000]

};
let employee2=
{
    name: "ahmed",
    age : 36,
    ismanager:true,
    jobTitle:"senior engineer",
    address:{
        country:"turkya",
        city:"istanbul"
    },
    skills:["php","paython","nodejs","javascript"],
    salary:[52000,54500,60000]

};
let employee3=
{
    name: "menna",
    age : 28,
    ismanager:false,
    jobTitle:"web designer",
    address:{
        country:"Egypt",
        city:"sohag"
    },
    skills:["html","css","bootstrap","javascript"],
    salary:[10000,11500,14000]

};

var employees=[employee1,employee2,employee3];
var sum=0;
var average;
for(let i=0;i<employees.length;i++)
{
    console.log("info of Emplpyee"+(i+1));
    console.log("empName :"+employees[i].name);
    console.log("joptitle " +employees[i].jobTitle);
    console.log("Ismanager :"+employees[i].ismanager);
    console.log("number of Skills ="+employees[i].skills.length);
    for(let j=0;j<employees[i].salary.length;j++)
    {
        sum+=employees[i].salary[j];
    }
    average=sum/employees[i].salary.length;
    console.log("average of salary = "+ average);
    console.log("===========================================");
}
var total=employees[0].salary[0]+employees[0].salary[1];
console.log("sum of salary of 2 month for emp1 = "+ total);

var companySalary=0;
var sumEmp=0;
for(let i=0;i<employees.length;i++)
{
    for(let j=0;j<employees[i].salary.length;j++)
    {
        sumEmp+=employees[i].salary[j];

    }
   // console.log(sumEmp);
    companySalary+=sumEmp;
   // console.log(companySalary);
}
console.log("the total salary of company = "+companySalary);

console.log("==================Data Types======================");
console.log(typeof employees[0].name);
console.log(typeof employees[0].age);
console.log(typeof employees[0].address);
console.log(typeof employees[0].salary);
console.log(typeof employees[0].skills);
console.log(typeof employees[0].ismanager) ;
console.log(typeof employees[0].jobTitle);

console.log("==========Bonus Challenge=========");
for(let i=0;i<employees.length;i++)
{
    console.log("=============info of Emplpyee"+(i+1)+"============");
    console.log("Hi , My Name Is "+employees[i].name +" And I Am "+employees[i].age+" Years Old   I Work As A "
        +employees[i].jobTitle+" My Salary Is "+employees[i].salary[0]+"  I Live In "+employees[i].address.country+" "
        +employees[i].address.city+"  And I Am A Manager "+employees[i].ismanager+"  My Skills Is "+employees[i].skills.length
    );
    console.log("=========================================")
}