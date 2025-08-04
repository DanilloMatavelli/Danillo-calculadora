document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    // div que contem todos os botões da caluladora 
    const keys = document.querySelector('.calculator__keys');
    const realTimeClock = document.getElementById('real-time-clock');

    let valor1 = '';
    let operador = '';
    let valor2 = '';
    let result = '';
    // memorizar o tipo da última tecla pressionada na calculadora.
    let keybutton = '';


    function updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');

        realTimeClock.textContent = `${hours}:${minutes}`;
    }


    updateClock();


    setInterval(updateClock, 1000);

    // Delegando um evento para todos os botões.

    // keys, todas as teclas
    //  escutar eventos
    keys.addEventListener('click', e => {
        if (!e.target.matches('button')) return;

        const key = e.target;
        const action = key.dataset.action; // ação (add, sqrt, etc)
        const keyContent = key.textContent; // texto no botão (1, 2, +, etc)
        const numeroAtual = display.textContent; // número atualmente no visor

        if (!action) {

            if (numeroAtual === '0' || keybutton === 'operador' || keybutton === 'calculate') {
                display.textContent = keyContent;
            } else {
                display.textContent = numeroAtual + keyContent;
            }
            keybutton = 'number';
        }


        if (action === 'add' || action === 'subtract' || action === 'multiply' || action === 'divide') {
            valor1 = numeroAtual;
            operador = action;
            keybutton = 'operador';
        }

        if (action === 'clear') {
            display.textContent = '0';
            valor1 = '';
            operador = '';
            valor2 = '';
            result = '';
            keybutton = 'clear';
        }

        if (action === 'calculate') {
            valor2 = numeroAtual;
            if (valor1 && operador && valor2) {
                result = calculate(valor1, operador, valor2);
                display.textContent = result;
            }
            valor1 = '';
            operador = '';
            keybutton = 'calculate';
        }

        if (action === 'power') {
            valor1 = numeroAtual;
            display.textContent = parseFloat(valor1) * parseFloat(valor1);
            keybutton = 'power';
        }

        if (action === 'sqrt') {
            valor1 = numeroAtual;
            display.textContent = Math.sqrt(parseFloat(valor1));
            keybutton = 'sqrt';
        }

        if (action === 'percentage') {
            valor1 = numeroAtual;
            display.textContent = parseFloat(valor1) / 100;
            keybutton = 'percentage';
        }
    });

    function calculate(n1, operador, n2) {
        let resultado = 0;
        const numero1 = parseFloat(n1);
        const numero2 = parseFloat(n2);

        if (operador === 'add') {
            resultado = numero1 + numero2;
        } else if (operador === 'subtract') {
            resultado = numero1 - numero2;
        } else if (operador === 'multiply') {
            resultado = numero1 * numero2;
        } else if (operador === 'divide') {
            if (numero2 === 0) {
                return "Erro";
            }
            resultado = numero1 / numero2;
        }
        return resultado;
    }
});