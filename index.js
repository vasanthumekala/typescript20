"use strict";
function fibonacciSeries(count) {
    const series = [];
    for (let i = 0; i < count; i++) {
        if (i < 2) {
            series.push(i);
        }
        else {
            series.push(series[i - 1] + series[i - 2]);
        }
    }
    return series;
}
const count = 10;
const result = fibonacciSeries(count);
console.log(`Fibonacci series (${count} numbers):`, result);
