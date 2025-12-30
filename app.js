// // Chapter # 01 (Alert!) Start.
// alert("Error! Please Enter a valid Password.");

// alert("Welcome To Js Land...\nHappy Coding.");
// //Chapter # 01 End!

// //Chapter # 02 (variable for string) Start.
// var username;
// var myName="Syed Muhammad Ali."
// console.log(myName);
// var my_message="Hello World!";
// alert(my_message);
// var student_name="Syed Muhammad Ali."
// var student_age=18;
// var student_course="Modern Web & Application Development."
// alert(student_name);
// alert(student_age);
// alert(student_course);
// var fast_food="Burger";
// var fd=fast_food.slice(0,5);
// var fg=fast_food.slice(0,4)
// var fr=fast_food.slice(0,3)
// var fu=fast_food.slice(0,2)
// var fb=fast_food.slice(0,1);
// var f=fast_food.slice(0,0)
// alert(${fast_food}\n${fd}\n${fg}\n${fr}\n${fu}\n${fb}\n${f})
// var email="syedali75899@gmail.com";
// alert("My Email Address is "+email);
// var book;
// book="A Smarter Way To Learn Javascript";
// alert(book);
// document.write(<h1>Yah I Can write HTML Content Through JavaScript</h1>)
// // Chapter # 02 End!
// // Chapter # 03 (VARIABLES FOR NUMBERS) Start.
// var visit=100;
// alert(You have Visited this site ${visit} times);
// var visitor_name="Ali";
// var Product_title="Polo Shirt"
// var quantity= 1;
// document.writeln(<h2>${visitor_name} Ordered ${quantity} ${Product_title} on online store</h2>);
// // Chapter # 03 End!

// // Chapter # 04 (LEGAL & ILLEGAL variables) Start.
// var first_name, last_name, father_name;
// var fruit_1,fruit_2,fruit_3,fruit_4,fruit_5;

//  Chapter # 05(MATH EXPRESSIONS) Started.
// 1. Addition of two numbers 
var num1 = 10;
var num2 = 5;
var sum = num1 + num2;
document.write("<h1>  Sum of " + num1 + " and " +
    num2 + " is :" + sum + "<br><br></h1>")
// 2. Subtraction, Multiplication,Division,Modulus
document.write(" <h2> Subtraction:" + (num1 - num2) + "<br></br></h2>")
document.write(" <h2> Multiplication :" + (num1 * num2) + "<br></br></h2>")
document.write(" <h2> Division :" + (num1 / num2) + "<br></br></h2>")
document.write(" <h2> Modulus :" + (num1 % num2) + "<br></br></h2>")
// 3. Variable operations
var a;
document.write(" <h2> 3 Value after variable declaration is : " + a + "<br></h2>")
a = 5; 
document.write(" <h2> Initial value: " + a + "<br></h2>") 
a++;
document.write("<h2> Value after increment is : "
    + a + "<br></h2>")
a = a + 7 ;
document.write(" <h2> Value after addition is :" + a + "<br></h2>")
a--;
document.write(" <h2> Value after decrement is :"
    + a + "<br></h2>")
var remainder = a % 3;
document.write("<h2> The remainder is :"
    + remainder + "<br><br><h2>")

/* 4. Movie tickets */
var ticketPrice = 600;
var tickets = 5;
var cost = ticketPrice * tickets;
document.write("4) Total cost to buy 5 tickets is: " + cost + " PKR<br><br>");

/* 5. Multiplication table */
var table = 4;
document.write("5) Multiplication Table of " + table + "<br>");
for (var i = 1; i <= 10; i++) {
    document.write(table + " x " + i + " = " + (table * i) + "<br>");
}
document.write("<br>");

/* 6. Temperature Converter (FIXED) */
var celsius = 25;
var fahrenheit = (celsius * 9 / 5) + 32;
document.write("6) " + celsius + " C is " + fahrenheit + " F<br>");

var fahrenheit2 = 77;
var celsius2 = (fahrenheit2 - 32) * 5 / 9;
document.write(fahrenheit2 + " F is " + celsius2 + " C<br><br>");

/* 7. Shopping Cart */
var price1 = 500;
var price2 = 300;
var qty1 = 2;
var qty2 = 3;
var shipping = 200;

var totalCost = (price1 * qty1) + (price2 * qty2) + shipping;

document.write("7) Shopping Cart Total<br>");
document.write("Total cost of your order is: " + totalCost + " PKR<br><br>");

/* 8. Percentage */
var totalMarks = 500;
var obtainedMarks = 420;
var percent = (obtainedMarks / totalMarks) * 100;
document.write("8) Percentage: " + percent + "%<br><br>");

/* 9. Currency Converter */
var totalPKR = (10 * 104.80) + (25 * 28);
document.write("9) Total Currency in PKR: " + totalPKR + "<br><br>");

/* 10. Single expression */
var result = ((10 + 5) * 10) / 2;
document.write("10) Result after calculations: " + result + "<br><br>");

/* 11. Age Calculator */
var currentYear = 2025;
var birthYear = 2005;
document.write(
  "11) They are either " + (currentYear - birthYear - 1) +
  " or " + (currentYear - birthYear) + " years old<br><br>"
);

/* 12. Geometrizer */
var radius = 10;
var pi = 3.142;
document.write("12) The circumference is: " + (2 * pi * radius) + "<br>");
document.write("The area is: " + (pi * radius * radius) + "<br><br>");

/* 13. Lifetime Supply Calculator */
var snack = "Chocolate";
var currentAge = 17;
var maxAge = 65;
var perDay = 2;

var totalSnacks = (maxAge - currentAge) * 365 * perDay;
document.write(
  "13) You will need " + totalSnacks + " " + snack +
  " to last you until the ripe old age of " + maxAge
);

