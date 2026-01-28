// const arrNum = [1, 2, 3, 4, 5];

// arrNum.forEach((num) => console.log(num * 2));

// const newMapArr = arrNum.map((num) => num + 10);
// console.log(newMapArr);

// console.log(arrNum.reduce((acc, num) => acc + num, 0));

// console.log(arrNum.filter((num) => num % 2 === 0));

// console.log(arrNum.some((num) => num > 4));

// console.log(arrNum.every((num) => num < 10));

// const users = [
//     { name: 'Alice', age: 25 },
//     { name: 'Bob', age: 30 },
//     { name: 'Charlie', age: 20 },
// ];

// console.log(users.find((el) => el.age > 25));
// console.log(users.findIndex((el) => el.name === 'Charlie'));
// console.log(arrNum.includes(3));

const worlds = ['Hello', 'world'];

console.log(worlds.join(' '));

function deepCopy(value) {
    // если не объект или null — возвращаем как есть
    if (value === null || typeof value !== 'object') {
        return value;
    }

    // если массив
    if (Array.isArray(value)) {
        return value.map((item) => deepCopy(item));
    }

    // если объект
    const result = {};
    for (const key in value) {
        result[key] = deepCopy(value[key]);
    }

    return result;
}

const original = {
    name: 'Alice',
    skills: ['JS', 'React'],
    address: { city: 'Moscow' },
};

const copy = deepCopy(original);

copy.address.city = 'SPB';
copy.skills.push('TS');

console.log(original.address.city); // "Moscow"
console.log(original.skills); // ["JS", "React"]

function intersection(arr1, arr2) {
    const set1 = new Set(arr1);
    const set2 = new Set(arr2);

    let res = [];

    for (let num of set2) {
        if (set1.has(num)) {
            res.push(num);
        }
    }

    return res;
}

intersection([1, 1, 2, 2, 2, 3, 4, 5], [2, 2]); //[2]

function reverseStr(s, k) {
    const num2k = k * 2;
    let iterator = 0;
    let res = '';

    while (iterator < s.length) {
        let otrezok = s.slice(iterator, iterator + num2k);

        if (otrezok.length >= num2k) {
            res += otrezok
                .slice(0, otrezok.length / 2)
                .split('')
                .reverse()
                .join('');
            res += otrezok.slice(otrezok.length / 2);
            iterator += num2k;
            continue;
        }

        if (otrezok.length <= num2k && otrezok.length >= k) {
            res += otrezok.slice(0, k).split('').reverse().join('');
            res += otrezok.slice(k);
            iterator += num2k;
            continue;
        }

        if (otrezok.length < k) {
            res += otrezok.split('').reverse().join('');
            iterator += num2k;
            continue;
        }
    }

    return res;
}

reverseStr('abcdefg', 2); // "bacdfeg"

// function reverseStrBest(s, k) {
//     const arr = s.split('');

//     for (let i = 0; i < arr.length; i += 2 * k) {
//       let left = i;
//       let right = Math.min(i + k - 1, arr.length - 1);

//       while (left < right) {
//         [arr[left], arr[right]] = [arr[right], arr[left]];
//         left++;
//         right--;
//       }
//     }

//     return arr.join('');
//   }
