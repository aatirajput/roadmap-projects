// const email = 'a.r029@icloud.com';
// function maskEmail(mail){
//     let lastPart = mail.slice(mail.indexOf('@')-1);
//     let masker = mail.length - lastPart.length -1;
//     console.log(masker);
   
//     // let maskedEmail = email.charAt(0)+'*'.repeat(email.length - lastPart.length + 1)+lastPart;
//     // console.log(maskedEmail);
// }

// maskEmail(email);

const email = 'a.r029@icloud.com';
function maskEmail(argument){
    let lastPart = argument.slice(argument.indexOf('@')-1);
    let maskedEmail = argument.charAt(0)+'*'.repeat(argument.length - lastPart.length - 1)+lastPart;
    return maskedEmail
}

console.log(maskEmail(email));
console.log(maskEmail('apple.pie@example.com'));
console.log(maskEmail('freecodecamp@example.com'));
console.log(maskEmail('info@test.dev'));
console.log(maskEmail('user@domain.org'));