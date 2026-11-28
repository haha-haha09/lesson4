
let student = {
    name: "小明",
    age: 20,
    gender: "男",
    major: "计算机科学与技术",
    hobby: "编程"
};

// 方法一：使用 for...in 循环复制对象
function copy1(obj) {
    let newObj = {};

    for (let key in obj) {
        newObj[key] = obj[key];
    }

    return newObj;
}

// 方法二：使用 Object.assign() 复制对象
function copy2(obj) {
    return Object.assign({}, obj);
}

// 方法三：使用展开运算符复制对象
function copy3(obj) {
    return { ...obj };
}

let student1 = copy1(student);
let student2 = copy2(student);
let student3 = copy3(student);

let arr = [];
arr.push(student1, student2, student3);
console.log("原始对象：", student);
console.log("复制后的对象：");
console.table(arr);
