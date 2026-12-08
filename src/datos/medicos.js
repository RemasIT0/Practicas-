/* =====================================================================
   MÉDICOS Y ESPECIALIDADES
   ---------------------------------------------------------------------
   Único lugar donde se cargan los médicos: de acá salen las tarjetas del
   "Staff médico" (inicio) y el asistente de turnos.
   Cuando exista la base de datos, esto puede venir del backend con la
   misma forma.

   Campos de cada médico del asistente (MEDICOS_POR_ESPECIALIDAD):
     id           identificador único sin espacios ni acentos. Se usa en los
                  enlaces: especialidadesturnos.html?medico=<id>
     nombre       nombre tal cual se muestra
     inicial      letra que se muestra si no hay foto o la foto no carga
     foto         ruta de la imagen (opcional)
     horario      texto del horario que ve el paciente
     nota         obras sociales / aclaraciones (opcional)
     horas        horario por día de la semana, para generar los turnos:
                  { númeroDeDía: ["HH:MM inicio", "HH:MM fin"] }
                  o con dos franjas: { 2: [["08:00","12:00"], ["16:00","20:30"]] }
                  Días: 0=Dom 1=Lun 2=Mar 3=Mié 4=Jue 5=Vie 6=Sáb.
                  IMPORTANTE: debe coincidir con el texto de "horario".
     duracionMin  duración de cada turno (opcional; si no, CONFIG.duracionTurnoMin)
     indicaciones texto inicial de las indicaciones para el paciente (opcional)
   ===================================================================== */

// Orden en que aparecen en el paso 2 del asistente
export const ESPECIALIDADES = [
  'Cardiología', 'Cirugía General', 'Clínica Médica', 'Dermatología', 'Endocrinología',
  'Gastroenterología', 'Ginecología', 'Infectología', 'Neurología', 'Nutrición',
  'Obstetricia', 'Odontología', 'Otorrinolaringología', 'Psicología', 'Reumatología',
];

const tarde = ['16:00', '20:30'];

export const MEDICOS_POR_ESPECIALIDAD = {
  'Otorrinolaringología': [
    { id: 'marcos-palacio', nombre: 'Dr. Marcos Antonio Palacio', inicial: 'P', foto: 'img/palacio1.jpeg',
      horario: 'Martes, Miércoles y Viernes de 16:30 a 20:30', nota: 'Particulares',
      horas: { 2: ['16:30', '20:30'], 3: ['16:30', '20:30'], 5: ['16:30', '20:30'] } },
    { id: 'gaston-palacio', nombre: 'Dr. Gastón Antonio Palacio', inicial: 'P', foto: 'img/palacio2.jpeg',
      horario: 'Lunes, Martes y Viernes de 16:00 a 20:30, Jueves de 14:00 a 18:30', nota: 'Todas las obras sociales',
      horas: { 1: tarde, 2: tarde, 4: ['14:00', '18:30'], 5: tarde } },
  ],
  'Cardiología': [
    { id: 'gerardo-palacio', nombre: 'Dr. Gerardo Marcos Palacio', inicial: 'P', foto: 'img/palacio3.jpeg',
      horario: 'Lunes y Miércoles de 16:00 a 20:30, Martes y Jueves de 14:00 a 18:30', nota: 'Todas las obras sociales',
      horas: { 1: tarde, 2: ['14:00', '18:30'], 3: tarde, 4: ['14:00', '18:30'] },
      // Texto de ejemplo del pedido: CONFIRMAR con el médico
      indicaciones: 'Recordá traer los estudios anteriores y la documentación médica.' },
  ],
  'Gastroenterología': [
    { id: 'zelarayan', nombre: 'Dra. Norma Daniela Zelarayán', inicial: 'Z', foto: 'img/zalarayan.jpeg',
      horario: 'Martes y Jueves de 14:00 a 18:30', nota: 'Todas las obras sociales',
      horas: { 2: ['14:00', '18:30'], 4: ['14:00', '18:30'] } },
  ],
  'Psicología': [
    { id: 'sepulveda', nombre: 'Lic. María Alejandra Sepúlveda', inicial: 'S', foto: 'img/sepulveda.jpeg',
      horario: 'Lunes, Miércoles y Viernes de 16:30 a 20:30',
      horas: { 1: ['16:30', '20:30'], 3: ['16:30', '20:30'], 5: ['16:30', '20:30'] } },
  ],
  'Clínica Médica': [
    { id: 'manzano', nombre: 'Dra. Virginia Paula Manzano', inicial: 'M', foto: 'img/manzano.jpeg',
      horario: 'Martes de 16:00 a 20:30', nota: 'Clínica obesidad y diabetes', horas: { 2: tarde } },
  ],
  'Ginecología': [
    { id: 'moyano', nombre: 'Dra. María Eugenia Moyano', inicial: 'M', foto: 'img/moyano.jpeg',
      horario: 'Lunes de 16:00 a 20:30', nota: 'Ginecología y Obstetricia', horas: { 1: tarde } },
  ],
  'Obstetricia': [
    { id: 'moyano', nombre: 'Dra. María Eugenia Moyano', inicial: 'M', foto: 'img/moyano.jpeg',
      horario: 'Lunes de 16:00 a 20:30', nota: 'Obstetricia', horas: { 1: tarde } },
  ],
  'Reumatología': [
    { id: 'maldonado', nombre: 'Dr. Pablo Ramiro Maldonado', inicial: 'M', foto: 'img/maldonado.jpeg',
      horario: 'Miércoles de 16:00 a 20:30', nota: 'Todas las obras sociales', horas: { 3: tarde } },
  ],
  'Neurología': [
    { id: 'lara-norry', nombre: 'Dr. Rafael Lara Norry', inicial: 'L', foto: 'img/laranorry.jpeg',
      horario: 'Lunes de 16:00 a 20:30', nota: 'Todas las obras sociales', horas: { 1: tarde } },
    { id: 'paz', nombre: 'Dr. Juan Paz', inicial: 'P', foto: 'img/paz.jpeg',
      horario: 'Sábado de 16:00 a 20:30', nota: 'Todas las obras sociales', horas: { 6: tarde } },
    { id: 'diaz', nombre: 'Dra. Verónica Díaz', inicial: 'D', foto: 'img/diaz.jpeg',
      horario: 'Miércoles de 14:00 a 20:30', nota: 'Electromiograma', horas: { 3: ['14:00', '20:30'] } },
  ],
  'Dermatología': [
    { id: 'norry', nombre: 'Dr. Gabriel Norry', inicial: 'N', foto: 'img/norry.jpeg',
      horario: 'Miércoles de 18:00 a 20:30', nota: 'Todas las obras sociales', horas: { 3: ['18:00', '20:30'] } },
    { id: 'kollrich', nombre: 'Dra. Florencia Kollrich', inicial: 'K', foto: 'img/nuevokollrich.png',
      horario: 'Lunes de 16:00 a 20:30', nota: 'Todas las obras sociales', horas: { 1: tarde } },
  ],
  'Odontología': [
    { id: 'de-la-fuente', nombre: 'Dra. Jimena De la Fuente', inicial: 'D', foto: 'img/delafuente.jpeg',
      horario: 'Lunes a Viernes de 16:00 a 20:30', nota: 'Ortodoncia',
      horas: { 1: tarde, 2: tarde, 3: tarde, 4: tarde, 5: tarde },
      // Texto de ejemplo del pedido: CONFIRMAR con la médica
      indicaciones: 'Por favor, asistir con ropa cómoda.' },
  ],
  'Cirugía General': [
    { id: 'carrizo', nombre: 'Dr. Gustavo Carrizo', inicial: 'C', foto: 'img/carrizo.jpeg',
      horario: 'Lunes, Miércoles y Viernes de 16:00 a 20:30', nota: 'Laparoscopía',
      horas: { 1: tarde, 3: tarde, 5: tarde } },
  ],
  'Infectología': [
    { id: 'elias-grane', nombre: 'Dra. Lourdes Elías Grane', inicial: 'E', foto: 'img/eliasgrane.jpeg',
      horario: 'Martes y Viernes de 16:00 a 20:30', nota: 'Clínica - Infectología', horas: { 2: tarde, 5: tarde } },
  ],
  'Endocrinología': [
    { id: 'diaz-alvarez', nombre: 'Dra. Noel Diaz Álvarez', inicial: 'D', foto: 'img/diazalvarez.png',
      horario: 'Miércoles de 16:00 a 20:30', nota: 'Todas las obras sociales', horas: { 3: tarde } },
  ],
  'Nutrición': [
    { id: 'fernandez', nombre: 'Lic. Paulina Fernández', inicial: 'F', foto: 'img/fernandez.jpeg',
      horario: 'Lunes de 16:00 a 20:30', horas: { 1: tarde } },
  ],
};

/* Tarjetas del "Staff médico" de la página de inicio.
   "id" es el del asistente de turnos (null = todavía sin turnos online).
   "horarios": lista de [días, horas]. */
export const STAFF = [
  { id: 'marcos-palacio', nombre: 'Dr. Palacio, Marcos Antonio', especialidad: 'Otorrinolaringología', foto: 'img/palacio1.jpeg',
    horarios: [['Martes – Miércoles – Viernes', '16:30 a 20:30 hs']], cobertura: 'Particulares' },
  { id: 'gaston-palacio', nombre: 'Dr. Palacio, Gastón Antonio', especialidad: 'Otorrinolaringología', foto: 'img/palacio2.jpeg',
    horarios: [['Lunes, Martes y Viernes', '16:00 a 20:30 hs'], ['Jueves', '14:00 a 18:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'gerardo-palacio', nombre: 'Dr. Palacio, Gerardo Marcos', especialidad: 'Cardiología', foto: 'img/palacio3.jpeg',
    horarios: [['Lunes y Miércoles', '16:00 a 20:30 hs'], ['Martes y Jueves', '14:00 a 18:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'zelarayan', nombre: 'Dra. Zelarayán, Norma Daniela', especialidad: 'Gastroenterología', foto: 'img/zalarayan.jpeg',
    horarios: [['Martes y Jueves', '14:00 a 18:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'sepulveda', nombre: 'Psic. Sepulveda, María Alejandra', especialidad: 'Psicología', foto: 'img/sepulveda.jpeg',
    horarios: [['Lunes, Miércoles y Viernes', '16:30 a 20:30 hs']] },
  { id: 'manzano', nombre: 'Dra. Manzano, Virginia Paula', especialidad: 'Clínica Médica', foto: 'img/manzano.jpeg',
    horarios: [['Martes', '16:00 a 20:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'moyano', nombre: 'Dra. Moyano, María Eugenia', especialidad: 'Ginecología - Obstetricia', foto: 'img/moyano.jpeg',
    horarios: [['Lunes', '16:00 a 20:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'maldonado', nombre: 'Dr. Maldonado, Pablo Ramiro', especialidad: 'Reumatología', foto: 'img/maldonado.jpeg',
    horarios: [['Miércoles', '16:00 a 20:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'lara-norry', nombre: 'Dr. Lara Norry, Rafael', especialidad: 'Neurología', foto: 'img/laranorry.jpeg',
    horarios: [['Lunes', '16:00 a 20:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'norry', nombre: 'Dr. Norry, Gabriel', especialidad: 'Dermatologia', foto: 'img/norry.jpeg',
    horarios: [['Miércoles', '18:00 a 20:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'kollrich', nombre: 'Dra. Kollrich, Florencia', especialidad: 'Dermatología', foto: 'img/nuevokollrich.png',
    horarios: [['Lunes', '16:00 a 20:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'de-la-fuente', nombre: 'Dra. De La Fuente, Jimena', especialidad: 'Odontologia - Ortodoncia', foto: 'img/delafuente.jpeg',
    horarios: [['Lunes a Viernes', '16:00 a 20:30 hs']] },
  { id: 'paz', nombre: 'Dr. Paz, Juan', especialidad: 'Neurología', foto: 'img/paz.jpeg',
    horarios: [['Sabados', '16:00 a 20:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'carrizo', nombre: 'Dr. Carrizo, Gustavo', especialidad: 'Cirugia Gral. - Laparoscopia', foto: 'img/carrizo.jpeg',
    horarios: [['Lunes, Miércoles y Viernes', '16:00 a 20:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'diaz', nombre: 'Dra. Díaz, Veronica', especialidad: 'Neurología - Electromiograma', foto: 'img/diaz.jpeg',
    horarios: [['Miércoles', '14:00 a 20:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'elias-grane', nombre: 'Dra. Elías Grane, Lourdes', especialidad: 'Clínica - Infectología', foto: 'img/eliasgrane.jpeg',
    horarios: [['Martes y Viernes', '16:00 a 20:30 hs']], cobertura: 'Todas las obras sociales' },
  { id: 'fernandez', nombre: 'Lic. Fernández, Paulina', especialidad: 'Nutricionista', foto: 'img/fernandez.jpeg',
    horarios: [['Lunes', '16:00 a 20:30 hs']] },
  // Todavía sin foto ni horarios: al cargarlos, agregar su "id" y su foto
  { id: null, nombre: 'Dra. Gil, Beatriz', especialidad: 'Neumonología', foto: null,
    horarios: [['Consultar horarios']], cobertura: 'Todas las obras sociales' },
  { id: null, nombre: 'Dra. Pedraza, Mariela', especialidad: 'Psiquiatría', foto: null,
    horarios: [['Consultar horarios']], cobertura: 'Todas las obras sociales' },
  { id: null, nombre: 'Lic. Acosta, Mariana', especialidad: 'Fonoaudiología', foto: null,
    horarios: [['Consultar horarios']], cobertura: 'Todas las obras sociales' },
];
