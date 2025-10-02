// Q1)
// var num=Number(window.prompt("Enter a number"));
// console.log(num);

// Q2)
// var num=Number(window.prompt("Enter a number"));
// if(num % 3 == 0 && num % 4 == 0){
//     console.log("Yes");
//  } else{
//       console.log("No");}

    
// Q3) 
// var num1=Number(window.prompt("Enter a number"));
// var num2=Number(window.prompt("Enter a number"));
// if(num1>num2){
//     console.log(num1);}
//     else{
//        console.log(num2);
//     }
    
// Q4) 
// var num=Number(window.prompt("Enter a number"));
// if(num<0){
//     console.log("negative");
    
// }else{
//         console.log("positive");
// }

// Q5)
// var num1 = Number(window.prompt("Enter a number"));
// var num2 = Number(window.prompt("Enter a number"));
// var num3 = Number(window.prompt("Enter a number"));

// if (num1 > num2 && num1 >num3) {
//     console.log("max element = " + num1);
// } else if (num2 > num1 && num2 > num3) {
//     console.log("max element = " + num2);
// } else {
//     console.log("max element = " + num3);
// }
// if (num1 <num2 && num1 < num3) {
//     console.log("min element = " + num1);
// } else if (num2 < num1 && num2 < num3) {
//     console.log("min element = " + num2);
// } else {
//     console.log("min element = " + num3);
// }



// Q6)
// var num=window.prompt("Enter a number");
// if(num %2 ==0){
//     console.log("even");}
//     else{
//        console.log("odd");
//     }

// Q8)
// var character =window.prompt("Enter a character");
// if(character =='a'||character =='e'|| character=='o'||character=='i' || character=='u'){
//     console.log("vowel");
    
// }else{
//      console.log("Consonant");
// }


// Q9)
// var num = Number(window.prompt("Enter a number"));

// for (var i = 1; i <= num; i++) {
//     console.log(i);
// }


// Q10)
// var num = Number(window.prompt("Enter a number"));
//    for (var i = 0; i <= 12; i++) {
//        console.log(num + (num * i));
    
// }
// Q11)
// var num = Number(window.prompt("Enter a number"));

// for (var i = 2; i <= num; i += 2) {
//     console.log(i);
// }

// Q12)
// var num1 = Number(window.prompt("Enter the  number:"));
// var num2 = Number(window.prompt("Enter the exponent:"));
// var result = 1;
// var steps = "";

// for (var i = 1; i <= num2; i++) {
//     result *= num1; 
//     steps += num1; 

//     if (i < num2) {
//         steps += " * "; 
//     }
// }
// steps += " = " + result; 
// console.log(steps);

// Q12-2)

// var total = 0; 
//  for (var i = 1; i <= 5; i++) {
//     var mark = Number(window.prompt("Enter marks of subject " + i + ":"));
//     total += mark; 
// }
// var average = total / 5;
// var percentage = (total / 500) * 100;
// console.log("Total marks = " + total);
// console.log("Average marks = " + average);
// console.log("Percentage = " + percentage + "%");




// Q13)
// var num = Number(window.prompt("Enter a Month Number"));
// if (num < 1 || num > 12) {
//     console.log("Invalid month number");
// } else if (num === 2) {
//     console.log("28 or 29 days"); 
// } else if (
//     num === 4 || num === 6 || num === 9 || num === 11
// ) {
//     console.log("30 days");
// } else {
//     console.log("31 days");
// }


// Q14)

// var num = Number(window.prompt("Enter marks of five subjects"));
// if (num <= 100 && num > 90) {
//     console.log("Grade A");
// } else if (num <= 90 && num > 80) {
//     console.log("Grade B"); 
// } else if (num <= 80 && num > 70) {
//     console.log("Grade C");
// } else if (num <= 70 && num > 60) {
//     console.log("Grade D");
// } else if (num <= 60 && num > 50) {
//     console.log("Grade E");
// } else {
//     console.log("Grade F");
// }

// Q15)
// var num = Number(window.prompt("Enter a Month Number (1-12):"));
// switch (num) {
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//         console.log("31 days");
//         break;
//     case 4:
//     case 6:
//     case 9:
//     case 11:
//         console.log("30 days");
//         break;

//     case 2:
//         console.log("28 days or 29 day");
//         break;

//     default:
//         console.log("error");
// }




// Q16)
// var char = window.prompt("Enter a character");
// switch (char) {
//     case "a":
//     case "e":
//     case "i":
//     case "o":
//     case "u":
//         console.log("vowel");
//         break;

//     default:
//         console.log("consonant");
// }




// Q17)

// var num1 = Number(window.prompt("Enter a number"));
// var num2 = Number(window.prompt("Enter a number"));
// switch (true) {
//     case (num1 > num2):
//         console.log("Max number: " + num1);
//         break;

//     case (num2 > num1):
//         console.log("Max number: " + num2);
//         break;

//     default:
//         console.log("equal");
// }


// Q18)

// var num = Number(window.prompt("Enter a number"));
// if (Number.isNaN(num)) {
//     console.log("Invalid input! Please enter a number.");
// } else {
//     switch (true) {
//         case (num % 2 === 0):
//             console.log("even");
//             break;

//         case (num % 2 !== 0):
//             console.log("odd");
//             break;
//     }
// }

// Q19)
// var num = Number(window.prompt("Enter a number"));

// if (Number.isNaN(num)) {
//     console.log("Invalid input! Please enter a number.");
// } else {
//     switch (true) {
//         case (num > 0):
//             console.log("positive");
//             break;

//         case (num < 0):
//             console.log("negative");
//             break;

//         default:
//             console.log("zero");
//     }
// }






// Q20)
// var num1 = Number(window.prompt("Enter number1:"));
// var operator = window.prompt("Enter operator (+, -, *, /, %):");
// var num2 = Number(window.prompt("Enternumber2:"));

// if (Number.isNaN(num1) || Number.isNaN(num2)) {
//     console.log("Invalid number input!");
// } else {
//     switch (operator) {
//         case "+":
//             console.log("Result: " + (num1 + num2));
//             break;

//         case "-":
//             console.log("Result: " + (num1 - num2));
//             break;

//         case "*":
//             console.log("Result: " + (num1 * num2));
//             break;

//         case "/":
//             if (num2 == 0) {
//                 console.log("Error");
//             } else {
//                 console.log("Result: " + (num1 / num2));
//             }
//             break;

//         case "%":
//             if (num2 == 0) {
//                 console.log("Error");
//             } else {
//                 console.log("Result: " + (num1 % num2));
//             }
//             break;

//         default:
//             console.log("erorr");
//     }
// }