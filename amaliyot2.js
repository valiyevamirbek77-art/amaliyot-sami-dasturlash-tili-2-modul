// 21-dars: ClassList va Delegatsiya
const box = document.createElement("div");
box.textContent = "Meni bos!";
box.classList.add("box");
document.body.appendChild(box);

document.body.addEventListener("click", (e) => {
  if (e.target.classList.contains("box")) {
    e.target.classList.toggle("active");
  }
});

// 22-dars: Amaliyot. ClassList
const btn = document.createElement("button");
btn.textContent = "Rangni o‘zgartir";
document.body.appendChild(btn);

btn.addEventListener("click", () => {
  btn.classList.toggle("red");
});

// 23-dars: Animatsiya va Interval
let left = 0;
const moveBox = document.createElement("div");
moveBox.textContent = "Harakat!";
moveBox.style.position = "absolute";
moveBox.style.left = "0px";
moveBox.style.top = "200px";
moveBox.style.background = "lightblue";
moveBox.style.padding = "10px";
document.body.appendChild(moveBox);

const interval = setInterval(() => {
  left += 5;
  moveBox.style.left = left + "px";
  if (left > 200) clearInterval(interval);
}, 100);

// 24-dars: Date
const date = new Date();
console.log("Hozirgi yil:", date.getFullYear());
console.log("Oy:", date.getMonth() + 1);
console.log("Kun:", date.getDate());

// 25-dars: Amaliyot. Date va Loader
const loader = document.createElement("div");
loader.textContent = "Yuklanmoqda...";
document.body.appendChild(loader);

setTimeout(() => {
  loader.textContent = `Bugun sana: ${new Date().toLocaleDateString()}`;
}, 2000);

// 26-dars: Document va Window
console.log("Sahifa nomi:", document.title);
console.log("Oyna kengligi:", window.innerWidth);

// 27-dars: Amaliyot. Document va Window
document.title = "Yangi sarlavha";
window.addEventListener("resize", () => {
  console.log("Kenglik:", window.innerWidth);
});

// 28-dars: Function Constructor
function Car(model) {
  this.model = model;
  this.run = function() {
    console.log(this.model, "harakatda!");
  };
}
const car1 = new Car("BMW");
car1.run();

// 29-dars: Context (this)
const user = {
  name: "Ali",
  sayName: function() {
    console.log("Mening ismim:", this.name);
  }
};
user.sayName();

// 30-dars: Class ES6 va Rest operator
class Student {
  constructor(name, ...grades) {
    this.name = name;
    this.grades = grades;
  }
  showInfo() {
    console.log(this.name, "baholari:", this.grades);
  }
}
const s1 = new Student("Dilshod", 5, 4, 5);
s1.showInfo();

// 31-dars: Amaliyot. Class
class Car2 {
  constructor(name, color) {
    this.name = name;
    this.color = color;
  }
  info() {
    console.log(`${this.name} mashinasi ${this.color} rangda.`);
  }
}
const c2 = new Car2("Chevrolet", "oq");
c2.info();
