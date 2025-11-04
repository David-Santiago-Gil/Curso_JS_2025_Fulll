// Ejercicio 27 - Clases y OOP
// Definimos una clase Persona con métodos y getter/setter
class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }
  saludar() {
    return `Hola, soy ${this.nombre} y tengo ${this.edad} años`;
  }
  cumplirAnios() {
    this.edad++;
    return this.edad;
  }
}
const p = new Persona('Luis', 30);
document.getElementById('app').textContent = p.saludar() + '\nDespués de cumplir años: ' + p.cumplirAnios();
