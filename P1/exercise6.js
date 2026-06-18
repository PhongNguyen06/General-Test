function findMax(numbers) {
    let max = -Infinity;
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }
    console.log(max);
}
findMax([1, 2, 3, 6]);