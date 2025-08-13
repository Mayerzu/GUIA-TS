import { CabeceraPagina } from '../dist/exercises/exercise1.js';
import { Calculadora } from '../dist/exercises/exercise2.js';
import { Cancion } from '../dist/exercises/exercise3.js';
import { Cuenta } from '../dist/exercises/exercise4.js';
import { Empleado } from '../dist/exercises/exercise5.js';

// Variable para almacenar la última operación seleccionada
let ultimaOperacion = 'sumar';

window.showEjercicio = function(num) {
  console.log(`Clic en ejercicio ${num}`);
  document.getElementById('menu').style.display = 'none';
  document.getElementById('ejercicio' + num).style.display = 'block';
};

window.backToMenu = function() {
  console.log('Volviendo al menú');
  document.querySelectorAll('.ejercicio').forEach(el => el.style.display = 'none');
  document.getElementById('menu').style.display = 'block';
};

window.runEjercicio1 = function() {
  console.log('Ejecutando Ejercicio 1');
  const titulo = document.getElementById('titulo1').value;
  const color = document.getElementById('color1').value;
  const fuente = document.getElementById('fuente1').value;
  const alineacion = document.getElementById('alineacion1').value;

  const cabecera = new CabeceraPagina(titulo, color, fuente);
  cabecera.definirAlineacion(alineacion);
  cabecera.imprimirPropiedades();
  const props = cabecera.obtenerPropiedades();
  const html = cabecera.generarHTML();
  document.getElementById('resultado1').innerHTML = `
    ${html}
    <div class="resultado-cuadro">
      <p><strong>Título:</strong> ${props.titulo}</p>
      <p><strong>Color:</strong> ${props.color}</p>
      <p><strong>Fuente:</strong> ${props.fuente}</p>
      <p><strong>Alineación:</strong> ${alineacion}</p>
    </div>
  `;
};

window.runEjercicio2 = function(operacion) {
  console.log(`Ejecutando Ejercicio 2: ${operacion}`);
  ultimaOperacion = operacion; // Guardar la operación seleccionada
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);

  const calc = new Calculadora();
  let resultado = '';
  try {
    switch (operacion) {
      case 'sumar':
        resultado = calc.sumar(num1, num2);
        break;
      case 'restar':
        resultado = calc.restar(num1, num2);
        break;
      case 'multiplicar':
        resultado = calc.multiplicar(num1, num2);
        break;
      case 'dividir':
        resultado = calc.dividir(num1, num2);
        break;
      case 'potencia':
        resultado = calc.potencia(num1, num2);
        break;
      case 'factorial':
        resultado = calc.factorial(num1);
        break;
    }
    document.getElementById('resultado2').innerHTML = `Resultado: ${resultado}`;
  } catch (error) {
    document.getElementById('resultado2').innerHTML = error.message;
  }
};

window.limpiarCalculadora = function() {
  console.log('Limpiando calculadora');
  document.getElementById('num1').value = '';
  document.getElementById('num2').value = '';
  document.getElementById('resultado2').innerHTML = '';
  ultimaOperacion = 'sumar'; // Resetear la operación
};

window.ejecutarIgual = function() {
  console.log(`Ejecutando Igual con operación: ${ultimaOperacion}`);
  window.runEjercicio2(ultimaOperacion); // Reutilizar runEjercicio2 con la última operación
};

window.runEjercicio3 = function() {
  console.log('Ejecutando Ejercicio 3');
  const titulo = document.getElementById('titulo3').value;
  const genero = document.getElementById('genero3').value;
  const autor = document.getElementById('autor3').value;

  const cancion = new Cancion(titulo, genero);
  cancion.setAutor(autor);
  cancion.mostrarDatos();
  document.getElementById('resultado3').innerHTML = `🎵 Título: ${titulo}<br>🎸 Género: ${genero}<br>🎤 Autor: ${cancion.getAutor()}`;
};

window.runEjercicio4 = function() {
  console.log('Ejecutando Ejercicio 4');
  const nombre = document.getElementById('nombre4').value;
  const cantidad = parseFloat(document.getElementById('cantidad4').value);
  const tipo = document.getElementById('tipo4').value;
  const numero = document.getElementById('numero4').value;
  const deposito = parseFloat(document.getElementById('deposito4').value);
  const retiro = parseFloat(document.getElementById('retiro4').value);

  const cuenta = new Cuenta(nombre, cantidad, tipo, numero);
  const depositoMsg = cuenta.depositar(deposito);
  const retiroMsg = cuenta.retirar(retiro);
  cuenta.mostrarDatos();
  document.getElementById('resultado4').innerHTML = `
    <p><strong>Datos de la cuenta:</strong></p>
    <p>Nombre: ${nombre}</p>
    <p>Tipo de cuenta: ${tipo}</p>
    <p>Número de cuenta: ${numero}</p>
    <p>${depositoMsg}</p>
    <p>${retiroMsg}</p>
    <p><strong>Saldo final:</strong> $${cuenta.cantidad}</p>
  `;
};

window.runEjercicio5 = function() {
  console.log('Ejecutando Ejercicio 5');
  const nombre = document.getElementById('nombre5').value;
  const apellido = document.getElementById('apellido5').value;
  const direccion = document.getElementById('direccion5').value;
  const telefono = document.getElementById('telefono5').value;
  const edad = parseInt(document.getElementById('edad5').value);
  const sueldo = parseFloat(document.getElementById('sueldo5').value);
  const nuevoSueldo = parseFloat(document.getElementById('nuevoSueldo5').value);

  const empleado = new Empleado(nombre, apellido, direccion, telefono, edad, sueldo);
  empleado.cargarSueldo(nuevoSueldo);
  empleado.esMayorDeEdad();
  empleado.mostrarDatos();
  document.getElementById('resultado5').innerHTML = `
    <p><strong>Datos del empleado:</strong></p>
    <p>Nombre: ${nombre} ${apellido}</p>
    <p>Dirección: ${direccion}</p>
    <p>Teléfono: ${telefono}</p>
    <p>Edad: ${edad}</p>
    <p>Sueldo: $${nuevoSueldo}</p>
  `;
};