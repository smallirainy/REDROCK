let irainy = new Object();
irainy.name = "Small Cat LLL";
irainy.age=18;
irainy.school="Redrock";
irainy.major="Computer Science";

let newUser = {
    name:"BigDog JJJ",
    age:19,
    school:"Redrock",
    major:"Software Engineering"
}
function Person(){
    this.name="XiaoNiao FFF";
    this.age=20;
    this.school="Redrock";
    this.major="Big Data";
}
let newPerson = new Person();
console.log(newPerson);

let user = [];
user.push(irainy,newUser,newPerson);
function copy(){
    let newObj = {};
    for(let i in insertObj){
        newObj[i]=insertObj[i];
    }
        return newObj;
}
console.table(user);
console.table(newPerson);






let arr = []//创建一个空数组
arr.push(irainy);//将对象添加到数组中
let object = {};//创建一个空对象
/*for...in 是 JavaScript 的官方语法，用于遍历对象的所有可枚举属性*/
// for (variable in object) {
//   // 循环体
// }