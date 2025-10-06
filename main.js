const bodyColor = prompt("Body background color kiriting");
const text = prompt("Text kiriting");
const color = prompt("Text color kiriting");

const wrapper = document.body.querySelector(".wrapper");

wrapper.innerHTML = 
`
<h2 class="title">${text}</h2>

`

const title = document.body.querySelector(".title");
title.style.color = color;
document.body.style.backgroundColor = bodyColor;








// const oquvchilar = [
    
//     {
//         login:123,
//         password:321,
//         ism:"Baxti",
//         familya:"Bot",
//         yoshi:17,
//         coin:1234,
//         yonalish:"Frontend"
        
//     },
//     {
//         login:777,
//         password:222,
//         ism:"Bobur",
//         familya:"Bot",
//         yoshi:11,
//         coin:4333,
//         yonalish:"Frontend"
        
//     },
//     {
//         login:111,
//         password:222,
//         ism:"Abdulaziz",
//         familya:"Qodirali",
//         yoshi:14,
//         coin:777,
//         yonalish:"Frontend"
        
//     },
//     {
//         login:333,
//         password:111,
//         ism:"Firdavs",
//         familya:"Jonka",
//         yoshi:9,
//         coin:696,
//         yonalish:"Frontend"
        
//     }
// ]

// const login = prompt("login kiriting");
// const password = prompt("Parol kiriting");
// const wrapper = document.querySelector(".wrapper");


// oquvchilar.forEach(item =>{
//     if(item.login == login && item.password == password){
//           alert(`Xush kelibsiz ${item.ism} ${item.familya}`);
//           wrapper.innerHTML = `
//           <p>ism: ${item.ism}</p>
//           <p>familiya: ${item.familya}</p>
//           <p>yosh: ${item.yoshi}</p>
//           <p>coin: ${item.coin}</p>
//           `
//     }
// })