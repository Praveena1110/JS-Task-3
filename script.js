// Task 1 - Employee Login Eligibility
let age = Number(prompt("Enter employee age:"));
let empID = confirm("Do you have employee Id?");
let attendance = Number(prompt("Enter attendance percentage:"));
if(age >= 18 && empID && attendance >= 75){
    console.log("Access Granted");
} else {
    console.log("Access Denied");
}


// Task 2 - Student Grade System
let marks = Number(prompt("Enter marks:"));
if(marks >= 90 && marks <=100){
    console.log("Grade A+");
}
else if(marks >= 80){
    console.log("Grade A");
}
else if(marks >= 70){
    console.log("Grade B");
}
else if(marks >= 60){
    console.log("Grade C");
}
else{
    console.log("Fail");
}


// Task 3 - ATM Withdrawal
let balance = 500000;
let withdraw = 30000;
if(withdraw <= balance && withdraw % 100 === 0){
    balance = balance - withdraw;
    console.log("Transaction Successful");
    console.log("Remaining balance:", balance);
}
else{
    console.log("Transaction Failed");
}


// Task 4 - Food Ordering App
let choice = Number(prompt("Enter menu choice (1-5):"));
switch (choice) {
  case 1:
    console.log("You Ordered Pizza");
    break;

  case 2:
    console.log("You Ordered Burger");
    break;

  case 3:
    console.log("You Ordered Shawarma");
    break;

  case 4:
    console.log("You Ordered Biryani");
    break;

  case 5:
    console.log("You Ordered Juice");
    break;

  default:
    console.log("Invalid choice");
}


// Task 5 - E-Commerce Discount
let purchase = Number(prompt("Enter purchase amount:"));
let premium = confirm("Are you a premium user?");
let discount = 0;
if(purchase > 5000 && premium){
    discount = purchase*0.20;
}
else{
    discount = purchase*0.10;
}
console.log("Original price:", purchase);
console.log("Discount:", discount);
console.log("Final price:", purchase-discount);


// Task 6 - Attendance Report
for (let i = 1; i <= 30; i++) {
    console.log("Day " + i + " Present");
}


// Task 7 - Even Number Generator
for (let i=2; i<=100; i+=2){
    console.log(i);
}


// Task 8 - Mobile Number Validation
let mobile = prompt(" enter mobile number:");
if (
  mobile.length === 10 &&
  (mobile.startsWith("6") ||
    mobile.startsWith("7") ||
    mobile.startsWith("8") ||
    mobile.startsWith("9"))
) {
    console.log("Valid Mobile Number");   
}
else{
    console.log("Invalid Mobile Number");   
}


// Task 9 - Shopping Cart 
let cart = ["Milk", "Bread", "Rice", "Egg", "Curd", "Gee"];
console.log("First item:", cart[0]);
console.log("Last item:", cart[cart.length - 1]);
console.log("Total items:", cart.length);


// Task 10 - Employee Database
let employee = {
    name: "Praveena",
    salary: 37000,
    department: "Full Stack",
    experience: "1 year"
};
console.log("Employee name:", employee.name);
console.log("Department:", employee.department);
console.log("Experience:", employee.experience);


// Task 11 - Company ID Generator
let name = "Praveena";
let id = 3589;
let department = "Full Stack";
console.log(`Welcome ${name}`);
console.log(`Your Employee ID is EMP${id}`);
console.log(`Department : ${department}`);


// Task 12 - User Registration
let username = prompt("Enter your name:");
let userage = prompt("Esdfghjnter your age:");
let accept = prompt("Do you accept terms?");
if (accept){
    alert("Registered Successfully");
}
else{
    alert("Registered Cancelled")
}


// Task 13 - Salary Increment Calculator
let salary = 35000;
let increment = 15;
let incrementAmount = salary * increment / 100;
let newSalary = salary + incrementAmount;
console.log("Old Salary :", salary);
console.log("Increment Amount :", incrementAmount);
console.log("New Salary :", newSalary);


// Task 14 - Restaurant Bill Generator
let burger = 150;
let pizza = 300;
let juice = 80;
let subtotal = burger + pizza + juice;
let gst = subtotal * 0.18;
let grandtotal = subtotal +gst;
console.log("Subtotal:",subtotal);
console.log("GST:",gst);
console.log("Grand Total:",grandtotal);


// Task 15 - Company Attendance
let employees = [
    {name:"Rahul", status:"Present"},
    {name:"Arun", status:"Absent"},
    {name:"Kamal", status:"Present"},
    {name:"Priya", status:"Present"},
    {name:"Divya", status:"Absent"},
];
let present = 0;
let absent = 0;
console.log("Present Employees:");
for (let emp of employees){
    if (emp.status ==="Present"){
        console.log(emp.name);
        present++;
    }
}
console.log("Absent Employees:");
for (let emp of employees){
    if (emp.status ==="Absent"){
        console.log(emp.name);
        absent++;
    }
}
console.log("Total Present:", present);
console.log("Total Absent:", absent);


//Mini Project - Employee Management System
let employees = [
    {
        id: 101,
        name: "Praveena",
        department: "Development",
        salary: 30000,
        experience: 2
    },
    {
        id: 102,
        name: "Ravi",
        department: "Testing",
        salary: 33000,
        experience: 3
    }
];
let choice;
do {
    choice = Number(prompt(
        "==== Employee Management System ====\n" +
        "1. Add Employee\n" +
        "2. View All Employees\n" +
        "3. Search Employee by ID\n" +
        "4. Calculate Salary with Bonus\n" +
        "5. Check Experience Level\n" +
        "6. Delete Employee\n" +
        "7. Exit\n\n" +
        "Enter your choice"
    ));
    switch (choice) {
        case 1:
            let id = Number(prompt("Enter Employee ID:"));
            let name = prompt("Enter Employee Name:");
            let department = prompt("Enter Department:");
            let salary = Number(prompt("Enter Salary:"));
            let experience = Number(prompt("Enter Experience (Years):"));
            employees.push({
                id: id,
                name: name,
                department: department,
                salary: salary,
                experience: experience
            });
            console.log("Employee Added Successfully!");
            break;
        case 2:
            console.log("====Employee List====");
            for (let emp of employees) {
                console.log(
                    `ID : ${emp.id}
                    Name : ${emp.name}
                    Department : ${emp.department}
                    Experience : ${emp.experience} Years`
                );
                console.log("-------------------------------");
            }
            break;
        case 3:
            let searchID = Number(prompt("Enter Employee ID:"));
            let found = false;
            for (let emp of employees) {
                if (emp.id === searchID) {
                    console.log("Employee Found");
                    console.log("emp");
                    found = true;
                    break;
                    
                }
            }
            if (!found) {
                console.log("Employee Not Found");
            }
            break;
        case 4:
            let bonusID = Number(prompt("Enter Employee ID:"));
            for(let emp of employees) {
                if (emp.id === bonusID) {
                    let bonus = emp.salary * 0.10;
                    let totalSalary = emp.salary + bonus;

                    console.log(`Employee : ${emp.name}`);
                    console.log(`Salary : ${emp.salary}`);
                    console.log(`Bonus : ${bonus}`);
                    console.log(`Total Salary : ${totalSalary}`);  
                }
            }
            break;
        case 5:
            let expID = Number(prompt("Enter Employee ID:"));
            for (let emp of employees) {
                if(emp.id === expID) {
                    console.log(`Employee : ${emp.name}`);
                    if (emp.experience >= 5) {
                        console.log("Senior Employee");
                    }
                    else {
                        console.log("Junior Employee");    
                    }
                }
            }
            break;
        case 6:
            let deletedID = Number(prompt("Enter Employee ID to Delete:"));
            let deleted = false;
            for (let i=0; i < employees.length; i++ ) {
                if (employees[i].id === deletedID) {
                    employees.splice(i, 1);
                    console.log("Employee Deleted Successfully");
                    deleted = true;
                    break;
                }
            }
            if (!deleted) {
                console.log("Employee Not Found");
            }
            break;
        case 7:
            console.log("Thank You for Using Employee Management System");
            break;
        default:
            console.log("Invalid Choice");
    }
} while (choice !==7);













