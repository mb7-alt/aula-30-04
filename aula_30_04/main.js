/***
 * Calcule o determinante de marizes 2x2 e 2x3
 * @param {number[][][]} matriz
 */

function calcularDeterminantes(matriz) {
    const ordem = matriz.length
    //Matrizes 2x2
    if(ordem === 2) {
        return (matriz[0][0] * matriz[1][1] - matriz[0][1] * matriz[1][0])
    }

    //Matrizes 3x3
    if(ordem === 3) {
        return (matriz[0][0] * matriz[1][1] * matriz[2][2] + matriz[0][2] * matriz[1][0] * matriz[2][1] + matriz[0][1] * matriz[1][2] * matriz[2][0] - matriz[0][2] * matriz[1][1] * matriz[2][0] - matriz[0][0] * matriz[1][2] * matriz[2][1] - matriz[0][1] * matriz[1][0] * matriz[2][2])
    }
}
const m2x2 = [[1,2], [3,4]]
const m3x3 = [[3,7,0], [8,0,9], [-1,4,2]]
console.log(calcularDeterminantes(m2x2))