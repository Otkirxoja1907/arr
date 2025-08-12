// let name = prompt("ismingizni kiriting:");
// let surname = prompt("familiyangizni kiriting:");
// let city = prompt("shahringizni kiriting:");
// const obj = {name: name, age: surname, city: city};    
// console.log(obj);


// const arr = [2, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// arr[1] = 20;
// arr.length
// arr[arr.length - 1]
// const lastelements = arr.pop();
// const fristelements = arr.shift();
// arr.push(11);
// arr.unshift(1);
// arr.at(-2)
// const newArr = arr.slice(2, 5);
// const NewArr = arr.splice(2, 3, 4, "asdad", 5, 6);
// console.log(arr);


const arr = ["olma", "banan", "gilos", "shaftoli"]

let meva = alert("boshlanishda aryning uzunligi:" + arr.length);
let meva1 = confirm("sizning aryingizdan malumotlarni olb tashlaqmoqchimiz!")

if(meva1 === true) {
    arr.pop()
}
let meva2 = alert("boshlanishda aryning uzunligi:" + arr.length);


console.log(arr)