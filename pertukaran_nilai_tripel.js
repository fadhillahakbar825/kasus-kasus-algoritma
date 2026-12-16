const prompt = require('prompt-sync')({sigint:true})

console.log('=====================')
console.log('----MASUKAN ANGKA----')
console.log('=====================')    

let x = parseInt(prompt('Masukan angka x : '));
let y = parseInt(prompt('Masukan angka y : '));
let z = parseInt(prompt('Masukan angka z : '));

let temp = x;
x = y;
y = z;
z = temp;

console.log('=====================')
console.log('--------HASIL--------')
console.log('=====================')

console.log('x = ' + x);
console.log('y = ' + y);
console.log('z = ' + z);