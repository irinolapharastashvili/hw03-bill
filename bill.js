// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

// work out each share here
const eachPays = (bill - leftover) / friends
const isEven = friends % 2 === 0
const walletIsEnough = (wallet >= eachPays && bill > 0)


console.log(bill)
console.log(leftover)
console.log(eachPays)
console.log(isEven)
console.log(walletIsEnough)

//შემოწმება
console.log(Number("ten"))
//"ten" არ განამბერდება რადგან რიცხვი 10 ასოებით წერია და დაიბეჭდება NaN-Not a Number. 
// მიზეზი ისაა, რომ Number() მხოლოდ ციფრებისგან შემდგარ ტექსტს აქცევს რიცხვად ("10", "87"). 
// ასოებით დაწერილი სიტყვა, თუნდაც რიცხვს ნიშნავდეს, მისთვის უბრალოდ ტექსტია.
