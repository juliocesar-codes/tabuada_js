'use stratic'

const botaoCalcular = document.getElementById('botaoCalcular')
const numero = document.getElementById('numero')
const areaResultado = document.getElementById('resultado');


botaoCalcular.addEventListener('click',
    function extrairNumero(){
    const valor = numero.value;
    areaResultado.textContent = '';
    let i = 0;
    while(i <= 10){
        let resultado = valor * i
        const novoParagrafo = document.createElement('p');
        novoParagrafo.textContent = `${i} * ${valor} = ${resultado}`;
        const elementoResultado = document.getElementById('resultado');
        elementoResultado.appendChild(novoParagrafo);
        i++;
    }
});



    
