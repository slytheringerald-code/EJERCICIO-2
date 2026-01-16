// ========== EJERCICIO 1: Función multiplicarNumeros ==========
// Sistema de Gestión de Librería - Cálculo de Precios
// Función que multiplica dos números (usado para calcular costo total)
function multiplicarNumeros(cantidad: number, precioUnitario: number): number {
  return cantidad * precioUnitario;
}

// Ejemplo 1: Compra de 5 libros a $8,000 COP cada uno
const totalLibros = multiplicarNumeros(5, 8000);
console.log(`Total por 5 libros a $8,000 COP cada uno: $${totalLibros} COP`);

// Ejemplo 2: Compra de 12 cuadernos a $3,000 COP cada uno
const totalCuadernos = multiplicarNumeros(12, 3000);
console.log(`Total por 12 cuadernos a $3,000 COP cada uno: $${totalCuadernos} COP`);

// Ejemplo 3: Compra de 15 bolígrafos a $500 COP cada uno
const totalBoligrafos = multiplicarNumeros(15, 500);
console.log(`Total por 15 bolígrafos a $500 COP cada uno: $${totalBoligrafos} COP`);

// ========== EJERCICIO 2: Función saludar ==========
// Sistema de Bienvenida a Clientes de la Librería
// Función que saluda a los clientes con un saludo personalizado
function saludar(nombre: string, saludo: string = "Bienvenido"): string {
  return `${saludo}, ${nombre}!`;
}

// Saludar a clientes sin parámetro opcional (usa saludo por defecto)
const mensajeCliente1 = saludar("Juan Martínez");
console.log(mensajeCliente1);

// Saludar a clientes con saludo personalizado
const mensajeCliente2 = saludar("María López", "Buenos días");
console.log(mensajeCliente2);

// Otros saludos personalizados
const mensajeCliente3 = saludar("Carlos Rodríguez", "Bienvenido de nuevo");
console.log(mensajeCliente3);

const mensajeCliente4 = saludar("Ana García");
console.log(mensajeCliente4);

// ========== EJERCICIO 3: Objeto deportista y función entrenar ==========
// Sistema de Seguimiento de Atletas - Control de Energía
interface Deportista {
  nombre: string;
  deporte: string;
  energia: number;
}

// Función que disminuye la energía del deportista por cada hora de entrenamiento
function entrenar(deportista: Deportista, horas: number): void {
  const energiaDisminuida = horas * 5;
  deportista.energia -= energiaDisminuida;
  
  // Asegurarse de que la energía no sea negativa
  if (deportista.energia < 0) {
    deportista.energia = 0;
  }
}

// Crear un atleta profesional
const deportista: Deportista = {
  nombre: "Cristiano Rodríguez",
  deporte: "Atletismo - 100 metros",
  energia: 100
};

// Mostrar estado inicial del deportista
console.log("\n--- Estado inicial del atleta ---");
console.log(`Nombre: ${deportista.nombre}`);
console.log(`Especialidad: ${deportista.deporte}`);
console.log(`Nivel de energía: ${deportista.energia}%`);

// Entrenar por 3 horas
console.log("\nEntrenamiento de 3 horas...");
entrenar(deportista, 3);

// Mostrar estado después del entrenamiento
console.log("\n--- Estado después del entrenamiento ---");
console.log(`Nombre: ${deportista.nombre}`);
console.log(`Especialidad: ${deportista.deporte}`);
console.log(`Nivel de energía: ${deportista.energia}%`);

// Descanso y recuperación de energía
deportista.energia = 80;

// Entrenar por 5 horas más
console.log("\nEntrenamiento intensivo de 5 horas...");
entrenar(deportista, 5);

// Mostrar estado final
console.log("\n--- Estado final del atleta ---");
console.log(`Nombre: ${deportista.nombre}`);
console.log(`Especialidad: ${deportista.deporte}`);
console.log(`Nivel de energía: ${deportista.energia}%`);

// ========== EJERCICIO 4: Función que devuelve un objeto ==========
// Sistema de Catálogo de Libros de la Librería
interface Libro {
  titulo: string;
  autor: string;
  paginas: number;
}

// Función que crea y devuelve un objeto Libro
function crearLibro(titulo: string, autor: string, paginas: number): Libro {
  return {
    titulo: titulo,
    autor: autor,
    paginas: paginas
  };
}

// Crear dos libros destacados del catálogo
const libro1 = crearLibro("Cien años de soledad", "Gabriel García Márquez", 417);
const libro2 = crearLibro("El Quijote", "Miguel de Cervantes Saavedra", 1072);

// Mostrar detalles del primer libro
console.log("\n--- Libro Destacado #1 ---");
console.log(`Título: ${libro1.titulo}`);
console.log(`Autor: ${libro1.autor}`);
console.log(`Páginas: ${libro1.paginas}`);

// Mostrar detalles del segundo libro
console.log("\n--- Libro Destacado #2 ---");
console.log(`Título: ${libro2.titulo}`);
console.log(`Autor: ${libro2.autor}`);
console.log(`Páginas: ${libro2.paginas}`);

// ========== EJERCICIO 5: Función con parámetros rest ==========
// Sistema de Cálculo de Ingresos Mensuales
// Función que suma una cantidad indefinida de números usando rest parameters
function sumarTodos(...numeros: number[]): number {
  return numeros.reduce((suma, numero) => suma + numero, 0);
}

// Calcular ingresos mensuales por ventas
const ingresoSemana1 = sumarTodos(500000, 750000, 600000);
console.log(`\nIngresos de la semana 1: $${ingresoSemana1} COP`);

const ingresoSemana2 = sumarTodos(450000, 800000, 700000, 550000);
console.log(`Ingresos de la semana 2: $${ingresoSemana2} COP`);

const ingresoMesCompleto = sumarTodos(500000, 750000, 600000, 450000, 800000, 700000, 550000, 900000);
console.log(`Ingresos del mes completo: $${ingresoMesCompleto} COP`);

// Comisiones por ventas de clientes VIP
const comisioesClientes = sumarTodos(100000, 150000, 200000, 250000);
console.log(`Comisiones totales: $${comisioesClientes} COP`);

// Caso sin argumentos
const ingresoVacio = sumarTodos();
console.log(`Día sin ventas: $${ingresoVacio}`);

// ========== EJERCICIO 6: Función que retorna un objeto ==========
// Sistema de Base de Datos de Clientes
interface Persona {
  nombre: string;
  edad: number;
  pais: string;
}

// Función que crea y devuelve un objeto Persona (Cliente)
function crearPersona(nombre: string, edad: number, pais: string): Persona {
  return {
    nombre: nombre,
    edad: edad,
    pais: pais
  };
}

// Crear registros de clientes leales
const cliente1 = crearPersona("Juan Pérez García", 32, "España");
const cliente2 = crearPersona("María López Martínez", 28, "México");
const cliente3 = crearPersona("Carlos Rodríguez Silva", 45, "Argentina");

// Imprimir los objetos en la consola
console.log("\n--- Cliente Registrado #1 ---");
console.log(cliente1);

console.log("\n--- Cliente Registrado #2 ---");
console.log(cliente2);

console.log("\n--- Cliente Registrado #3 ---");
console.log(cliente3);

// Información de perfil de clientes
console.log("\n--- Perfiles de Clientes ---");
console.log(`${cliente1.nombre} tiene ${cliente1.edad} años y es de ${cliente1.pais}`);
console.log(`${cliente2.nombre} tiene ${cliente2.edad} años y es de ${cliente2.pais}`);
console.log(`${cliente3.nombre} tiene ${cliente3.edad} años y es de ${cliente3.pais}`);

// ========== EJERCICIO 7: Función que modifica propiedades de un objeto ==========
// Sistema de Gestión de Nómina - Aumentos Salariales Anuales
interface Empleado {
  nombre: string;
  salario: number;
}

// Función que aumenta el salario del empleado y devuelve el nuevo salario
function aumentarSalario(empleado: Empleado, porcentaje: number): number {
  const aumento = empleado.salario * (porcentaje / 100);
  empleado.salario += aumento;
  return empleado.salario;
}

// Crear equipo de empleados del departamento de librería
const empleado1: Empleado = {
  nombre: "Ana Rodríguez - Gerente",
  salario: 3500000
};

const empleado2: Empleado = {
  nombre: "Roberto Martínez - Vendedor Senior",
  salario: 2800000
};

const empleado3: Empleado = {
  nombre: "Laura Sánchez - Asistente",
  salario: 2000000
};

// Mostrar salarios iniciales
console.log("\n--- Salarios Iniciales (Año 2025) ---");
console.log(`${empleado1.nombre}: $${empleado1.salario.toFixed(2)} COP`);
console.log(`${empleado2.nombre}: $${empleado2.salario.toFixed(2)} COP`);
console.log(`${empleado3.nombre}: $${empleado3.salario.toFixed(2)} COP`);

// Aumentar salarios con diferentes porcentajes (Año 2026)
console.log("\n--- Aumento Salarial Anual 2026 ---");
const nuevoSalario1 = aumentarSalario(empleado1, 8);
console.log(`${empleado1.nombre} recibe aumento del 8%. Nuevo salario: $${nuevoSalario1.toFixed(2)} COP`);

const nuevoSalario2 = aumentarSalario(empleado2, 10);
console.log(`${empleado2.nombre} recibe aumento del 10%. Nuevo salario: $${nuevoSalario2.toFixed(2)} COP`);

const nuevoSalario3 = aumentarSalario(empleado3, 12);
console.log(`${empleado3.nombre} recibe aumento del 12%. Nuevo salario: $${nuevoSalario3.toFixed(2)} COP`);

// Mostrar salarios finales
console.log("\n--- Salarios Finales Después de Aumento ---");
console.log(`${empleado1.nombre}: $${empleado1.salario.toFixed(2)} COP`);
console.log(`${empleado2.nombre}: $${empleado2.salario.toFixed(2)} COP`);
console.log(`${empleado3.nombre}: $${empleado3.salario.toFixed(2)} COP`);

// ========== EJERCICIO 8: Funciones con diferentes tipos de retorno ==========
// Sistema de Cálculo de Espacios de Exhibición
// Función que calcula el área según el tipo de figura geométrica
function calcularArea(tipo: string, ...parametros: number[]): number {
  if (tipo === "circulo" && parametros.length === 1) {
    // Área del círculo: π * r²
    const radio = parametros[0];
    return Math.PI * radio * radio;
  } else if (tipo === "rectangulo" && parametros.length === 2) {
    // Área del rectángulo: largo * ancho
    const largo = parametros[0];
    const ancho = parametros[1];
    return largo * ancho;
  } else {
    return 0; // Retorna 0 si los parámetros no son válidos
  }
}

// Calcular área de exhibidores circulares
console.log("\n--- Cálculo de Áreas de Exhibidores ---");
const areaEsquinaCircular = calcularArea("circulo", 2.5);
console.log(`Exhibidor circular en esquina (radio 2.5m): ${areaEsquinaCircular.toFixed(2)} m²`);

const areasocioPrincipal = calcularArea("circulo", 4);
console.log(`Exhibidor central circular (radio 4m): ${areasocioPrincipal.toFixed(2)} m²`);

// Calcular área de estanterías rectangulares
const areaEstanteria1 = calcularArea("rectangulo", 3, 2);
console.log(`Estantería (3m x 2m): ${areaEstanteria1} m²`);

const areaEstanteria2 = calcularArea("rectangulo", 5, 2.5);
console.log(`Estantería grande (5m x 2.5m): ${areaEstanteria2} m²`);

const areaEscaparate = calcularArea("rectangulo", 6, 3);
console.log(`Escaparate principal (6m x 3m): ${areaEscaparate} m²`);

// ========== EJERCICIO 9: Funciones con retorno void y manipulación de objetos ==========
// Sistema de Control de Vehículos de Entrega
interface Coche {
  marca: string;
  modelo: string;
  encendido: boolean;
}

// Función que enciende el vehículo (tipo void)
function encenderCoche(coche: Coche): void {
  coche.encendido = true;
}

// Función que apaga el vehículo (tipo void)
function apagarCoche(coche: Coche): void {
  coche.encendido = false;
}

// Crear vehículo de la flota de la librería
const cocheEntrega: Coche = {
  marca: "Toyota",
  modelo: "Hiace Van",
  encendido: false
};

// Mostrar estado inicial del vehículo
console.log("\n--- Estado Inicial del Vehículo de Entrega ---");
console.log(`Marca: ${cocheEntrega.marca}`);
console.log(`Modelo: ${cocheEntrega.modelo}`);
console.log(`Estado del motor: ${cocheEntrega.encendido ? "Encendido" : "Apagado"}`);

// Encender el vehículo para salida de entrega
console.log("\nIniciando ruta de entrega...");
encenderCoche(cocheEntrega);

// Mostrar estado después de encender
console.log("\n--- Vehículo Listo para Entrega ---");
console.log(`Marca: ${cocheEntrega.marca}`);
console.log(`Modelo: ${cocheEntrega.modelo}`);
console.log(`Estado del motor: ${cocheEntrega.encendido ? "Encendido" : "Apagado"}`);

// Volver al depósito y apagar
console.log("\nRegresando al depósito después de completar entregas...");
apagarCoche(cocheEntrega);

// Mostrar estado final
console.log("\n--- Vehículo Guardado en Depósito ---");
console.log(`Marca: ${cocheEntrega.marca}`);
console.log(`Modelo: ${cocheEntrega.modelo}`);
console.log(`Estado del motor: ${cocheEntrega.encendido ? "Encendido" : "Apagado"}`);

// ========== EJERCICIO 10: Funciones y arrays de objetos ==========
// Sistema de Catálogo Completo de la Librería
// Reutilizamos la interfaz Libro definida en el ejercicio 4

// Función que lista todos los libros de un array
function listarLibros(libros: Libro[]): void {
  console.log("\n--- Catálogo Completo de Libros ---");
  
  if (libros.length === 0) {
    console.log("No hay libros disponibles en el catálogo.");
    return;
  }
  
  console.log(`Total de libros en catálogo: ${libros.length}\n`);
  
  libros.forEach((libro, indice) => {
    console.log(`Libro ${indice + 1}:`);
    console.log(`  Título: "${libro.titulo}"`);
    console.log(`  Autor: ${libro.autor}`);
    console.log(`  Páginas: ${libro.paginas} págs.`);
    console.log("");
  });
}

// Crear catálogo de libros clásicos de la librería
const misBiblioteca: Libro[] = [
  {
    titulo: "Don Quijote de la Mancha",
    autor: "Miguel de Cervantes Saavedra",
    paginas: 1072
  },
  {
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    paginas: 417
  },
  {
    titulo: "La casa de los espíritus",
    autor: "Isabel Allende",
    paginas: 434
  },
  {
    titulo: "El extranjero",
    autor: "Albert Camus",
    paginas: 185
  },
  {
    titulo: "Orgullo y prejuicio",
    autor: "Jane Austen",
    paginas: 432
  }
];

// Llamar a la función para listar todos los libros del catálogo
listarLibros(misBiblioteca);
