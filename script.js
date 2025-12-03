const numbers = [45, 67, 89, 12, 56, 90, 33, 48];

function loadData() {
    // reset content
    arrayElements.innerHTML = ``;

    // map() to print array values
    numbers.map(ele => {
        arrayElements.innerHTML += `${ele}, `;
    });
}

function calculate() {

    // SUM
    let sum = numbers.reduce((sum, ele) => sum + ele);

    // MAX
    let max = numbers.reduce((max, ele) => (ele > max ? ele : max));

    // MIN
    let min = numbers.reduce((min, ele) => (ele < min ? ele : min));

    // AVERAGE
    let avg = (sum / numbers.length).toFixed(2);

    // COUNT
    let count = numbers.length;

    // Object results for table
    let result = [
        { op: "Sum", res: sum },
        { op: "Maximum", res: max },
        { op: "Minimum", res: min },
        { op: "Average", res: avg },
        { op: "Count", res: count }
    ];

    // Clear the table
    tableRows.innerHTML = ``;

    // Print results in tablerows
    result.map(row => {
        tableRows.innerHTML += `
            <tr>
                <td>${row.op}</td>
                <td>${row.res}</td>
            </tr>
        `;
    });
}
