function calculaDeterminantesarrus(matriz) {
    let determinante = 0
    //o primeiro loop percorre as 3 colunas iniciais (pontos de partida)
    for(let j = 0; j < 3; j++) {
        let prodPrincipal = 1
        let prodSecundario = 1
    }

    //O segundo for percorre as linhas para multiplicar os elementos
    for(let i = 0; i < 3; i++) {
        //Diagonal principal direita(direita(j:i))
        //O 3% faz um "wrap around" para as colunas virtuais
        prodPrincipal *= matriz[i][(j+i)%3]
    }
}