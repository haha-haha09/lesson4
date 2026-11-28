
// 方法一：使用对象字面量创建对象
let student1 = {
    name: "小明",
    age: 20,
    gender: "男",
    major: "计算机科学与技术",
    hobby: "编程"
};

// 方法二：使用Object() 创建对象
let student2 = new Object();

student2.name = "小红";
student2.age = 19;
student2.gender = "女";
student2.major = "软件工程";
student2.hobby = "阅读";

// 方法三：使用构造函数创建对象
function Student(name, age, gender, major, hobby) {
    this.name = name;
    this.age = age;
    this.gender = gender;
    this.major = major;
    this.hobby = hobby;
}

let student3 = new Student("小李", 21, "男", "人工智能", "打篮球");

// 输出三个对象
console.log("方法一：", student1);
console.log("方法二：", student2);
console.log("方法三：", student3);

// 使用 console.table() 展示对象
console.table([student1, student2, student3]);
