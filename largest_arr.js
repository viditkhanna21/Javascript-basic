let size = Number(prompt("Enter array size"));

let arr = [];

for (let i = 0; i < size; i++) {
    arr[i] = Number(prompt("Enter element"));
}

let largest = arr[0];

for (let i = 1; i < size; i++) {
    if (arr[i] > largest) {
        largest = arr[i];
    }
}

console.log("Largest element =", largest);