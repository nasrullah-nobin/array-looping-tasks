// const colors = ['red', 'blue', 'green', 'yellow', 'orange'];
// // way 1 for of loop
// let reverse = [];
// for(const rev of colors){
//     reverse.unshift(rev);
// }
// console.log(reverse);

// way 2 for loop
// const colors = ["red", "blue", "green", "yellow", "orange"];
// let reverse = [];
// for (let i = 0; i < colors.length; i++) {
//   const riv = colors[i];
//   reverse.unshift(riv);
// }
// console.log(reverse);

// loop another version
// const colors = ["red", "blue", "green", "yellow", "orange"];
// let reverse = [];
// //  ekhane length er por -1 because array er opadan 5 ta hole o index 4 projonto
// for (let i = colors.length -1; i >= 0; i--) {
//   const riv = colors[i];
//   reverse.push(riv);
// }
// console.log(reverse);

// same work in while loop
// const colors = ["red", "blue", "green", "yellow", "orange"];
// let reverse = [];
// let i = 0;
// while (i < colors.length) {
//   const riv = colors[i];
//   reverse.unshift(riv);
//   i++
// }
// console.log(reverse);

// const colors = ["red", "blue", "green", "yellow", "orange"];
// let reverse = [];
// let i = colors.length -1;
// while (i >= 0) {
//   const riv = colors[i];
//   reverse.push(riv);
//   i--
// }
// console.log(reverse);

// task 02
// const numbers = [12, 98, 5, 41, 23, 78, 46];
// let count = [];
// for (const num of numbers) {
//   if (num % 2 === 0) {
//     count.push(num);
//   }
// }
// console.log(count);

// const numbers = [12, 98, 5, 41, 23, 78, 46];
// let count = [];
// for(let i = 0; i < numbers.length; i++){
//     if(numbers[i] % 2 === 0){
//         count.push(numbers[i]);
//     }
// }
// console.log(count);

// task 03

// var numbers = ["Tom", "Tim", "Tin", "Tik"];
// let result = "";
// for (const num of numbers) {
//   result +=  num;
// }
// console.log(`'${result}'`);

// task 03 er easy solution

// var numbers = ["Tom", "Tim", "Tin", "Tik"];
// console.log(`'${numbers.join('')} '`);

// task 04
// const statement = 'I am a hard working person';
// const reverse = statement.split(' ').reverse().join(' ')
// console.log(`'${reverse}'`);

// Task 5
// const numbers = [1, 2, 3];
// let copy = [];

// for (let i = 0; i < numbers.length; i++) {
//   copy.push(numbers[i]);
// }
// copy[0] = 99;
// console.log("Original:", numbers, "Copy:", copy);

// const numbers = [1, 2, 3];
// let copy = [...numbers];
// copy[0] = 99;
// console.log(copy);

// const numbers =[1, 2, 3];
// let copy = numbers.slice();
// copy[0] = 99;
// console.log(copy);

// Task 6

// const student = [
//   { name: "John", marks: 85 },
//   { name: "Alice", marks: 90 },
// ];

// for (let i = 0; i < student.length; i++) {
//   const key = student[i]["name"];
//   const value = student[i]["marks"];
//   console.log(key, "scored", value);
// }


// const student = [
//   { name: "John", marks: 85 },
//   { name: "Alice", marks: 90 },
// ];

// for (const stu of student) {
//   const key = stu["name"];
//   const value = stu["marks"];
//   console.log(key,"scored",value);
// }

// Task 7

// const numbers = [
//   [1, 2],
//   [3, 4],
//   [5, 6]
// ]
// numbers[1][0]= 99;
// console.log(numbers);


