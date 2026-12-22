/* TASK 1: JavaScript Basics (15 Marks)
  Demonstrates: Syntax, console.log(), Single-line comments,
  Multi-line comments, Basic statements, HTML linking */

let btn = document.querySelector("button");
let h2 = document.querySelector("h2");

/*Multiline Comment*/

btn.addEventListener("click", function() {
  h2.textContent = "Open the browser Console (press F12 or Ctrl+Shift+I) to see the output.";
});

// Console statement 

console.log("Button Clicking")


/*TASK 2: Variables & Data Types (20 Marks)
  Demonstrates: let, const, declaration, assignment,
  String, Number, Boolean, undefined, null, typeof*/

console.log("--- SECTION 1: STUDENT PROFILE & DATA TYPES ---");

const studentId = "INST26WD099211";     // const String
const passingMarks = 40;                // const Number
let studentName;                        // Declaration
studentName = "Gayatri Arun Ghogare";   // Assignment (String)

let semester = 5;                       // Number
let isFeePaid = true;                   // Boolean
let scholarshipStatus;                  // undefined (not yet assigned)
let disciplinaryAction = null;          // null (intentional empty value)

console.log("Student ID:", studentId, "| Type:", typeof studentId);
console.log("Student Name:", studentName, "| Type:", typeof studentName);
console.log("Semester:", semester, "| Type:", typeof semester);
console.log("Fee Paid:", isFeePaid, "| Type:", typeof isFeePaid);
console.log("Scholarship Status:", scholarshipStatus, "| Type:", typeof scholarshipStatus);
console.log("Disciplinary Action:", disciplinaryAction, "| Type:", typeof disciplinaryAction);


/*TASK 3: Operators (20 Marks)
  Demonstrates: Arithmetic, Assignment, Comparison,
  Logical, Increment (++), and Decrement (--) operators*/

let htmlMarks = 88;
let cssMarks = 92;
let jsMarks = 85;

// Arithmetic & Assignment Operators
let totalMarks = 0;
totalMarks += htmlMarks;
totalMarks += cssMarks;
totalMarks += jsMarks;
let averageMarks = totalMarks / 3;
let remainder = totalMarks % 3;

console.log("Total Marks:", totalMarks, "/ 300");
console.log("Average Marks:", averageMarks.toFixed(2));
console.log("Remainder (total % 3):", remainder);

// Increment & Decrement Operators (Attendance & Late Penalty)
let attendancePoints = 8;
attendancePoints++; // Bonus point for perfect week
console.log("Attendance Points after bonus (++):", attendancePoints);

let lateSubmissions = 1;
lateSubmissions--; // Waived after review
console.log("Late Submissions after waiver (--):", lateSubmissions);

// Comparison & Logical Operators
let isAllPassed = (htmlMarks >= passingMarks) && (cssMarks >= passingMarks) && (jsMarks >= passingMarks);
let hasDistinction = (averageMarks >= 75) || (totalMarks === 300);
console.log("Passed all subjects (=== / >= / &&):", isAllPassed);
console.log("Eligible for Distinction (||):", hasDistinction);



/*TASK 4: Conditional Statements (25 Marks)
  Demonstrates: if, else if, else, nested if,
  Comparison, Logical AND (&&), Logical OR (||)*/

console.log("\n--- SECTION 3: RESULT & GRADE EVALUATION ---");

// 1. Check Positive/Negative/Zero & Even/Odd
if (totalMarks > 0) {
    console.log("Total score is valid (Positive).");
} else if (totalMarks < 0) {
    console.log("Invalid score (Negative).");
} else {
    console.log("Score is Zero.");
}

if (totalMarks % 2 === 0) {
    console.log("Total Marks (" + totalMarks + ") is an Even number.");
} else {
    console.log("Total Marks (" + totalMarks + ") is an Odd number.");
}

// 2. Highest subject score (Comparison & Logical AND)
if (htmlMarks >= cssMarks && htmlMarks >= jsMarks) {
    console.log("Highest Score is in HTML:", htmlMarks);
} else if (cssMarks >= htmlMarks && cssMarks >= jsMarks) {
    console.log("Highest Score is in CSS:", cssMarks);
} else {
    console.log("Highest Score is in JavaScript:", jsMarks);
}

// 3. Assign Grade using else if ladder
let grade;
if (averageMarks >= 90) {
    grade = "A+";
} else if (averageMarks >= 80) {
    grade = "A";
} else if (averageMarks >= 70) {
    grade = "B";
} else if (averageMarks >= 60) {
    grade = "C";
} else if (averageMarks >= 40) {
    grade = "D";
} else {
    grade = "F";
}
console.log("Final Grade:", grade);

// 4. Nested if for Certificate Eligibility
if (isAllPassed) {
    if (isFeePaid) {
        console.log("Status: Eligible for Internship Certificate.");
    } else {
        console.log("Status: Clear pending fees to unlock certificate.");
    }
} else {
    console.log("Status: Must pass all subjects first.");
}

/*TASK 5: Loops (20 Marks)
  Demonstrates: for, while, do-while loops,
  Iteration, Break, Continue statements*/
  console.log("\n--- SECTION 4: LOOPS & PROGRESS REPORTS ---");

// 1. for loop: Print Week 1 to 6 roadmap
console.log("Internship Weekly Progress:");
for (let week = 1; week <= 6; week++) {
    if (week % 2 === 0) {
        console.log("Week " + week + " (Even - Major Review)");
    } else {
        console.log("Week " + week + " (Odd - Core Fundamentals)");
    }
}

// 2. while loop: Calculate sum of marks from 1 to 10 quiz rounds
let round = 1;
let quizSum = 0;
while (round <= 10) {
    quizSum += round;
    round++;
}
console.log("Cumulative Quiz Score (1 to 10):", quizSum);

// 3. do...while loop: Reverse countdown for final submission
console.log("Submission Countdown:");
let daysLeft = 5;
do {
    console.log("Days left:", daysLeft);
    daysLeft--;
} while (daysLeft >= 1);

/*TASK 6: Integrated Practice Programs (5 Marks)
  Combines Variables, Data Types, Operators, Conditionals,
  and Loops inside the same project*/

  console.log("\n--- SECTION 5: INTEGRATED PRACTICE PROGRAMS ---");

// Program 1: Multiplication Table for Credit Hours (3)
console.log("1. Study Hours Table (3 hrs/day):");
for (let day = 1; day <= 5; day++) {
    console.log("Day " + day + ": " + (day * 3) + " total hours");
}

// Program 2: Factorial (Possible orderings for 4 tasks)
let n = 4;
let factorial = 1;
for (let i = 1; i <= n; i++) {
    factorial *= i;
}
console.log("2. Ways to arrange " + n + " assignments:", factorial);

// Program 3: Prime Number Check on total score (85)
let checkScore = 85;
let isPrime = true;
if (checkScore <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i < checkScore; i++) {
        if (checkScore % i === 0) {
            isPrime = false;
            break;
        }
    }
}
console.log("3. Is JS score (" + checkScore + ") a prime number?", isPrime);

// Program 4: Leap Year Check for Academic Year (2026)
let academicYear = 2026;
if ((academicYear % 4 === 0 && academicYear % 100 !== 0) || academicYear % 400 === 0) {
    console.log("4.", academicYear, "is a Leap Year.");
} else {
    console.log("4.", academicYear, "is NOT a Leap Year.");
}

// Program 5: Count Even and Odd Marks in a Practice Set (1 to 10)
let evenCount = 0;
let oddCount = 0;
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        evenCount++;
    } else {
        oddCount++;
    }
}
console.log("5. Practice Range (1-10) -> Even:", evenCount, "| Odd:", oddCount);