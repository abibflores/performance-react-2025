// Función para generar usuarios de prueba
export function generateUsers(count) {
  const names = [
    "Ana García",
    "Carlos López",
    "María Rodríguez",
    "José Martínez",
    "Laura Sánchez",
    "David González",
    "Carmen Pérez",
    "Antonio Ruiz",
    "Isabel Torres",
    "Francisco Jiménez",
    "Elena Moreno",
    "Miguel Herrera",
    "Pilar Castro",
    "Javier Ramos",
    "Teresa Morales",
    "Roberto Delgado",
    "Cristina Vega",
    "Fernando Ortega",
    "Monica Silva",
    "Álvaro Romero",
  ];

  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    name: names[index % names.length] + ` ${index + 1}`,
    email: `user${index + 1}@example.com`,
    age: 20 + (index % 50),
    department: ["IT", "Marketing", "Sales", "HR", "Finance"][index % 5],
  }));
}
