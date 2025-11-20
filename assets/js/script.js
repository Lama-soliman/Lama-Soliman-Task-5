// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"
//---------------------------------

// نفرض أن لدينا بطاقات صغيرة مكتوب عليها أحرف الكلمة الأصلية، وتريد ترتيبها بالعكس
// 1-  نجهز وعاء جديدًا وفارغًا  لوضع الأحرف فيه بالترتيب الجديد
// اي نهيئ متغير فارغ لتخزين السلسلة المعكوسة 
// 2-   نبدأ بالنقل والعد من اخر حرف في الكلمة الأصلية
// نأخذ هذا الحرف (آخر حرف) ونضعه في الوعاء الفارغ
// ننتقل إلى الحرف الذي يسبقه مباشرةً، ونضعه بعد الحرف الذي جمعناه في الوعاء الجديد
// نستمر في هذه العملية (العودة للخلف حرفًا حرفًا ووضعه في الوعاء الجديد) حتى تصل إلى أول حرف في الكلمة الأصلية
// لذلك نستخدم هنا حلقة للبدء من نهاية السلسلة و التحرك نحو البداية
// 3- بمجرد الانتهاء من جميع الأحرف، يكون الوعاء الجديد هو النتيجة النهائية

function reverseString(str) {
    let reversedStr = "";

    for (let i = str.length - 1; i >= 0; i--) {
    reversedStr = reversedStr + str[i];
    }
    return reversedStr;
}

const inputString = "javascript";

const outputString = reverseString(inputString);

console.log(`المدخل: "${inputString}"`);
console.log(`الناتج: "${outputString}"`);




















// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
//-------------------------------

// 1- نفترض ان السلسلة كصف من الحروف
// نهيئ لها مؤشرين: واحد في البداية (0) وواحد في النهاية (الطول - 1)
// 2- نقارن أول حرف مع آخر حرف
// إذا كان الحرفان مختلفين، توقف فوراً، والكلمة ليست بالندورم (false).
// إذا كان الحرفان متساويين
// نحرك المؤشر الأمامي خطوة واحدة للأمام
// نحرك المؤشر الخلفي خطوة واحدة للخلف
// 3-  نستمر في عملية المقارنة ما دامت المؤشرات لم تتجاوز أو تلتقي في المنتصف
// 4- اذا انتهت المقارنة دون العثور على أي اختلاف فإن الكلمة هي بالندورم (true)


function isPalindrome(str) { 
    for (let start = 0, end = str.length - 1; start < end; start++, end--) {
        if (str[start] !== str[end]) {
            return false;
        }
    }
    return true;
}

const input1 = "madam";
const output1 = isPalindrome(input1);

const input2 = "hello";
const output2 = isPalindrome(input2);


console.log(`Input: "${input1}" | Output: ${output1}`); 
console.log(`Input: "${input2}" | Output: ${output2}`); 






















// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
//-------------------------------

// 1- نفترض أن أول رقم هو الأكبر
//     (سنخزنه في متغير باسم maxNum)
// 2- نمر على جميع العناصر المتبقية في المصفوفة
//     ( نستخدم حلقة for )
// 3- في كل تكرار، نُقارن العنصر الحالي في المصفوفة مع القيمة المخزنة في المتغير
// 4- إذا كان العنصر الحالي أكبر من المتغير نقوم بتحديث قيمة المتغير لتصبح هي العنصر الأكبر الجديد
// 5- بعد انتهاء الحلقة يكون المتغير  هو أكبر قيمة في المصفوفة



function findMaxNumber(arr) {
    if (arr.length === 0) {
        return undefined;
    }
    
    let maxNum = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > maxNum) {
            maxNum = arr[i];
        }
    }
    
    return maxNum;
}

const inputArray = [1, 5, 3, 9, 2];
const resultMax = findMaxNumber(inputArray);

console.log(`المصفوفة المدخلة: [${inputArray}]`);
console.log(`أكبر رقم: ${resultMax}`);




















// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120
//-------------------------------

// عندي رقم بدي أحسب له العامل (factorial)
// 1-  أتأكد أولاً: هل الرقم هو 0؟
//     إذا نعم → العامل مباشرة هو 1 وما في داعي نكمل حساب
//     إذا الرقم ليس 0
//    ببدأ ناتج اسمه result قيمته 1
// 2-  بدي أحسب العامل بضرب كل الأرقام من الرقم نفسه ولحد 1
//     استخدام حلقة for
//     للبدء من العدد نفسه والنزول حتى 1
//     نبدأ من العدد المُدخل و نستمر طالما العداد أكبر من أو يساوي 1 ونقوم بإنقاص العداد في كل خطوة
// 3-  عد ما تخلص الحلقة
//     result صار فيه العامل النهائي

function calculateFactorial(num) {
    if (num === 0) {
        return 1;
    }
    
    let result = 1;
    
    for (let i = num; i >= 1; i--) {
        result = result * i;
    }
    return result;
}

const input3 = 5;
const output3 = calculateFactorial(input3); 

const input4 = 0;
const output4 = calculateFactorial(input4); 


console.log(`عاملي العدد ${input3} هو: ${output3}`);
console.log(`عاملي العدد ${input4} هو: ${output4}`);




















// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)
//-------------------------------

// 1- إذا كان العدد أصغر أو يساوي 1 فهو ليس عددًا أوليًا
// 2- استخدام حلقة for للبدء من 2 (i = 2) والمرور حتى (num - 1)
  // i = 2    : نبدأ الفحص من أول قاسم ممكن (2)
  // i < num  : نستمر طالما لم نصل إلى العدد نفسه
  // i++      : زيادة العداد خطوة بخطوة

// 3- شرط القسمة: فحص باقي القسمة (باستخدام معامل %)
    // إذا كان الباقي يساوي 0، فهذا يعني أنه يقبل القسمة على i وبالتالي هو ليس أوليًا

// 4- إذا وجدنا قاسمًا نُعيد false ونوقف العملية

// 5-  إذا انتهت الحلقة دون إيجاد أي قاسم، فهو عدد أولي

function isPrime(num) {
    if (num <= 1) {
        return false;
    }
    
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

const input5 = 7;
const output5 = isPrime(input5); 


const input6 = 10;
const output6 = isPrime(input6);


const input7 = 1;
const output7 = isPrime(input7); 

console.log(`هل العدد ${input5} أولي؟: ${output5}`);
console.log(`هل العدد ${input6} أولي؟: ${output6}`);
console.log(`هل العدد ${input7} أولي؟: ${output7}`);

















// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]
//-------------------------------

// 1- إنشاء مصفوفة جديدة وفارغة لتخزين العناصر الفريدة
// 2-  ننشآالحلقة الخارجية: للمرور على كل عنصر في المصفوفة الأصلية (arr)
// 3- نفترض أن العنصر غير مكرر حتى نثبت العكس
// 4-  ننشآالحلقة الداخلية: للتحقق مما إذا كان العنصر الحالي (arr[i])
// موجوداً بالفعل في مصفوفة النتائج (uniqueArray)
// 5- الشرط: إذا وجدنا تطابقاً بين العنصر الحالي والعنصر في مصفوفة النتائج
// نغير حالة المتغير إلى true، ونكسر الحلقة الداخلية
// للخروج من الحلقة الداخلية بمجرد العثور على التكرار
// 6- الشرط النهائي: إذا بقي المتغير found على false
// نضيف العنصر إلى مصفوفة النتائج الفريدة
// 7- إعادة المصفوفة الجديدة التي تحتوي على العناصر الفريدة فقط


function removeDuplicates(arr) {
    let uniqueArray = [];
    for (let i = 0; i < arr.length; i++) {
        let found = false;
        
        for (let j = 0; j < uniqueArray.length; j++) {
            if (arr[i] === uniqueArray[j]) {
                found = true;  
                break;          
            }
        }
        
        if (found === false) {
            uniqueArray[uniqueArray.length] = arr[i];
        }
    }
    
    return uniqueArray;
}

const numberArray = [1, 2, 2, 3, 4, 4, 5];
const outputArray = removeDuplicates(numberArray);

console.log("المصفوفة الأصلية:", numberArray);
console.log("المصفوفة بدون تكرار:", outputArray);


















// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55
//-------------------------------


// 1- نعرف أن الأرقام تتراوح من 1 إلى 100
//    نفحص كل رقم من 1 إلى 100
// 2- افترض أن الرقم غير موجود في المصفوفة
//      :أنشئ متغير 
//      found = false
// 3-  ابحث في المصفوفة (arr) إذا الرقم موجود
//      لكل عنصر arr[j]:
//       إذا arr[j] === i 
//       وجدنا الرقم
//        ضع found = true
//      واخرج من الحلقة الداخلية (break)
// 4-     بعد البحث :
//        إذا found === false 
//         هذا الرقم غير موجود
//      إذًا الرقم المفقود هو i 
//          أرجعه (return i)
// 5-  كرر الخطوات لكل رقم من 1 إلى 100
//         كل مرة نزيد i++
//   الحلقة الخارجية تستمر حتى نجد الرقم المفقود


function findMissingNumber(arr) {
    for (let i = 1; i <= 100; i++) {
        let found = false;
        
        for (let j = 0; j < arr.length; j++) {
            if (arr[j] === i) {
                found = true; 
                break;
            }
        }
        
        if (found === false) {
            return i;
        }
    }
}


const numbers = [];
for (let i = 1; i <= 100; i++) {
    if (i !== 55) {
        numbers[numbers.length] = i;
    }
}

const missing = findMissingNumber(numbers);

console.log("المصفوفة الأصلية بدون الرقم المفقود:", numbers);
console.log("الرقم المفقود هو:", missing); 
















// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"
//-------------------------------

// 1-  نحويل الجملة إلى مصفوفة محارف 
// ننشئ مصفوفة فارغة ونضع فيها كل حرف في الجملة ولتكن chars

// 2-  نحدد الحروف اللي لازم تُكبّر
 // أول حرف في الجملة
 // أي حرف يلي مسافة
 // نحول الحرف الصغير الى كبير باستخدام
 // charCodeAt و fromCharCode
 // إذا الحرف بين 'a' و 'z'
 // خذ رقمه (charCodeAt) 
 //     واطرح ر32  
 // حول الرقم مرة أخرى إلى حرف (fromCharCode)
 //  ننشئ مصفوفة جديدة لنتيجة التعديل
 //      ولتكن result 

// 3-  نجمع الحروف مرة أخرى لتصبح جملة جديدة

function capitalizeWords(sentence) {
    let chars = [];
    for (let i = 0; i < sentence.length; i++) {
        chars[i] = sentence[i];
    }
    
    let result = [];
    for (let i = 0; i < chars.length; i++) {
        let currentChar = chars[i];
        
        function toUpperManual(ch) {
            if (ch >= 'a' && ch <= 'z') {
                let code = ch.charCodeAt(0) - 32; 
                return String.fromCharCode(code);
            }
            return ch;
        }
        
        if (i === 0) {
            currentChar = toUpperManual(currentChar);
        }
        
        if (chars[i - 1] === ' ') {
            currentChar = toUpperManual(currentChar);
        }
        
        result[result.length] = currentChar;
    }
    
    let finalSentence = "";
    for (let i = 0; i < result.length; i++) {
        finalSentence = finalSentence + result[i];
    }
    return finalSentence;
}



const input = "hello world from javascript";
const output = capitalizeWords(input);

console.log("النص قبل التحويل:", input);
console.log("النص بعد التحويل:", output);


















// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false
//-------------------------------

// 1-  نفحص طول السلسلتين
 //       إذا كان طول السلسلتين مختلف نرجع false
 //        لأن التجانس يجب أن يكونا بنفس الطول
 // 2-  نحول السلسلتين إلى مصفوفات من الأحرف
 //               ننشئ arr1 و arr2 فارغتين
 //           كل حرف في str1 → ضعه في arr1
 //           كل حرف في str2 → ضعه في arr2
 // 3-  نمر على كل حرف في arr1
 //          نضع متغير found = false لكل حرف
 //           ابحث عن نفس الحرف في arr2
 // 4-  التحقق من وجود الحرف في arr2
 //             إذا وجدت الحرف 
 //            ضع found = true
 //      اجعل الحرف في arr2 null 
 //      لمنع استخدامه مرة ثانية
 //     اكسر الحلقة الداخلية (break)
 // 5-  نتأكد من وجود الحرف
 //          إذا لم يتم العثور على الحرف (found = false) 
 //            نرجع false
 //          هذا يعني أن السلسلتين ليستا متجانستين
 // 6-  إرجاع النتيجة النهائية
 //          إذا انتهت كل الحروف ولم نجد مشاكل 
 //            نرجع true


function areAnagrams(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }
    
    
    let arr1 = [];
    let arr2 = [];
    for (let i = 0; i < str1.length; i++) {
        arr1[i] = str1[i];
        arr2[i] = str2[i];
    }
    
    
    for (let i = 0; i < arr1.length; i++) {
        let found = false; 
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true;
                arr2[j] = null; 
                break;
            }
        }
        
        if (!found) {
            return false;
        }
    }
    
    return true;
}


const input1a = "listen";
const input1b = "silent";
console.log(" Anagram?", areAnagrams(input1a, input1b)); 

const input2a = "hello";
const input2b = "world";
console.log("Anagram?", areAnagrams(input2a, input2b));

















// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
//-------------------------------

// 1-  ننشئ مصفوفة جديدة لتخزين المصفوفات الصغيرة
 //             ولتكن chunked
// 2-  حدد متغير و ليكن start
 //     ليكون مؤشر بداية كل قسم 
// 3-  المرور على المصفوفة الأصلية
// 4-  لكل قسم
 //     ننشئ مصفوفة فرعية 
 //       subArray فارغة
 //  نضف العناصر للمصفوفة الفرعية حتى نصل للحجم المطلوب أو نهاية المصفوفة اي
 //      أضف إلى subArray
 //        عناصر من arr
 //      ابتداءً من start 
 //     حتى نهاية المصفوفة
// 5-  إضافة المصفوفة الفرعية إلى المصفوفة النهائية اي آضف
 //         subArray إلى chunked
// 6-  نحدث المؤشر للبدء من العنصر التالي بعد القسم الحالي آي
 //          زد start 
 //        بمقدار size 
 //      للانتقال للقسم التالي
// 7-  إعادة المصفوفة النهائية

function chunkArray(arr, size) {
    let chunked = [];
    
    let start = 0;
    
    while (start < arr.length) {
        
        let subArray = [];
        
        for (let i = start; i < start + size && i < arr.length; i++) {
            subArray[subArray.length] = arr[i];
        }
        
        chunked[chunked.length] = subArray;
        
        start = start + size;
    }
    
    return chunked;
}

const inputArray1 = [1, 2, 3, 4, 5, 6, 7];
const chunkSize = 3;

const result = chunkArray(inputArray1, chunkSize);
console.log("المصفوفة الأصلية:", inputArray1);
console.log("المصفوفة بعد التقسيم إلى مجموعات حجم ${chunkSize}:", result);


















// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
//-------------------------------

// نريد أن نبحث داخل المصفوفة عن رقمين إذا جمعناهما يعطونا الهدف
// 1- نبدأ من أول رقم في المصفوفة
 // نختار الرقم الأول ونفترض أنه قد يكون جزء من الزوج المطلوب

// 2-  نختار العنصر الثاني نقارن الرقم الأول مع كل رقم يأتي بعده واحدًا واحدًا
    // نبدأ من i + 1 لضمان عدم تكرار نفس الزوج أو مقارنة الرقم مع نفسه

// 3-  نفحص مجموع الرقمين

// 4-  إذا كان المجموع يساوي الهدف  نرجع الزوج مباشرة
 //    لأن المطلوب هو أول زوج نعثر عليه فقط، وليس كل الأزواج 

// 5-  إذا انتهت كل المقارنات ولم نجد أي زوج  نرجع مصفوفة فارغة
 //     لأن هذا يعني أنه لا يوجد أي زوج يحقق الهدف


function findPairForSum(arr, target) {
    
    for (let i = 0; i < arr.length; i++) {
        const firstNum = arr[i];
        
        for (let j = i + 1; j < arr.length; j++) {
            const secondNum = arr[j];
            
            if (firstNum + secondNum === target) {
                return [firstNum, secondNum];
            }
        }
    }
    
    return []; 
}

const inputArray2 = [10, 5, 2, 7, 8, 3];
const targetValue = 10;


const resultPair = findPairForSum(inputArray2, targetValue);

console.log("المصفوفة:", inputArray2);
console.log("الهدف:", targetValue);
console.log("أول زوج مجموعهما يساوي الهدف:", resultPair);











// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]
//-------------------------------

//   نريد أن نأخذ العناصر من اليسار ونضعهم في النهاية… ونكرر هذا 
//       n مرات
// 1-  نآخذ المصفوفة الأصلية والعدد 
  //      n
// 2-  ننسخ المصفوفة في مصفوفة جديدة حتى لا نغير الأصلية
// 3-  نكرر العملية 
  //        n مرات
  //      نآخذ أول عنصر من المصفوفة ونضعه في متغير (نخبيه مؤقتًا)
  //      نحرك كل العناصر خطوة واحدة لليسار
  //            العنصر الثاني يصير بدل الأول
  //    العنصر الثالث يصير بدل الثاني وهكذا
// 4-  ضع العنصر الذي خبّيناه في آخر المصفوفة
// 5-  بعد ما خلّصنا التكرار نرجّع المصفوفة


function rotateLeft(arr, n) {
    let result = [];
    
    for (let i = 0; i < arr.length; i++) {
        result[i] = arr[i];
    }
    
    for (let r = 0; r < n; r++) {
        const firstElement = result[0];
        
        for (let i = 0; i < result.length - 1; i++) {
            result[i] = result[i + 1];
        }
        
        result[result.length - 1] = firstElement;
    }
    
    return result;
}

const inputArray3 = [1, 2, 3, 4, 5];
const rotateBy = 2;

const outputArray3 = rotateLeft(inputArray3, rotateBy);

console.log("المصفوفة الأصلية:", inputArray3);
console.log("عدد الحركات لليسار:", rotateBy);
console.log("النتيجة:", outputArray3);









// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
//-------------------------------

// 1-  ننشئ مصفوفة فارغة لتخزين العناصر المشتركة
// 2-  نبدأ بمراجعة كل عنصر من المصفوفة الأولى
// 3-  لكل عنصر
  //    نفحص إذا كان موجودًا في المصفوفة الثانية
  //   نفحص إذا لم يكن موجودًا بالفعل في مصفوفة النتيجة
// 4-  إذا كان موجودًا في الثانية ولم يضاف مسبقًا نضفه إلى مصفوفة النتيجة
// 5-  بعد الانتهاء من كل العناصر، أعد مصفوفة النتيجة


function intersectionSimple(arr1, arr2) {
    let result = [];
    
    for (let i = 0; i < arr1.length; i++) {
        
        let element = arr1[i];
        
        let foundInSecond = false;
        
        for (let j = 0; j < arr2.length; j++) {
            if (element === arr2[j]) {
                foundInSecond = true;
            }
        }
        
        let alreadyInResult = false;
        for (let k = 0; k < result.length; k++) {
            if (element === result[k]) {
                alreadyInResult = true;
            }
        }
        
        if (foundInSecond && !alreadyInResult) {
            result[result.length] = element;
        }
    }
    return result;
}


const array1 = [1, 2, 3, 4];
const array2 = [3, 4, 5, 6];

const intersectionResult = intersectionSimple(array1, array2);

console.log ("المصفوفة الأولى:" , array1);
console.log("المصفوفة الثانية:" ,array2);
console.log("العناصر المشتركة:" , intersectionResult);








// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }
//-------------------------------

// 1-  تهيئة جدول التكرار
  //    أنشئ كائن فارغ frequencyMap
  //   ليخزن المحارف وعدد مرات ظهورها
// 2-  المرور على كل حرف في السلسلة
  //   استخدم حلقة for 
  //   لتكرار كل حرف في النص
// 3-  التحقق من وجود الحرف في جدول التكرار
  //   إذا كان الحرف موجودًا كمفتاح في 
  //   frequencyMap (char in frequencyMap)
  //   زد قيمة هذا المفتاح بمقدار 1
  //   إذا لم يكن موجودًا
  //   أضف الحرف كمفتاح جديد للقيم 1
// 4-  إعادة جدول التكرار بعد اكتمال المرور على جميع الحروف
  //   الكائن الآن يحتوي كل حرف وعدد مرات ظهوره

function countCharFrequency(str) {
    
    let frequencyMap = {};
    
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        
        if (char in frequencyMap) {
            
            frequencyMap[char] = frequencyMap[char] + 1;
        }
        else {
            frequencyMap[char] = 1;
        }
    }
    
    return frequencyMap;
}
const inputString1 = "hello";
const result1 = countCharFrequency(inputString1);


console.log("السلسلة المدخلة: ", inputString1);
console.log("خريطة تكرار المحارف:");


console.log(result1); 











// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]
//-------------------------------

// 1-  ننشئ مصفوفة لنخزن جميع العناصر النهائية وليكن اسمها 
  //         result

// 2-  نمر على كل عنصر داخل المصفوفة الأصلية باستخدام حلقة 
  //           for

// 3-  نفحص العنصر: هل هو مصفوفة؟
  //       نتحقق إذا كان:
  //         نوعه object
  //       وله خاصية length
  //         إذاً هو مصفوفة

// 4-  إذا كان العنصر مصفوفة:
 //•   استدعِ نفس الدالة عليها:
 //•      هذه اسمها 
 //   Recursion (الاستدعاء الذاتي)
 //• هذا سيعيد لنا مصفوفة فارغة من الداخل
 //•       ثم  دمج عناصرها داخل 
  //              result 
  //         باستخدام حلقة ثانية

// 5-   إذا كان العنصر ليس مصفوفة
 //•         أضفه مباشرة داخل 
 //              result

// 6-   بعد انتهاء الحلقة بالكامل
 //•           أرجع المصفوفة         
 //               result.


function flattenArray(arr) {
    var result = [];
    
    for (var i = 0; i < arr.length; i++) {
        
        var element = arr[i];
        var isArray = false;
        
        if (typeof element === "object" && element !== null) {
            
            if (typeof element.length === "number") {
                isArray = true;
            }
        }
        
        if (isArray) {
            
            var flatInner = flattenArray(element); 
            
            for (var j = 0; j < flatInner.length; j++) {
                result[result.length] = flatInner[j];
            }
        } 
        else {
            
            result[result.length] = element;
        }
    }
    
    return result;
}



var input8 = [1, [2, 3], [4, [5, 6]]];
console.log(input8);
console.log(flattenArray(input8));


var input9 = [1, [2, [3, [4, [5]]]]];
console.log(input9);
console.log(flattenArray(input9));


var input10 = [10, 20, 30];
console.log(input10);
console.log(flattenArray(input10));


var input11 = [];
console.log(input11);
console.log(flattenArray(input11));


var input12 = ["a", ["b", ["c", 1, 2]]];
console.log(input12);
console.log(flattenArray(input12));















// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"
//-------------------------------

// 1-  إنشاء مصفوفة words لتخزين الكلمات
// 2-  المرور على كل حرف في الجملة
  //• إذا كان حرف مسافة يعني الكلمة انتهت  أضفها إلى المصفوفة
  //• إذا كان حرف عادي أضفه إلى الكلمة الحالية
// 3-  بعد الحلقة أضف أي كلمة متبقية لم تنته بمسافة
// 4-  ابحث في مصفوفة words 
  //   عن الكلمة التي طولها أكبر من أي كلمة سابقة
// 5-  أعد هذه الكلمة كأطول كلمة


function findLongestWord(sentence) {
    let words = [];
    let currentWord = "";
    
    for (let i = 0; i < sentence.length; i++) {
        const char = sentence[i];
        
        if (char === " ") {
            if (currentWord !== "") {

                words[words.length] = currentWord;
                currentWord = "";
            }
        } 
        else {
            currentWord = currentWord + char;
        }
    }
    
    if (currentWord !== "") {
        words[words.length] = currentWord;
    }
    
    let longestWord = "";
    
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longestWord.length) {
            longestWord = words[i];
        }
    }
    
    return longestWord;
}


const inputSentence = "The quick brown fox jumped over the lazy dog";
const longest = findLongestWord(inputSentence);

console.log("الجملة: " ,inputSentence);
console.log("أطول كلمة:" , longest);









// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'
//-------------------------------

// 1-  تهيئة المتغيرات
  //.       أنشئ كائن 
  //     elementCounts = {} 
  //    لتخزين تكرار كل عنصر
  //•     المفتاح (key) 
  //     هو العنصر نفسه 
  //•    القيمة (value) 
  //    هي عدد مرات ظهوره
  //•   أنشئ متغير maxCount = 0 
  //   لتخزين أكبر عدد مرات تكرار وجدناه حتى الآن
  //•  أنشئ متغير mostFrequentElement = null 
  //      لتخزين العنصر الأكثر تكرارًا

// 2-  التكرار على جميع عناصر المصفوفة
  //•       لكل عنصر 
  //     element = arr[i] 
  //        في المصفوفة
  //•  تحديث عداد العنصر في الكائن
  //•        إذا كان 
  //     elementCounts[element]
  //      غير معرف، اضبطه على 1
  //   إذا كان معرفًا مسبقًا زد قيمته بمقدار 1
  //•     تحديث العنصر الأكثر تكرارًا
  //•      إذا كانت القيمة الحالية 
  //        elementCounts[element]
  //            أكبر من 
  //            maxCount
  //               اجعل 
  //      maxCount = elementCounts[element]
  //               واجعل 
  //      mostFrequentElement = element

 // 3-  إرجاع النتيجة
  //•  بعد انتهاء جميع العناصرأرجع 
  //      mostFrequentElement



function findMostFrequentElement(arr) {
    const elementCounts = {};
    
    let maxCount = 0;
    
    let mostFrequentElement = null;
    
    for (let i = 0; i < arr.length; i++) {
        const element = arr[i];
        
        if (elementCounts[element] === undefined) {
            elementCounts[element] = 1;
        } 
        else {
            elementCounts[element] = elementCounts[element] + 1;
        }
        
        const currentCount = elementCounts[element];
        
        if (currentCount > maxCount) {
            maxCount = currentCount;
            mostFrequentElement = element;
        }
    }
    
    return mostFrequentElement;
}

const array4 = [1, 2, 3, 2, 2, 4, 5, 2];
const result4 = findMostFrequentElement(array4);
console.log(array4);
console.log( result4); 

const array5 = ['a', 'b', 'c', 'a', 'b', 'a'];
const result5 = findMostFrequentElement(array5);
console.log(array5);
console.log(result5);

const array6 = [10, 20, 30, 40];
const result6 = findMostFrequentElement(array6);
console.log(array6);
console.log(result6); 







// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)
//-------------------------------

// نفكر في المصفوفة كصف من الأشخاص
// في كل مرور، إذا كان شخص أكبر من الذي أمامه نبدلهما
// نكرر المرور حتى يصبح كل شخص في المكان الصحيح
// 1-  تهيئة المتغيرات
  //    n = peopleArray.length 
  //    عدد العناصر في المصفوفة
  //    swapped = true 
  //    لتتبع ما إذا حدث أي تبديل في المرور الحالي


// 2-  حلقة التكرار الرئيسية (do-while):
  //•    كرر المرور على المصفوفة طالما 
  //           swapped = true
  //•        في بداية كل مرور ضع 
  //           swapped = false 
  //      افتراضًا أنه لن يحدث تبديل


// 3-  حلقة المرور الداخلي (for):
  //•   ابدأ من i = 0 إلى n - 2 
  //    (لأننا سنقارن كل عنصر مع التالي)
  //•   لكل زوج من العناصر المتجاورة 
  //    peopleArray[i] و peopleArray[i + 1]:
  // 3-1     نقارن العمرين
  //•           إذا كان 
  //    peopleArray[i].age > peopleArray[i + 1].age 
  //           ترتيب خاطئ
  // 3-2 التبديل (Swap):
  //•   خزّن peopleArray[i] 
  //       مؤقتًا في temp
  //•     ضع العنصر الأصغر 
  //    (peopleArray[i + 1])
  //  في مكان العنصر الحالي (i)
  //•   ضع العنصر الأكبر المخزن مؤقتًا في مكان 
  //           i + 1
  //•           عين 
  //       swapped = true 
  //  لتأكيد أن هناك تبديل حدث في هذا المرور


// 4- التحقق بعد المرور الداخلي
  //•   إذا لم يحدث أي تبديل 
  //     (swapped = false) 
  //  المصفوفة أصبحت مرتبة بالكامل آي 
  //       الخروج من do-while
  //•        إذا حدث تبديل 
  //  كرر المرور مرة أخرى على العناصر غير المرتبة بالكامل


// 5-  إرجاع المصفوفة المرتبة 
  // •  بعد انتهاء جميع التكرارات أعد 
  //           peopleArray
  //           المرتبة حسب 
  //          age تصاعديًا


function sortArrayOfObjectsByAge(peopleArray) {
    
    const n = peopleArray.length;
    
    let swapped;
    
    do {
        
        swapped = false; 
        
        for (let i = 0; i < n - 1; i++) {
            
            if (peopleArray[i].age > peopleArray[i + 1].age) {
                
                const temp = peopleArray[i];
                
                peopleArray[i] = peopleArray[i + 1];
                
                peopleArray[i + 1] = temp;
                
                swapped = true;
            }
        }
    } 
    
    while (swapped);
    
    return peopleArray;
}


const inputPeople = [
    { name: "Alice", age: 30 }, 
    { name: "Bob", age: 25 }, 
    { name: "Charlie", age: 35 },
    { name: "David", age: 25 }, 
    { name: "Eve", age: 42 }
];

const sortedPeople = sortArrayOfObjectsByAge(inputPeople);

console.log(sortedPeople);










// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)
//-------------------------------

// 1-  نمر على كل حرف في السلسلة
  //     نجعل هذا الحرف عبارة عن 
  //         str[i]متغير 
  //       نستخدم حلقة for 
  //    تمر على كل حرف في السلسلة

// 2-   لتخزين عدد مرات ظهور الحرف الحالي نضع
  //     count = 0 

// 3-   احسب كم مرة يظهر هذا الحرف في السلسلة
  // نستخدم حلقة داخلية للمقارنة مع كل حرف آخر
  //       حلقة داخلية for 
  //   تمر على كل الحروف وتقارن
  //         إذا كان 
  //    str[i] === str[j] 
  //        زد count

// 4-  بعد انتهاء الحلقة الداخلية
  //     إذا count === 1 
  //    هذا هو أول حرف غير مكرر 
  //    أعده فورًا

// 5-   إذا انتهت جميع الحروف ولم نجد حرف غير مكرر
  //            أعد null



function firstNonRepeatingChar(str) {
    
    for (var i = 0; i < str.length; i++) {
        var count = 0; 
        
        for (var j = 0; j < str.length; j++) {
            
            if (str[i] === str[j]) {
                
                count++;
            }
        }
        
        if (count === 1) {
            return str[i];
        }
    }
    
    return null;
}


var test1 = "swiss";
console.log(test1);
console.log(firstNonRepeatingChar(test1)); 

var test2 = "aabbcc";
console.log(test2);
console.log(firstNonRepeatingChar(test2)); 

var test3 = "teeter";
console.log(test3);
console.log( firstNonRepeatingChar(test3)); 

var test4 = "a";
console.log(test4);
console.log(firstNonRepeatingChar(test4)); 

var test5 = "abcabcde";
console.log(test5);
console.log( firstNonRepeatingChar(test5)); 







// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]
//-------------------------------

//  نريد إرجاع العناصر الموجودة في إحدى المصفوفتين فقط (وليست في كلتيهما)
// 1- نمر على عناصر المصفوفة الأولى ونضف الغير موجودين في الثانية
  //             عناصر arr1
  //       غير الموجودة في arr2
  //1.         خذ كل عنصر من 
  //              arr1
  //2.         ابحث عنه داخل 
  //              arr2 
  //           باستخدام حلقة
  //3.         إذا لم تجده في 
  //              arr2 
  //       أضفه إلى مصفوفة النتائج

// 2- نمر على عناصر الثانية ونضف الغير موجودين في الأولى
  //           عناصر arr2
  //      غير الموجودة في arr1
  //1.       خذ كل عنصر من 
  //              arr2
  //2.        ابحث عنه داخل 
  //              arr1
  //          باستخدام حلقة
  //3.        إذا لم تجده في 
  //              arr1 
  //      أضفه إلى مصفوفة النتائج

// 3-  بعد الانتهاء من الجزأين أرجع مصفوفة النتائج
  //      الناتج = الفرق المتماثل



function symmetricDifference(arr1, arr2) {
    var result = [];
    
    for (var i = 0; i < arr1.length; i++) {
        var found = false;
        
        for (var j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true;
            }
        }
        
        if (found === false) {
            result[result.length] = arr1[i];
        }
    }

    
    for (var k = 0; k < arr2.length; k++) {
        var foundInArr1 = false;

        for (var m = 0; m < arr1.length; m++) {
            if (arr2[k] === arr1[m]) {
                foundInArr1 = true;
            }
        }

        if (foundInArr1 === false) {
            result[result.length] = arr2[k];
        }
    }
    return result;
}


var a1 = [1, 2, 3];
var a2 = [3, 4, 5];
console.log(a1, a2);
console.log(symmetricDifference(a1, a2)); 


var b1 = [10, 20];
var b2 = [30, 40];
console.log(symmetricDifference(b1, b2)); 


var c1 = [1, 1, 1];
var c2 = [1, 1, 1];
console.log(symmetricDifference(c1, c2)); 


var d1 = [];
var d2 = [7, 8, 9];
console.log(symmetricDifference(d1, d2)); 
