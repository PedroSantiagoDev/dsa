function findSmallestIndex(arr: number[]): number {
  let smallest = arr[0];
  let smallestIndex = 0;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
      smallestIndex = i;
    }
  }

  return smallestIndex;
}

function selectionSort(arr: number[]): number[] {
  const copy = arr.slice();
  const sorted: number[] = [];
  const length = copy.length;

  for (let i = 0; i < length; i++) {
    const smallestIndex = findSmallestIndex(copy);
    sorted.push(copy.splice(smallestIndex, 1)[0]);
  }

  return sorted;
}

const numbers = [5, 3, 6, 2, 10];
console.log(selectionSort(numbers));
console.log(numbers);
