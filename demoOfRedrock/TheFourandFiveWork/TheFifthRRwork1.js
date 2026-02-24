const person = {
    name: 'SeHun',
    age: 28,
    address: 'Seoul',
    team: 'EXO',
    teamMember: {
        leader: 'Suho',
        mainVocal: 'Chen',
        mainDancer: 'Kai'
    },

}

const { name, age, address, team, teamMember: { leader, mainVocal, mainDancer } } = person;

const { teamMember, ...tail } = person;

console.log(name, age, address, team);
console.log('leader:', leader, 'mainVocal:', mainVocal, 'mainDancer:', mainDancer);
console.log('rest:', tail); 

let [a,b,c,d,e,f,g]=[1,2,3,4,5,6,7,8,9];
console.log(a,b,c,d,e,f,g);

let [x,y=2] = [1];
console.log(x,y);

let arr = [x,y] = [y,x];
console.log(arr);

let[head,...end]= [4,5,3,6,2,9,1];
console.log(end);
console.log(head);
