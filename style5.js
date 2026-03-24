// 🔹 Spread & Rest Operator

// 1
const mergedArr = [...[10,20], ...[30,40], 50];
console.log(mergedArr);

// 2
const original = [1,2,3];
const clone = [...original];
clone.push(4);
console.log(original, clone);

// 3
const obj1 = {salary: 20000};
const obj2 = {salary: 50000};
const mergedObj = {...obj1, ...obj2};
console.log(mergedObj); // obj2 overrides

// 4
function sumAll(...nums){
  return nums.reduce((a,b)=>a+b,0);
}
console.log(sumAll(1,2,3,4));

// 5
function restExample(a,b,...rest){
  console.log(rest);
}
restExample(1,2,3,4,5);

// 🔹 Destructuring

// 6
const [first,,,last] = [5,10,15,20];
console.log(first,last);

// 7
let x = 5, y = 10;
[x,y] = [y,x];
console.log(x,y);

// 8
const nested = [1,[2,[3,[4]]]];
const value4 = nested[1][1][1][0];
console.log(value4);

// 9
const {name:userName, age} = {name:"John", age:25};
console.log(userName);

// 10
const {city="Bangalore"} = {};
console.log(city);

// 🔹 Basic Array Operations

let arr = [1,2,3,4,5];

// 11
arr.push(6,7);
console.log(arr);

// 12
const lastEl = arr.pop();
console.log(lastEl);

// 13
arr.shift();
console.log(arr);

// 14
arr.unshift(0);
console.log(arr);

// 15
let midArr = [1,2,3,4,5,6];
midArr.splice(2,2);
console.log(midArr);

// 🔹 Slice / Splice / Flat

// 16
let salary = [1000,2000,3000,4000,5000,6000];
console.log(salary.slice(3));

// 17
let replaceArr = [1,2,3,4,5];
replaceArr.splice(1,2,"A","B");
console.log(replaceArr);

// 18
console.log([1,[2,[3,[4]]]].flat(Infinity));

// 19
console.log([1,[2,[3]]].flat(1));

// 20
let insertArr = [1,2,5];
insertArr.splice(2,0,3,4);
console.log(insertArr);

// 🔹 Searching & Checking

let checkArr = [1,2,3,5,5];

// 21
console.log(checkArr.includes(100));

// 22
console.log(checkArr.indexOf(3,2));

// 23
console.log(checkArr.lastIndexOf(5));

// 24
console.log([1,2,3].every(n=>n>0));

// 25
console.log([10,60,30].some(n=>n>50));

// 🔹 Sorting

// 26
console.log([10,5,100,1].sort((a,b)=>a-b));

// 27
console.log([10,5,100,1].sort((a,b)=>b-a));

// 28
let employees = [
  {name:"A",salary:200000},
  {name:"B",salary:500000}
];
employees.sort((a,b)=>a.salary-b.salary);
console.log(employees);

// 29
console.log([1,2,3].reverse());

// 30
console.log("Default sort converts numbers to strings");

// 🔹 Higher Order Functions

// forEach
[1,2,3].forEach(el=>console.log(el));

// 32
let result = [1,2,3].forEach(el=>el*2);
console.log(result); // undefined

// map
console.log([1,2,3].map(n=>n*2));

// 34
console.log(["john","doe"].map(n=>n.toUpperCase()));

// 35
console.log(employees.map(emp=>emp.salary));

// filter
console.log(employees.filter(emp=>emp.salary>300000));

// 37
console.log([1,2,3,4].filter(n=>n%2===0));

// 38
console.log(["hello","world","JS"].filter(s=>s.length>5));

// find
console.log([10,60,30].find(n=>n>50));

// 40
console.log(employees.find(emp=>emp.salary<200000));

// 🔹 Reduce

// 41
console.log([10,20,30].reduce((a,b)=>a+b));

// 42
console.log([10,50,20].reduce((a,b)=>a>b?a:b));

// 43
console.log([1,2,3].reduce(count=>count+1,0));

// 44
const objFromArr = ["a","b"].reduce((acc,cur)=>{
  acc[cur]=cur;
  return acc;
},{});
console.log(objFromArr);

// 45
console.log(employees.reduce((sum,emp)=>sum+emp.salary,0));

// 🔹 Conversion

// 46
console.log([1,2,3].toString());

// 47
console.log([1,2,3].join(" - "));

// 48
console.log("1,2,3".split(","));

// 49
console.log([1,[2,3]].flat().join(","));

// 50
console.log(["I","love","JS"].map(w=>w).join(" "));

// 🟣 Bonus

// 51 Cart total
const cart = [{price:100},{price:200}];
console.log(cart.reduce((sum,i)=>sum+i.price,0));

// 52 Filter under 500
const products = [{price:300},{price:600}];
console.log(products.filter(p=>p.price<500));

// 53 Search
const items = ["apple","banana","grape"];
console.log(items.filter(i=>i.includes("ap")));

// 54 Remove duplicates
console.log([...new Set([1,2,2,3])]);

// 55 Group by salary
const grouped = employees.reduce((acc,emp)=>{
  let key = emp.salary > 300000 ? "high" : "low";
  acc[key] = acc[key] || [];
  acc[key].push(emp);
  return acc;
},{});
console.log(grouped);