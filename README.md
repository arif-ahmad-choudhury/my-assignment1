
## 1.Explain the difference between any, unknown, and never types in TypeScript.
## 2.Provide an example of using union and intersection types in TypeScript.

# TypeScript বাংলা ব্লগ – 
 
1️⃣ any টাইপ :

any হলো TypeScript-এর এমন টাইপ যা যেকোনো ডেটা রাখতে পারে।

JavaScript-এর মতোই কাজ করবে, TypeScript কোন টাইপ চেক করবে না।

সহজভাবে বললে:

"এখানে যেকোনো value দিতে পারি । Number, String, Boolean—সব।"

2️⃣ উদাহরণ
let x: any = undefined; // প্রথমে undefined value রাখা হলো

x = 5;       // number value ঠিক আছে
x = 'Five';  // string value ঠিক আছে
x = true;    // boolean value ঠিক আছে

3️⃣ ব্যাখ্যা

এখানে যেকোনো value দিতে পারো। Number, String, Boolean—সব।
 let x: any → অর্থাৎ x-এ যেকোনো টাইপ value রাখা যাবে।

TypeScript এই variable-এর type check করবে না।

তাই আমরা number, string, boolean সব assign করতে পারছি।

4️⃣ সুবিধা ও সতর্কতা
সুবিধা:

দ্রুত কোড লেখা যায়

যখন type ঠিক জানা না থাকে তখন handy

সতর্কতা:

Type-safe নয়

ভুল value assign করা হলেও TypeScript কোনো warning দেবে না

বড় প্রজেক্টে ভুল হতে পারে

2️⃣ unknown টাইপ

unknown টাইপ হলো safer version of any।

any এর মতো যেকোনো value রাখতে পারি

কিন্তু ব্যবহার করার আগে type check করতে হবে

উদাহরণ (আপনার দেওয়া):

let x: unknown = undefined; // x-এ যেকোনো value assign করা যাবে

x = 5;       // ঠিক আছে
x = 'Five';  // ঠিক আছে

// TypeScript error হবে যদি আমরা type check না করি
// console.log(x.toUpperCase()); // ❌ Error

if (typeof x === 'string') {
  console.log(x.toUpperCase()); // ✔️ Safe
}

ব্যাখ্যা:

প্রথমে x declared হলো unknown টাইপ দিয়ে → যেকোনো value রাখতে পারি

কিন্তু আমরা যদি x কে string বা number হিসেবে ব্যবহার করতে চাই, TypeScript চেক করবে

তাই typeof x === 'string' চেক করার পরে আমরা safely toUpperCase() ব্যবহার করতে পারি

💡 সহজভাবে:

unknown মানে “আমি জানি না, কিন্তু ব্যবহার করার আগে type চেক করো।”

3️⃣ never টাইপ

never টাইপ এমন ফাংশনের জন্য যেগুলি কখনও value return করবে না।

উদাহরণ: error throw করা বা infinite loop

TypeScript জানে যে এই function থেকে কিছু return হবে না

উদাহরণ (আপনার দেওয়া):

const throwError = (msg: string): never => {
  throw new Error(msg);
}

// ফাংশন কল
throwError('Error...');

ব্যাখ্যা:

throwError ফাংশন কখনও return করবে না → তাই return type হলো never

ফাংশনের মধ্যে আমরা throw new Error(msg) ব্যবহার করেছি

throw করার পরে ফাংশনের execution stop হয়ে যায়, তাই কোন value return হয় না

💡 সহজভাবে:

never মানে “এই ফাংশন কখনও শেষ হয়ে return করবে না।”





## 🌟 **1. Union Type (`|`)**

**Union type** হলো এমন একটি type যা **একাধিক ধরনের মান ধারণ করতে পারে।**  
একটি ভ্যারিয়েবল বা ফাংশনের প্যারামিটার Union type হলে, সেটি **উক্ত টাইপগুলোর যেকোনো একটি** মান নিতে পারে।

### উদাহরণ:


// Union type: একটি ইউজারের role
type UserRole = "admin" | "user" | "guest";

// ফাংশন যা role অনুযায়ী Dashboard রিটার্ন করবে
function getDashboard(role: UserRole) {
    if (role === "admin") return "Admin Dashboard";
    if (role === "user") return "User Dashboard";
    return "Guest Dashboard";
}

// ফাংশন ব্যবহার
console.log(getDashboard("admin")); // Admin Dashboard
console.log(getDashboard("guest")); // Guest Dashboard
✅ ব্যাখ্যা:

role শুধু "admin", "user" বা "guest" হতে পারবে।

অন্য কোনো মান দিলে TypeScript error দেখাবে।

🌟 2. Intersection Type (&)
Intersection type হলো একাধিক type কে একত্রিত করা।
একটি অবজেক্ট Intersection type হলে, সেটি সব type এর প্রপার্টি ধারণ করবে।

উদাহরণ:

// Employee টাইপ
type Employee = {
    id: string;
    name: string;
    phoneNo: string;
};

// Manager টাইপ
type Manager = {
    designation: string;
    teamSize: number;
};

// EmployeeManager = Employee & Manager
type EmployeeManager = Employee & Manager;

// অবজেক্ট উদাহরণ
const ChowdhuryShaheb: EmployeeManager = {
    id: "123",
    name: "ChowdhuryShaheb",
    phoneNo: "017",
    designation: "Manager",
    teamSize: 10
};

console.log(ChowdhuryShaheb);
✅ ব্যাখ্যা:

EmployeeManager হল Employee এবং Manager এর সব প্রপার্টি মিলিয়ে তৈরি টাইপ।

অবজেক্টে অবশ্যই সব প্রপার্টি থাকতে হবে।




