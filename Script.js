// easy level
// print all numbers from 50 to 1
// for(let i=50; i>=1; i--){
//     console.log(i);
// }

// print the sum of all even numbers from 1 to 100
// let sum = 0;
// for(let i=1;i<=100;i++){
//     if(i%2 === 0){
//         sum += i;
//     }
// }
// console.log(sum);

// print the first 10 multiples of 10
// let n = 7;
// for(let i=1;i<=10;i++){
//     console.log(`7*${i}=${7*i}`);
// }

// count how many numbers between 1 and 100 are divisible by 9
// let count = 0;
// for(let i=1;i<=100;i++){
//     if(i%9 === 0){
//         count++;
//     }
// }
// console.log(count);

// print characyters from A to Z
// for(let i=65;i<=90;i++){
//     console.log(String.fromCharCode(i));
// }

// ask the user for a number and print whether its divisible by 5 or not
// let num = +prompt("enter a number");
// if(num%5 === 0) console.log("multiple of 5");
// else console.log("not a multiple");


// print the square of numbers from 1 to 10
// for(let i=1;i<=10;i++){
//     console.log(i**2);
// }

// print the cube of each number using while
// let i=1;
// while(i<=10){
//     console.log(i**3);
//     i++;
// }
// 
// let n = +prompt("enter a number");
// let i=1;
// do{
//     console.log(`${n}*${i}=${n*i}`);
//     i++;
// } while(i<=10);

// create a table of fruits and print them using for of
// let arr = ["banana", "apple", "mango","pear"];
// for(let variable of arr){
//     console.log(variable);
// }

// level b medium
// count how many vowels are there in a string
// let str = "nandini is a very good girl";
// let vowels = 0, consonants = 0;
// for(let ch of str.toLowerCase()){
// if("aeoiu".includes(ch)) vowels++;
// else if(ch>='a' && ch<='z');
// consonants++;
// }
// console.log(vowels , consonants);


// reverse a srting using loop
// let str = "nandini";
// let rev = "";
// for(let i=str.length-1;i>=0;i--){
//     rev +=str[i];
// }
// console.log(rev);

// check if a number is armstrong number
// let num = 153;
// let copy = num;
// let cube = 0;
// while(num > 0){
//     let digit = num%10;
//     cube += (digit**3);
//     num = Math.floor(num/10);
// }
// if(copy === cube) console.log("armstrong number");
// else console.log("not a armstrong");

// find the largest digit in a number
// let num = 987632151234;
// let largest = 0;
// while(num > 0){
//     let digit = num%10;
//     num = Math.floor(num/10);
//     if(digit >= largest){
//         largest = digit;
//     }
// }
// console.log(largest);

// sum of digits until the numbers become single

// let num = 9875;
// while(num > 9){
//     let sum = 0;
//     while(num > 0){
//         sum += num%10;
//         num = Math.floor(num/10);
//     }
//     num = sum;
// }
// console.log(num);

// print the pattern
// for(let i=1;i<=5;i++){
// let line = "";
//     for(let j =1;j<=i;j++){
//         line += j;
//     }
//     console.log(line);
// }

// print the pattern
// for(let i=5;i>=1;i--){
//     console.log("*".repeat(i));
// }

// print all odd numbers between 1 to 100 but skip multiple of 7
// for(let i=1;i<=100;i++){
//     if(i%2 !== 0) {
//         if(i%7 === 0)
//             continue;
//         console.log(i);
//     }
// }


// print factorial of a number
// let num = +prompt("enter a number");
// let fact = 1;
// for(let i=1;i<=num;i++){
//     fact *= i;
// }
// console.log(fact);

// print numbers from 1 to 50 but stop when the number is divisible by 11
// for(let i=1;i<=50;i++){
//     if(i%11 === 0) break;
//     console.log(i);
// }