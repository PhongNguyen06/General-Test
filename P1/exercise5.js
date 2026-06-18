function filterLargeNumbers(numbers, threshold) {
    let newNumbers = [];
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > threshold) {
            newNumbers.push(numbers[i]);
        }
    }
    console.log(newNumbers);
}
filterLargeNumbers([100, 200, 300], 150);