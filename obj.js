// function assignment() {

//     //////////////////////
//     let StudentData = {
//         name: "Ali",
//         education: {
//             class: "10th",
//             section: "B"
//         },
//         marks: {
//             english: 70,
//             math: 55,
//             urdu: 40
//         }
//     };
//     /////////////////////

//     let { name, education: { class: className, section }, marks: { english, math, urdu } } = StudentData;

//     if (english > 50 && math > 50 && urdu > 50) {
//         console.log(`${name} from class ${className}-${section} passed all subjects`);
//     }
//     else if (english > 50 && math > 50) {
//         console.log(`${name} from class ${className}-${section} passed English & Math but failed Urdu`);
//     }
//     else if (english > 50) {
//         console.log(`${name} from class ${className}-${section} only passed English`);
//     }
//     else {
//         console.log(`${name} from class failed in all subjects, work hard!`);
//     }
// }

// assignment();


function assignment2() {

    //////////////////////
    let StudentData = {
        name: "Ali",
        education: {
            class: "10th",
            section: "B"
        },
        marks: {
            english: 70,
            math: 55,
            urdu: 40
        }
    };
    /////////////////////

    let { name, education: { class: className, section }, marks: { english, math, urdu } } = StudentData;

    switch (true){
        case (english > 50 && math > 50 && urdu > 50):
            console.log(`${name} from class ${className}-${section} passed all subjects`);
            break;
        case (english > 50 && math > 50 && urdu < 50):
            console.log(`${name} from class ${className}-${section} passed English & Math but failed Urdu`)
            break;
        case (english > 50):
            console.log(`${name} from class ${className}-${section} only passed English`)
            break;
        default:
            console.log(`${name} from class failed in all subjects, work hard!`);
    }
}

assignment2();


//////////////

let i = 0 ;

// while(i < 25){
//     console.log(i);
//     i++

// }




