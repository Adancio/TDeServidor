type Role = "admin" | "alumno" | "profesor";
type Status = "active" | "inactive";

interface User {
  id: number;
  nombre: string;
  email: string;
  role: Role;
  status: Status;
}

//Lista de usuarios
const users: User[] = [
  { id: 1, nombre: "Adán Juarez", email: "adan.juarez@iteso.mx", role: "admin", status: "active" },
  { id: 2, nombre: "Anna Juarez", email: "anna.juarez@iteso.mx", role: "alumno", status: "active" },
  { id: 3, nombre: "Carlos Hernandez", email: "carlos.hernandez@iteso.mx", role: "alumno", status: "inactive" },
  { id: 4, nombre: "Andrés Juárez", email: "andres.juarez@iteso.mx", role: "profesor", status: "active" },
  { id: 5, nombre: "Lupillo Hernandez", email: "lupillo.hernandez@gmail.com", role: "alumno", status: "active" },
  { id: 6, nombre: "Luisa Gutierrez", email: "luisa.gutierrez@iteso.mx", role: "profesor", status: "inactive" },
  { id: 7, nombre: "Pedro Sanchez", email: "pedro.sanchez@iteso.mx", role: "alumno", status: "active" },
  { id: 8, nombre: "Sofia Mendoza", email: "sofia.mendoza@gmail.com", role: "admin", status: "inactive" },
  { id: 9, nombre: "Diego Castillo", email: "diego.castillo@iteso.mx", role: "alumno", status: "active" },
  { id: 10, nombre: "Valentina Rios", email: "valentina.rios@iteso.mx", role: "profesor", status: "active" },
];

function findUserbyID(id: number): User | undefined {
    return users.find((user) => user.id === id);
}

function findUsersByName(nombre: string): User[] {
  const texto = nombre.toLowerCase();
  return users.filter((user) => user.nombre.toLowerCase().includes(texto));
}

function findUsersByEmail(email: string): User[] {
  const texto = email.toLowerCase();
  return users.filter((user) => user.email.toLowerCase().includes(texto));
}

function findUsersByRole(role: Role): User[] {
  return users.filter((user) => user.role === role);
}

function findUsersByStatus(status: Status): User[] {
  return users.filter((user) => user.status === status);
}

console.log('Buscar usuario por ID 1:');
console.log(findUserbyID(1));

console.log('\nBuscar usuario por ID 99 (no existe):');
console.log(findUserbyID(99));

console.log('\nBuscar usuarios por nombre "ana":');
console.log(findUsersByName("ana"));

console.log('\nBuscar usuarios por email "iteso.mx":');
console.log(findUsersByEmail("iteso.mx"));

console.log('\nBuscar usuarios por role "alumno":');
console.log(findUsersByRole("alumno"));

console.log('\nBuscar usuarios por status "active":');
console.log(findUsersByStatus("active"));