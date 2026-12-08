function binarySearch(list: number[], target: number): number {
  let low = 0;
  let high = list.length - 1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const guess = list[middle];

    if (guess === target) {
      return middle;
    }

    if (guess > target) {
      high = middle - 1;
    } else {
      low = middle + 1;
    }
  }

  return -1;
}

const myList = [1, 3, 5, 7, 9];

console.log(binarySearch(myList, 3));
console.log(binarySearch(myList, -1));
