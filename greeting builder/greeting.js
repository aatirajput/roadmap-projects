function formatName(firstName, lastName) {
  return `${firstName} ${lastName}`;
}
console.log(formatName('aati', 'rajput'));
function getGreeting(timeOfDay) {
  return `Good ${timeOfDay}`;
}
console.log(getGreeting('morning'));
function createGreeting(firstName, lastName, timeOfDay) {
  return `${getGreeting(timeOfDay)}, ${formatName(firstName,lastName)}`;
}
console.log(createGreeting('aati','rajput','morning'));

