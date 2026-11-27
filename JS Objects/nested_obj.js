// Nested Objects using Employee Details.

let Employee = {
    empName: "Rahul",
    empId: 501,
    department: {
        deptName: "IT",
        manager: "Mr.Kiran"
    }
};

console.log(Employee);

// Retrieving the data.
console.log("-----Retrieving Data-------");

console.log("Employee Name =", Employee["empName"]);
console.log("Employee ID =", Employee["empId"]);
console.log("Department =", Employee["department"]["deptName"]);
console.log("Manager Name =", Employee["department"]["manager"]);

// Updating
console.log("------Before Update----");
console.log("Department =", Employee["department"]["deptName"]);

console.log("----After Update--------");

Employee["empName"] = "Arjun";
Employee["department"]["deptName"] = "HR";
Employee["department"]["manager"] = "Mr.Ramesh";

console.log(Employee);

// Deleting
console.log("------Deleting---------");

delete Employee["department"]["manager"];

console.log(Employee);





// Nested Objects using Company Details.

let Company = {
    companyName: "Infosys",
    companyId: 1001,
    address: {
        city: "Hyderabad",
        country: "India"
    }
};

console.log(Company);

// Retrieving
console.log("----------Retrieving---------");

console.log("Company Name =", Company["companyName"]);
console.log("Company ID =", Company["companyId"]);
console.log("Company City =", Company["address"]["city"]);
console.log("Company Country =", Company["address"]["country"]);

// Updating
console.log("--------Before Update-----");

console.log("Company City =", Company["address"]["city"]);

console.log("------After Update-------");

Company["companyName"] = "TCS";
Company["address"]["city"] = "Bangalore";
Company["address"]["country"] = "India";

console.log(Company);

// Deleting
console.log("---Deleting-------");

delete Company["address"]["country"];

console.log(Company);