//1
const regExp = /^\d+$/;

const containsOnlyDigits = (str) => {
  return str.match(regExp) !== null;
};

console.log(containsOnlyDigits("12345")); // true
console.log(containsOnlyDigits("12a45")); // false

//2
const oneSecond = () => {
    setInterval(() => {
        console.log("Прошла секунда");
    }, 1000);
};
oneSecond();
//3
const count = () => {
    let i = 1;
    const interval = setInterval(() => {
        console.log(i)
        i++;
        if(i > 10){
            clearInterval(interval)
        }
    }, 1000);
}
count()
//4
const div = document.querySelector("div")
const changeColor = () => {
    if(!div.classList.contains("red")) div.classList.add("red")
    else div.classList.remove("red")
}
div.addEventListener("click",changeColor)

