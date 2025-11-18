// =============================
// Problem 1: formatValue
// =============================
function formatValue(value: string | number | boolean): string | number | boolean {
  if (typeof value === 'string') return value.toUpperCase();
  if (typeof value === 'number') return value * 10;
  if (typeof value === 'boolean') return !value;
  return value;
}

// Test
console.log(formatValue('hello')); // HELLO
console.log(formatValue(5));       // 50
console.log(formatValue(true));    // false

// =============================
// Problem 2: getLength
// =============================
function getLength(value: string | any[]): number {
  if (typeof value === 'string') return value.length;
  else if (Array.isArray(value)) return value.length;
  else return 0;
}

// Test
console.log(getLength('typescript')); // 10
console.log(getLength([10,20,30,40,10,50])); // 6

// =============================
// Problem 3: Person Class
// =============================
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`; // single quotes wrap
  }
}

// Test
const person1 = new Person('John Doe',30);
const person2 = new Person('Alice',25);
console.log(person1.getDetails()); // 'Name: John Doe, Age: 30'
console.log(person2.getDetails()); // 'Name: Alice, Age: 25'

// =============================
// Problem 4: filterByRating
// =============================
function filterByRating(items: {title:string; rating:number}[]) {
  return items.filter(item => item.rating >= 4);
}

// Test
const books = [
  {title:'Book A', rating:4.5},
  {title:'Book B', rating:3.2},
  {title:'Book C', rating:5.0}
];
console.log(filterByRating(books));

// =============================
// Problem 5: filterActiveUsers
// =============================
function filterActiveUsers(users: {id:number,name:string,email:string,isActive:boolean}[]) {
  return users.filter(user => user.isActive);
}

// Test
const users = [
  {id:1,name:'Rakib',email:'rakib@example.com',isActive:true},
  {id:2,name:'Asha',email:'asha@example.com',isActive:false},
  {id:3,name:'Rumi',email:'rumi@example.com',isActive:true},
];
console.log(filterActiveUsers(users));

// =============================
// Problem 6: Book Interface
// =============================
interface Book {
  title:string;
  author:string;
  publishedYear:number;
  isAvailable:boolean;
}

function printBookDetails(book: Book): void {
  console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${book.isAvailable ? 'Yes':'No'}`);
}

// Test
const myBook: Book = {title:'The Great Gatsby', author:'F. Scott Fitzgerald', publishedYear:1925, isAvailable:true};
printBookDetails(myBook);

// =============================
// Problem 7: getUniqueValues
// =============================
function getUniqueValues(arr1:(string|number)[],arr2:(string|number)[]): (string|number)[] {
  const result: (string|number)[] = [];
  for(const val of arr1){ if(!result.includes(val)) result.push(val); }
  for(const val of arr2){ if(!result.includes(val)) result.push(val); }
  return result;
}

// Test
console.log(getUniqueValues([1,2,3,4,5],[3,4,5,6,7]));

// =============================
// Problem 8: calculateTotalPrice
// =============================
function calculateTotalPrice(products:{name:string, price:number, quantity:number, discount?:number}[]): number {
  if(products.length === 0) return 0;

  return products.reduce((total, product) => {
    let productTotal = product.price * product.quantity;
    if(product.discount !== undefined && product.discount > 0){
    productTotal = productTotal - (productTotal * product.discount / 100);
    }
    return total + productTotal;
  }, 0);
}

// Test
const products = [
  {name:'Pen',price:10,quantity:2},
  {name:'Notebook',price:25,quantity:3,discount:10},
  {name:'Bag',price:50,quantity:1,discount:20}
];

console.log(calculateTotalPrice(products)); // 127.5