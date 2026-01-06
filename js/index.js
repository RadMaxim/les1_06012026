const main =  document.getElementById("main")
console.log(main);
main.classList.add("test")
console.dir(main)
//  8 = 2 + 2 + 2 + 2 + 0
// 6 = 2 + 2 + 2 + 0
// 9 = 2 + 2 + 2 + 2 + 1

for (let index = 0; index < 10; index++) {

    main.innerHTML += `<li 
                        class="main_li_${index} ${index%2==0?"cl1":"cl2"}">
                        ${index}
                        </li>`
    
}
console.log(b);
// тернарный оператор

//////////////////////////////////////////////////
// каждый третий элемент должен быть синий 
// каждый второй элемент должен быть зеленый 
//
//////////////////////////////////////////////
// reduce, map , filter 
// document.get

