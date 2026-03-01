// easy level
// print all numbers from 50 to 1
// for(let i=50;i>=1;i--){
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
// for(let i=1;i<=10;i++){
//     console.log(`10*${i}=${10*i}`);
// }


// count how many numbers between 1 and 100 are divisible by 9
// let count = 0;
// for(let i=1;i<=100;i++){
//     if(i%9 === 0){
//         count++;
//     }
// }
// console.log(count);


// print characters from A to Z
// for(let i=65;i<=90;i++){
//     console.log(String.fromCharCode(i));
// }


// ask the user for a number and print whether its divisible by 5 or not
// let num = +prompt("enter a number")
// if(num%5 === 0) console.log("divisible by 5");
// else console.log("not divisible by 5")


// print the square of numbers from 1 to 10
// for(let i=1;i<=10;i++){
//     console.log(i**2);
// }


// print the cube of each number using while
// for(let i=1;i<=10;i++){
//     console.log(i**3);
// }


// print table using do while
// let i=1;
// let n=5;
// do{
//     console.log(`5*${i}=${5*i}`);
//     i++;
// }while(i<=10);



// create a table of fruits and print them using for of
// let arr = ["apple","mango","banana","grapes","pear","orange",]
// arr.forEach(function(elem){
//     console.log(elem);
// })



// level2
// count how many vowels are there in a given string
// let str = "sweety saini nandini saini ranu saini vansh saini"
// let vowels = 0;
// let consonants = 0;
// for(let ch of str){
//     if("aeoiu".includes(ch)){
//         vowels++;
//     }
//     else if(ch >= 'a' && ch <= 'z'){
//         consonants++;
//     }
    
// }
// console.log(vowels,consonants)



// reverse a string using a loop
// let str = "sweety saini nandini saini ranu saini vansh saini"
// let rev = ""
// for(let i= str.length-1;i>=0;i--){
//     rev += str[i];
// }
// console.log(rev)


// check if a number is armstrong number
// let num = 153;
// let sum = 0;
// let copy = num;
// while(num > 0){
//     let digit = num%10;
//     sum += digit**3;
//     num = Math.floor(num/10);
// }
// if(copy === sum) console.log("armstrong");
// else console.log("not a armstrong")



// find the largest digit in a number
// let num = 3456279543;
// let largest = 0;
// while(num > 0){
//     let digit = num%10;
//     if(digit > largest){
//         largest = digit;
//     }
//     num = Math.floor(num/10)
// }
// console.log(largest);


// sum of digits until it becomes single
// let num = 123456789;
// while(num > 9){
//     let sum = 0;
//     while(num > 0){
//         let digit = num%10;
//         sum += digit;
//         num = Math.floor(num/10);
//     }
//     num = sum;
// }
// console.log(num);

// print numbers from 1 to 100 and skip multiple of 7
// for(let i=1;i<=100;i++){
//     if(i%7 === 0){
//         continue;
//     }
//     console.log(i);
// }


// factorial
// let num = 10;
// let fact = 1;
// for(let i=1;i<=num;i++){
//     fact *= i;
// }
// console.log(fact);


//ap
// for(let i=2;i<=100;i+=2){
//     console.log(i,)
// }


// gp
// let a = 3;
// let r = 2;
// for(let i=0;i<10;i++){
//     console.log(a*(r**i));
// }


//print 1 to 50 stop at 11
// for(let i=1;i<=50;i++){
//     if(i%11 === 0){
//         break;
//     }
//     console.log(i);
// }


// print pattern
// for(let i=5;i>=1;i--){
//     console.log("*".repeat(i));
// }

// count uppercase
// let str = "NANJHJHKNKJIHKNJ   KJNjkhklkl"
// let count = 0;
// for(let ch of str){
//     if(ch >= 'A' && ch <= 'Z'){
//         count++;
//     }
// }
// console.log(count)


//print keys and values of an object using for in
// let obj = {
//     name : "nandini",
//     age : 20,
//     email : "nandinisaini17",
//     height : 5
// }
// for(let key in obj){
//     console.log(key , obj[key]);
// }


// level 3 hard
// check if a number is prime or not
// let n = 7;
// let prime = true;
// for(let i=2;i<n;i++){
//     if(n%i === 0){
//     prime = false;
//     break;
// }
// }
// console.log(prime)



// all prime numbers from 1 to 200
// for(let i=2;i<=200;i++){
//     let prime = true;
//     for(let j=2;j<=Math.sqrt(i);j++){
//         if(i%j === 0){
//             prime = false;
//             break;
//         }
//     }
//     if(prime) console.log(`${i} is prime`);
// }


// count how many palindrome numbers exist between 1 and 500
// let count = 0;
// for(let i=1;i<=500;i++){
// let rev = 0;
// let copy = i;
// while(copy>0){
//     let digit = copy%10;
//     rev = rev*10 + digit;
//     copy = Math.floor(copy/10);
// }
// if(i === rev) count++;
// }
// console.log(count);


// first 15 fabonacci series
// let first = 0;
// let second = 1;
// for(let i=2;i<=16;i++){
//     let next = first + second;
//     console.log(next);
//     first = second;
//     second = next;
// }


// reverse an integer without converting it to string
// let num = 123456789;
// let rev = 0;
// while(num > 0){
//     let digit = num%10;
//     rev = rev*10+digit;
//     num = Math.floor(num/10)
// }
// console.log(rev);


// 

