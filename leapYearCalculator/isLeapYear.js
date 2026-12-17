let year = 2024;
function isLeapYear(nmbr) {
  if (nmbr % 100 === 0) {
    if (nmbr % 400 === 0) {
      return `${nmbr} is a leap year.`;
    } else if (nmbr % 400 !== 0) {
      return `${nmbr} is not a leap year.`;
    }
  } else if (nmbr % 100 !== 0) {
    if (nmbr % 4 === 0) {
      return `${nmbr} is a leap year.`;
    } else if (nmbr % 4 !== 0) {
      return `${nmbr} is not a leap year.`;
    }
  }
}
let result = isLeapYear(year);
console.log(result);
