

const list1 = [true, true, true, false, true, true, true, true, true, false, true, false, true,
                false, false, true, true, true, true, true, false, false, true, true]
const list2 = [false, false, false]

function countSheeps(list) {

    let sheep = 0;

    for(  let index = 0; index < list.length; index++) {
        if (list[index] === true)
    sheep++; }

    if (sheep === 0) {
        console.log("UPS!!! Wolfs eaten Sheeps");
        return;

}

    console.log("There are 17 sheep in total");
}

countSheeps(list1);
countSheeps(list2);


// el for (){} que permite hacer el bucle y se queda en el bucle hasta que tu decidas. 3 condiciones( desde cuando empezamos a contar ;
// le declaramos una constante (const) para decirle donde empieza a contar  const index=0; hasta cuando  , hasta que nuestro index sea menor
// que nuestra lista con index < list.length ; tercera ++ es sumar uno esto solo es el¡r ecorrido del array. despues lo  condicionamos con if



//}

//index = 0      // asigna
//index === 0    // compara

//true ovejas
//false lobos

//length cuenta