const employees = [
    { id: 101,
        name: "Sarah Johnson",
        department: "Engineering",
        position: "Senior Developer",
        primarySkill: "JavaScript",
        salary: 95000,
        yearsOfExperience: 6,
        isRemote: true,
        email: "sarah.johnson@company.com"
    },
    { id: 102,
        name: "Michael Chen",
        department: "Engineering",
        position: "Junior Developer",
        primarySkill: "Python",
        salary: 65000,
        yearsOfExperience: 2,
        isRemote: false,
        email: "michael.chen@company.com"
    },
    { id: 103,
        name: "Emily Rodriguez",
        department: "Marketing",
        position: "Marketing Manager",
        primarySkill: "SEO",
        salary: 78000,
        yearsOfExperience: 5,
        isRemote: true,
        email: "emily.rodriguez@company.com"
    },
    { id: 104,
        name: "David Kim",
        department: "Engineering",
        position: "DevOps Engineer",
        primarySkill: "Docker",
        salary: 92000,
        yearsOfExperience: 7,
        isRemote: true,
        email: "david.kim@company.com"
    },
    { id: 105,
        name: "Lisa Andeson",
        department: "Sales",
        position: "Sales Representative",
        primarySkill: "Negotiation",
        salary: 72000,
        yearsOfExperience: 4,
        isRemote: false,
        email: "lisa.anderson@company.com"
    },
    { id: 106,
        name: "James Wilson",
        department: "Engineering",
        position: "Senior Developer",
        primarySkill: "Java",
        salary: 98000,
        yearsOfExperience: 8,
        isRemote: true,
        email: "james.wilson@company.com"
    },
    { id: 107,
        name: "Rachel Green",
        department: "Engineering",
        position: "Frontend Developer",
        primarySkill: "JavaScript",
        salary: 88000,
        yearsOfExperience: 5,
        isRemote: true,
        email: "rachel.green@company.com"
    }
]

const newHires = [
    {
        id: 108,
        name: "Anna Taylor",
        department: "HR",
        position: "HR Specialist",
        primarySkill: "Recruitment",
        salary:68000,
        yearsOfExperience: 3,
        isRemote: false,
        email: "anna.taylor@company.com"
    },
     {
        id: 109,
        name: "Tom Brooks",
        department: "Engineering",
        position: "Backend Developer",
        primarySkill: "Node.js",
        salary:85000,
        yearsOfExperience: 4,
        isRemote: true,
        email: "tom.brooks@company.com"
    }
]

//q1
const departmentNames = employees.map(name => name.department);
const check = departmentNames.includes("Marketing");
console.log("Q1");
console.log(check);

//q2
const employeeNames = employees.map(name1 => name1.name);
console.log("Q2");
console.log(employeeNames.indexOf("David Kim"));

//q3
const found = employees.find(employee => employee.department == "Marketing");
console.log("Q3");
console.log(found);

//q4
const find = employees.findIndex(index => index.id == 104);
console.log("Q4");
console.log(find);

//q5
const experience = employees.some(year => year.yearsOfExperience>7);
console.log("Q5");
console.log(experience);

//q6
const engineer = employees.map(engineering => engineering.department == "Engineering");
const result = engineer.every(remote => remote.isRemote = true);
console.log("Q6");
console.log(result);


//q7
const conditions = employees.filter(condition => condition.isRemote = true && condition.salary > 80000);
console.log("Q7");
console.log(conditions);


//q8
const groups = employees.map(group => {return{name:group.name, email: group.email}});
console.log("Q8");
console.log(groups);


//q9
const dparts = employees.map(d => d.department);
const unique = dparts.filter((d,index)=> {return dparts.indexOf(d) === index});
const result1 = unique.join(",");
console.log("Q9");
console.log(result1);


//q10
const combined = employees.concat(newHires);
console.log("Q10");
console.log(combined);

//scenario html

