/**** Escreva o código abaixo 👇******/

function somar(a,b){
  soma = a + b;
  return soma;
}

function multiplicar(a,b){
  multiplica = a * b;
  return multiplica;
}

function subtrair(a,b){
  subtrai = a - b;
  return subtrai;
}

function dividir(a,b){
  divisao = a/b;
  
  if (b === 0){
    throw new Error ("Erro: divisão por zero");
  }
  return divisao;
}

function calcularMedia(nota1,nota2,nota3,nota4){
  soma = nota1 + nota2 + nota3 + nota4;
  notas = 4;
  return dividir(soma,notas);
}


function elevarPotencia(a,b){
  elevar = Math.pow(a,b);
  return elevar;
}

function calcularAreaRetangulo(largura,altura){
  return multiplicar(largura,altura);
}

function verificarParOuImpar(numero){
  if (numero % 2 == 0){
    imparOuPar = "par";
    return imparOuPar;
  } else {
    imparOuPar = "ímpar";
    return imparOuPar;
  }
}

function calcularRaizQuadrada(numero){
    raizQuadrada = Math.sqrt(numero);
    return raizQuadrada;
}

function calcularHipotenusa(cateto1,cateto2){
  lado1 = elevarPotencia(cateto1,2);
  lado2 = elevarPotencia(cateto2,2);
  somaLados = somar(lado1,lado2);
  hipotenusa = calcularRaizQuadrada(somaLados);
  return hipotenusa;
}

/**** Escreva o código acima ☝️******/

//Não altere as linhas abaixo
module.exports = {
  somar,
  multiplicar,
  subtrair,
  dividir,
  calcularMedia,
  elevarPotencia,
  calcularAreaRetangulo,
  verificarParOuImpar,
  calcularRaizQuadrada,
  calcularHipotenusa,
};
