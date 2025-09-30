function calcValor(){
    let valor15min = document.getElementById("valor15min").value;
    let tempoUso = document.getElementById("tempoUso").value;
    let textValor = document.getElementById("textResultado");
    
    let valorTotal = valor15min * Math.round(tempoUso / 15);

    textValor.innerHTML = `Valor a Pagar R$:${valorTotal.toFixed(2)}`;
}