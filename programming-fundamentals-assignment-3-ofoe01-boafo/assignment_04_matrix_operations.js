// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 4
// =============================================================================
//
// TASK: Matrix Operations
//
// Write a JavaScript program that performs three operations on matrices
// (2D arrays), each implemented in its own function.
//
// In JavaScript, a matrix is represented as an array of arrays:
//   let matrix = [[1, 2, 3], [4, 5, 6]];   // 2 rows, 3 columns
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_04_matrix_operations.js
//
// -----------------------------------------------------------------------------
// PART A — Transpose a Matrix
// -----------------------------------------------------------------------------
// - Read an M x N matrix from the user.
// - Compute and display its transpose (rows become columns, columns become rows).
//
// Example (2 x 3 input):
//
//   Original Matrix:      Transposed Matrix:
//   1  2  3               1  4
//   4  5  6               2  5
//                         3  6
//
// -----------------------------------------------------------------------------
// PART B — Add Two Matrices
// -----------------------------------------------------------------------------
// - Read two matrices of exactly the same size (M x N).
// - Compute their element-wise sum and display the result.
//
// -----------------------------------------------------------------------------
// PART C — Multiply Two Matrices
// -----------------------------------------------------------------------------
// - Read matrix A of size M x N and matrix B of size N x P.
//   (Number of COLUMNS in A must equal number of ROWS in B.)
// - Compute and display the matrix product A x B (result is M x P).
//
// -----------------------------------------------------------------------------
// EXPECTED INPUT FORMAT
// -----------------------------------------------------------------------------
// When entering a row, the user types all values on one line separated by spaces:
//
//   Enter number of rows: 2
//   Enter number of columns: 3
//   Enter row 1: 1 2 3
//   Enter row 2: 4 5 6
//
// Hint: Use row.split(' ').map(Number) to convert a line of text into an array
// of numbers.
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Use nested loops for all operations (no external libraries).
// - Each operation must be in its own function (see scaffold below).
// - Display each matrix in a neat, aligned grid format.
// - Tip: Complete Part A first, then Parts B and C.
//

// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================


//                        SOLUTION
const readlineSync = require('readline-sync');

function displayMatrix(matrix) {
    for (let i = 0; i < matrix.length; i++) {
        console.log(matrix[i].join("   "));
    }
}


function readMatrix(rows, cols) {
    let matrix = [];
    for (let i = 0; i < rows; i++) {
        let rowInput = readlineSync.question(`Enter row ${i + 1}: `);
        let row = rowInput.split(' ').map(Number);
        if (row.length !== cols) {
            console.log("Error: Row must have exactly " + cols + " numbers.");
            return null;
        }
        matrix.push(row);
    }
    return matrix;
}

// Part A
function transposeMatrix(matrix) {
    let rows = matrix.length;
    let cols = matrix[0].length;
    let transpose = [];
    for (let i = 0; i < cols; i++) {
        let newRow = [];
        for (let j = 0; j < rows; j++) {
            newRow.push(matrix[j][i]);
        }
        transpose.push(newRow);
    }
    return transpose;
}

// Part B
function addMatrices(A, B) {
    let rows = A.length;
    let cols = A[0].length;
    let result = [];
    for (let i = 0; i < rows; i++) {
        let newRow = [];
        for (let j = 0; j < cols; j++) {
            newRow.push(A[i][j] + B[i][j]);
        }
        result.push(newRow);
    }
    return result;
}

// Part C
function multiplyMatrices(A, B) {
    let rowsA = A.length;
    let colsA = A[0].length;
    let rowsB = B.length;
    let colsB = B[0].length;

    if (colsA !== rowsB) {
        console.log("Error: Number of columns in A must be equal to the number of rows in B.");
        return null;
    }

    let result = [];
    for (let i = 0; i < rowsA; i++) {
        let newRow = [];
        for (let j = 0; j < colsB; j++) {
            let sum = 0;
            for (let k = 0; k < colsA; k++) {
                sum += A[i][k] * B[k][j];
            }
            newRow.push(sum);
        }
        result.push(newRow);
    }
    return result;
}


function main() {
    console.log("Matrix Operations Program");

    let rows = readlineSync.questionInt("Enter number of rows: ");
    let cols = readlineSync.questionInt("Enter number of columns: ");
    let matrix = readMatrix(rows, cols);
    if (matrix) {
        console.log("\nOriginal Matrix:");
        displayMatrix(matrix);
        let transposed = transposeMatrix(matrix);
        console.log("\nTransposed Matrix:");
        displayMatrix(transposed);
    }

    console.log("\nMatrix Addition:");
    let rowsAdd = readlineSync.questionInt("Enter number of rows: ");
    let colsAdd = readlineSync.questionInt("Enter number of columns: ");
    console.log("Matrix A:");
    let A = readMatrix(rowsAdd, colsAdd);
    console.log("Matrix B:");
    let B = readMatrix(rowsAdd, colsAdd);
    if (A && B) {
        let sum = addMatrices(A, B);
        console.log("\nResult of A + B:");
        displayMatrix(sum);
    }

    console.log("\nMatrix Multiplication:");
    let rowsA = readlineSync.questionInt("Enter rows for Matrix A: ");
    let colsA = readlineSync.questionInt("Enter columns for Matrix A: ");
    console.log("Matrix A:");
    let matA = readMatrix(rowsA, colsA);

    let rowsB = readlineSync.questionInt("Enter rows for Matrix B: ");
    let colsB = readlineSync.questionInt("Enter columns for Matrix B: ");
    console.log("Matrix B:");
    let matB = readMatrix(rowsB, colsB);

    if (matA && matB) {
        let product = multiplyMatrices(matA, matB);
        if (product) {
            console.log("\nResult of A x B:");
            displayMatrix(product);
        }
    }
}

main();
