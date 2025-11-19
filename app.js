// Cahpter#31-34



// Question#1






let newDate = new Date();
document.writeln("<h1>Answer#1</h1>Current Date and Time: " + newDate);






// Question#2







let months = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

let nowDate = new Date();
let currentMonth = months[nowDate.getMonth()];

alert("Current Month: " + currentMonth);






// Question#3






let allDays = ["Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"];

let todayDate = new Date();
let dayName = allDays[todayDate.getDay()];
let shortDay = dayName.slice(0, 3);

alert("Today is : " + shortDay);





// Question#4







let todayNewDate = new Date();
let todayDay = todayNewDate.getDay();
if (todayDay === 0 || todayDay === 6) {
    alert("It’s Fun day");
} else {
    alert("Aj Koi Special Day Nhi Ha😢");
}







// Question#5








let today = new Date();
let date = today.getDate();

if (date < 16) {
    alert("First fifteen days of the month");
} else {
    alert("Last days of the month");
}






// Question#6









let nowDateToday = new Date();
let minutes = Math.floor(nowDateToday.getTime() / (1000 * 60));

alert(" since Jan 1, 1970 : " + minutes);






// Question#7







let lastDate = new Date();
let nowHours = lastDate.getHours();

if (nowHours < 12) {
    alert("It's AM");
} else {
    alert("It's PM");
}











// Question#8








let laterDate = new Date("December 31, 2020");
console.log(laterDate);









// Question#9












let ramadanStart = new Date("June 18, 2015");
let newDateToday = new Date();

let diff = newDateToday.getTime() - ramadanStart.getTime();
let daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));

alert(" passed since 1st Ramadan: " + daysPassed);







// Question#10








let startDate = new Date();
let start2015 = new Date("January 1, 2015");

let diffMs = startDate.getTime() - start2015.getTime();
let seconds = Math.floor(diffMs / 1000);

document.writeln("<br> <h2>Answer#10 </h2>  since start of 2015: " + seconds);










// Question#11










let currentDate = new Date();           
let currentHours = currentDate.getHours(); 

currentDate.setHours(currentHours + 1); 
document.writeln("<br> <h1>Answer#11</h1> 1 Hour Ahead Time: " + currentDate);










// Question#12






let todayCurrentDate = new Date();
todayCurrentDate.setFullYear(todayCurrentDate.getFullYear() - 100);

alert("Date 100 years back: " + todayCurrentDate);









// Question#13





let age = prompt("Enter your age:");
let rightDate = new Date();

let birthYear = rightDate.getFullYear() - age;

document.writeln(" <br><h1>Answer#13</h1><h3>Your birth year is: " + birthYear);
