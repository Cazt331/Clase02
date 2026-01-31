//let nota = 85;

//valor aleatorio entre 0 y 100 funciona jajajaj
let nota = Math.floor(Math.random() * 101);

if (nota > 0) {
  if (nota >= 90) {
    console.log(`La nota es ${nota}: El estudiante aprueba con "Excelente".`);
  } else if (nota >= 75 && nota <= 89) {
    console.log(`La nota es ${nota}: El estudiante aprueba con "Bien".`);
  } else if (nota >= 60 && nota <= 74) {
    console.log(`La nota es ${nota}: El estudiante aprueba con "Suficiente".`);
  } else {
    console.log(`La nota es ${nota}: El estudiante no aprueba.`);
  }
}
