function Calcular() {
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);
  const operacion = document.getElementById('operacion').value;
  let resultado;
  if (isNaN(num1) || isNaN(num2)) 
  {
    resultado = 'Por favor, ingresa los dos números.';
  }else 
  {
    if(operacion === '+') { 
        resultado = num1 + num2;
    }else if(operacion === '-'){
        resultado = num1 - num2;
    }else if(operacion === '*'){
        resultado = num1 * num2;
    }else if(operacion === '/')
    {
        if (num2 === 0) {
          resultado = 'Error: No se puede dividir por cero.';
        } else {
          resultado = num1 / num2;
        }
    }
    else{
      resultado = 'Operación no válida.';
    }
    }
    const res = document.getElementById('resultado');
    res.innerHTML = resultado;
}