// for trying out something

// for (let i = 1; i < 4; i++) {
//     console.log("*".repeat(i))
// }

const obj = {
    name : "Jaiprakash",
    RollNo : 10
}

const obj1 = {
    name : "Jaiprakash",
    RollNo : 10,
    arr : [10,20,30,40],
    2 : 12
}


const copy = {...obj,...obj1}
// console.log(copy)          //{ name: 'Jaiprakash', RollNo: 10 }

// console.log(obj1.arr[1])  // 20

// console.log(obj1[arrr[2]])     WRONG

// console.log(obj1['arr'][2])   // 30

// console.log(obj1[2])


const arr = [
    {
        name : "JaiPrakash",
        rollNO : 10
    },
    {
        name : "JP",
        rollNO : 12
    }
]

// console.log(arr[1]["name"])


const o = {
    a : [
        10,20,30
    ],
    b : [
        20,30,40
    ]
}

// console.log(o['a'])

const a = [10,20,30,40,50,60,'a','e']
const b = a.filter((i)=> typeof(i) != 'number'
)
for(let i = 0 ; i < a.length ; i++){
    if(typeof(a[i]) != 'number'){
        a.splice(i, 1);
    }
}
console.log(a)
console.log(b)