// Section 1- if/if else //

// No-1

let num =15;

if (num > 10) {
    console.log("Number is big");
}

// No-2

let age=20;

if (age>=18) {
    console.log("Eligible to vote");
} else{
    console.log("Not eligible to vote");
}

// No-3

let temperature = 35;

if (temperature > 30) {
    console.log("Hot");
} else {
    console.log("Cool");
}

// No-4

let number = -5;

if (number >= 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}

// No-5

let num1 = 8;

if (num1 % 2 === 0) {
    console.log("Even");
} else{
    console.log("Odd");
}

// Section 2- Else if //

// No-1

let marks = 85;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// No-2

let hour = 14;

if (hour < 12) {
    console.log("Morning");
} else if (hour < 17) {
    console.log("Afternoon");
} else if (hour < 21) {
    console.log("Evening");
} else {
    console.log("Night");
}

// No-3

let num2 = 0;

if (num2 > 0) {
    console.log("Positive");
} else if (num2 < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// No-4

let score = 80;

if (score >= 100) {
    console.log("Winner");
} else if (score >= 50) {
    console.log("Good");
} else {
    console.log("Try again")
}

// No-5

let a = 10, b = 20, c = 15;

if (a >= b && a >= c) {
    console.log("Largest:", a);
} else if (b >= a && b >= c) {
    console.log("Largest:", b);
} else {
    console.log("Largest:", c);
}

// Section 3- Switch Statement //

// No-1

let day = 1;

switch(day) {
    case 1:
        console.log("Monday");
        break;
        case 2:
            console.log("Tuesday");
            break;
            case 3:
                console.log("Wednesday");
                break;
                case 4:
                    console.log("Thursday");
                    break;
                    case 5:
                        console.log("Friday");
                        break;
                        case 6:
                            console.log("Saturday");
                            break;
                            case 7:
                                console.log("Sunday");
                                break;
                                default: console.log("Invalid day");
}


// No-2

let trafficLight = "Red";

switch(trafficLight) {
    case "Red":
        console.log("Stop");
        break;

        case "Yellow":
            console.log("Ready");
            break;

            case "Green":
                console.log("Go");
                break;

                default: console.log("Invalid signal");
}




// No-3

let month = 12;

switch(month) {
    case 12:
        case 1:
            case 2:
                console.log("Winter");
                break;

                case 3:
                    case 4:
                        case 5:
                            console.log("Summer");
                            break;

                            case 6:
                                case 7:
                                    case 8:
                                        console.log("Monsoon");
                                        break;
                                        case 9:
                                            case 10:
                                                case 11:
                                                    console.log("Autumn");
                                                    break;

                                        default:
                                            console.log("Invalid month");
                                        

}


// No-4

let role = "Admin";

switch (role) {
    case "Admin":
        console.log("Full Access");
        break;

        case "User":
            console.log("Limited Access");
            break;

            case "Guest":
                console.log("Guest Access");
                break;

                default: console.log("Unknown role");
}

// No-5

let grade = "A";

switch(grade) {
    case "A":
        console.log("Excellent");
        break;

        case "B":
            console.log("Good");
            break;

            case "C":
                console.log("Average");
                break;

                default:
                    console.log("Needs To Improvement");
}


// section 4- For loop //

// No-1

for (let i = 1; i <=10; i++) {
    console.log(i);
}

// No-2

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// No-3

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
// no-4

for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

// No-5

for (let i = 1; i <= 10; i++) {
    console.log("5 x", i, "=", (5 * i));
}

// Section 5 - While loop //

// No-1

let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}

// No-2

let i1 = 5;

while (i1 >= 1) {
    console.log(i1);
    i1--;
}

// No-3

let i2 = 1;

while (i2 <= 10) {
    if (i2 % 2 === 0) {
        console.log(i2);
    }
    i2++;
}

// No-4

let i3 = 1;
let sum = 0;

while (i3 <= 10) {
    sum += i3;
    i3++;
}
console.log("Sum:", sum);

// No-5

let i4 = 1;

while (i4 <= 5) {
    console.log(i4 * i4);
    i4++;
}

// Section 6- Do While //

// No-1

let j = 1;

do{
    console.log(j);
    j++;
}
while(j <= 5);


// No-2

let j1 = 5;

do {
    console.log(j1);
    j1 --;
} while (j1 >= 1);

// No-3

let j2 = 3;

do {
    console.log(j2);
    j2 += 3;
} while (j2 <= 30);

// No-4

let j3 = 1;

do {
    if (j3 % 4 === 0) {
        console.log(j3);
    }
j3++;
} while (j3 <= 20);

// No-5

let value =1;

do {
    console.log(value);
    value++;
} while (value <=10);


// Section 7- For Of //

// No-1

let str = "Javascript";

for (let char of str) {
    console.log(char);
}

// No-2

let fruits = ["apple", "banana", "orange"];

for (let fruit of fruits) {
    console.log(fruit);
}

// No-3

let strng = "hello";
let count = 0;

for (let char of strng) {
    count++;
}

console.log("Characters:", count);

// No-4

let text = "javascript";

for (let char of text) {
    if ("aeiou" .includes(char)) {
        console.log(char);
    }
}

// No-5

let nums = [10, 20, 30];
let sum1 = 0;

for (let num of nums) {
    sum1 += num;
}
console.log("Sum:", sum1);


// Section 8- For In (object) //

// No-1

let student = {
    name: "Rakesh",
    age:23,
    department: "Electrical Engineering"
};

for (let key in student) {
    console.log(student[key]);
}


// No-2

for (let key in student) {
    console.log(key);
}


// No-3

for (let key in student) {
    console.log(key + ": " + student[key]);
}


// Section 9- Functions //

// No-1

function add(a, b) {
    return a + b;
}

console.log(add(5, 3));

// No-2

function square(num) {
    return num * num;
}

console.log(square(4));


