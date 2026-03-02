

let users = {}

for (let i = 1; i <= 10; i++) {
    let name = prompt("Введите имя")
    let age =+prompt("Введите возраст")
    
    users [i] = {
        name: name,
        age: age
    }
    
    
    }
    for(let key in users){
        console.log(`Пользователь :${key},Ваше имя: ${users[key].name}, Ваш возраст: ${users[key].age}`);  
    }