/**
 * ============================================================================
 * GUÍA DE TRABAJO DE GRADUACIÓN — INGENIERÍA EN COMPUTACIÓN (FACET – UNT)
 * Archivo único de datos: editá este archivo para actualizar etapas, enlaces,
 * plazos, excepciones, plantillas o reglas de formato sin tocar el diseño.
 * ============================================================================
 */

window.GUIA_DATA = {
  site: {
    title: 'Guía de Trabajo de Graduación',
    career: 'Ingeniería en Computación',
    institution: 'FACET – UNT · DEEC',
    version: 'v1.0',
    disclaimerShort:
      'Sitio no oficial a título de ayuda para estudiantes. Siempre rige el Reglamento Oficial de la carrera.',
    disclaimerFull:
      'Este sitio es una guía práctica elaborada únicamente a título de ayuda para los alumnos y NO cuenta con aval oficial de la FACET ni de la UNT. Ante cualquier duda, plazo o actualización administrativa, debés regirte exclusivamente por el Reglamento Oficial de Trabajos de Graduación vigente y las indicaciones de la Comisión Académica y del Encargado de Trabajos de Graduación.',
    officialLinks: {
      reglamento:
        'https://www.facet.unt.edu.ar/ingcomputacion/wp-content/uploads/sites/10/2015/11/Nuevo-Reglamento-Trabajos-de-Graduacion-2015.pdf',
      seccionReglamentos:
        'https://www.facet.unt.edu.ar/ingcomputacion/carrera/reglamentos/',
      modelos:
        'https://www.facet.unt.edu.ar/ingcomputacion/modelos-de-notas-e-informes/',
      plan2005:
        'https://www.facet.unt.edu.ar/ingcomputacion/wp-content/uploads/sites/10/2013/10/Resolución-Modificación-Plan-Computación-2005.pdf',
      anexo1:
        'https://www.facet.unt.edu.ar/ingcomputacion/wp-content/uploads/sites/10/2026/10/Anexo-I.docx',
      anexo3:
        'https://www.facet.unt.edu.ar/ingcomputacion/wp-content/uploads/sites/10/2026/10/Anexo-III.docx',
      anexo4:
        'https://www.facet.unt.edu.ar/ingcomputacion/wp-content/uploads/sites/10/2023/03/ANEXO_IV.pdf',
      ppsReglamento:
        'https://www.facet.unt.edu.ar/ingcomputacion/wp-content/uploads/sites/10/2014/12/Nuevo-Reglamento-PPS.pdf',
      ppsAnexo1:
        'https://docs.google.com/document/d/1bPSETOSKC21hQg2Re2HO9LUemT57w2Vqg30a3b6RXbw',
      ppsAnexo2:
        'https://docs.google.com/document/d/1fuCEqB1SWuwOnHjLyqgRH2dg1jW-vOsNHc1hUgAh1fo',
      ppsNotaTutorUni:
        'https://docs.google.com/document/d/1YvX6Qsn8ij9bwg37aMdc1pxo1KkC-W030KF0JfVG3To',
      ppsNotaTutorEmp:
        'https://docs.google.com/document/d/1Cgh3S5QWx3OxQ4FcstgDPm2LUnluqe4OZb7YmoZ3qQA',
      ppsValidacion:
        'https://docs.google.com/document/d/18-y63MXRhaYp8WLQb1QRrYv8kRJuHwXrJBMLY5ELOvk',
      inglesReglamento:
        'https://www.facet.unt.edu.ar/ingcomputacion/wp-content/uploads/sites/10/2013/10/Reglamento-Prueba-de-Suficiencia-de-Ingles.pdf',
      autoridades:
        'https://www.facet.unt.edu.ar/ingcomputacion/autoridades/',
      docentes:
        'https://www.facet.unt.edu.ar/ingcomputacion/docentes/',
      correlativas:
        'https://www.facet.unt.edu.ar/ingcomputacion/carrera/plan-de-asignaturas-correlativas/',
      sitioCarrera:
        'https://www.facet.unt.edu.ar/ingcomputacion/',
      deec:
        'https://www.facet.unt.edu.ar/deec/',
      youtubePlaylist:
        'https://www.youtube.com/playlist?list=PLtshdD_Ve2ZQwlnUi3jk8dPDxLp4N0dsz',
      catedraIngSoft:
        'https://catedras.facet.unt.edu.ar/ingsoftware/',
      tramiteTitulo:
        'https://www.facet.unt.edu.ar/recien-graduado-tramites/',
      libreDeudaBib:
        'https://bibliotecafacet.com.ar/libredeuda/',
      consultaTitulos:
        'https://w3.unt.edu.ar/consultatitulos/',
    },
  },

  actors: {
    alumno: { label: 'Alumno / Grupo', color: 'blue' },
    tutor: { label: 'Tutor (Claustro IC)', color: 'emerald' },
    encargado: { label: 'Encargado de TG', color: 'amber' },
    comision: { label: 'Comisión Académica / Dir. Carrera', color: 'purple' },
    jurado: { label: 'Jurado (3 docentes)', color: 'rose' },
    secretaria: { label: 'Secretaría DEEC / Dir. Alumnos', color: 'slate' },
  },

  quickOverview: [
    { step: 1, icon: '💡', title: 'Elegís un tema', desc: 'Definís tu proyecto (solo o hasta 3 integrantes).', stageId: 'etapa-1', color: 'sky' },
    { step: 2, icon: '🧑‍🏫', title: 'Conseguís un Tutor', desc: 'Un docente del claustro de IC que dirija tu trabajo.', stageId: 'etapa-1', color: 'sky' },
    { step: 3, icon: '📝', title: 'Presentás la propuesta', desc: 'Entregás el Anexo I + Estado Académico al Encargado.', stageId: 'etapa-2', color: 'blue' },
    { step: 4, icon: '✅', title: 'La Comisión la acepta', desc: 'Aprueban (Anexo II), designan Jurado y ¡arrancás!', stageId: 'etapa-3', color: 'indigo' },
    { step: 5, icon: '💻', title: 'Trabajás en tu proyecto', desc: 'Desarrollás el software/hardware (plazo máx. 1 año).', stageId: 'etapa-4', color: 'violet' },
    { step: 6, icon: '🗣️', title: 'Presentás el avance', desc: 'Seminario de Avance ante el Jurado (≥ 60 días antes).', stageId: 'etapa-4', color: 'violet' },
    { step: 7, icon: '📋', title: 'Documentás el visto bueno', desc: 'Se firma y archiva el Anexo III del avance aprobado.', stageId: 'etapa-4', color: 'purple' },
    { step: 8, icon: '🏁', title: 'Terminás el trabajo', desc: 'Cerrás el desarrollo y el Informe Final (formato oficial).', stageId: 'etapa-5', color: 'fuchsia' },
    { step: 9, icon: '👍', title: 'Tu Tutor te da el OK', desc: 'Revisa objetivos y aprueba el informe para el Jurado.', stageId: 'etapa-5', color: 'pink' },
    { step: 10, icon: '✉️', title: 'Enviás correo al Jurado', desc: 'Les entregás el informe (tienen máx. 15 días corridos).', stageId: 'etapa-5', color: 'rose' },
    { step: 11, icon: '🔄', title: 'Te dan el OK o ajustes', desc: 'Aprobación del Jurado o últimas correcciones rápidas.', stageId: 'etapa-5', color: 'orange' },
    { step: 12, icon: '📅', title: 'Pedís fecha y mesa', desc: 'Anexo IV firmado → Secretaría DEEC (3 días hábiles antes).', stageId: 'etapa-6', color: 'amber' },
    { step: 13, icon: '📣', title: 'Avisás a familia y amigos', desc: 'Pegás carteles en el DEEC e invitás a tu gente.', stageId: 'etapa-6', color: 'lime' },
    { step: 14, icon: '🎓', title: '¡Exponés y festejás!', desc: 'Defensa ante el Jurado y… ¡sos Ingeniero/a! 🎉', stageId: 'etapa-7', color: 'emerald' },
  ],

  stages: [
    {
      id: 'etapa-1',
      number: 1,
      shortTitle: 'Idea y Tutor',
      title: 'Condiciones previas, elección de tema y Tutor',
      subtitle: 'Antes de presentar papeles: chequeá correlativas, armá equipo y conseguí Tutor del claustro.',
      plazoBadge: 'Previo al inicio',
      anexo: 'Sin anexo aún',
      articulos: 'Puntos 1 y 3 del Reglamento',
      summary:
        'Verificá que cumplís las correlatividades del Plan de Estudios, definí si el proyecto será individual o grupal (hasta 3 integrantes) y acordá el tema con un Tutor miembro del Claustro de Profesores de Ingeniería en Computación.',
      responsables: {
        alumno: [
          'Controlar el Estado Académico y las correlatividades exigidas por el plan de estudios.',
          'Definir el tema del proyecto (puede ser de Software, Hardware, Redes de Datos o combinación).',
          'Definir si trabajás solo o en grupo (máximo 3 integrantes; el plan prevé 200 hs de dedicación por estudiante).',
          'Contactar y acordar la dirección con un Docente Tutor del Claustro de la carrera.',
        ],
        tutor: [
          'Evaluar la complejidad del tema y justificar con su firma la cantidad de integrantes.',
          'Si el alumno aún no tiene todas las correlativas (ej. para postular a una beca), redactar una nota de excepción justificando el inicio anticipado.',
          'Si hace falta, definir un Co-Tutor o avalar la incorporación de un Tutor-Externo.',
        ],
        institucional: [
          'Si se propone un Tutor-Externo (docente, investigador o profesional fuera del claustro con nivel equivalente a Ing. en Computación o posgrado), la Comisión Académica deberá aprobarlo previamente o junto con la propuesta.',
        ],
        jurado: [
          'Todavía no interviene (la Comisión Académica designa a los 3 docentes del Jurado recién al aprobar el Anexo I en la Etapa 3).',
        ],
      },
      entregables: [
        'Tema definido y acordado con el Tutor.',
        'Estado Académico actualizado (descargado del sistema de alumnos).',
        'Nota del Tutor (solo si pedís excepción por correlativas o si proponés Tutor-Externo).',
      ],
      checklist: [
        { id: 'c1-1', text: 'Verifiqué mis correlatividades en el Estado Académico (o acordé nota de excepción con el Tutor).' },
        { id: 'c1-2', text: 'Definí modalidad individual o grupal (máximo 3 integrantes).' },
        { id: 'c1-3', text: 'Tengo Tutor confirmado perteneciente al Claustro de Ingeniería en Computación.' },
        { id: 'c1-4', text: 'Acordamos el alcance, objetivos y si habrá Co-Tutor o Tutor-Externo.' },
      ],
      tips: [
        'No hace falta que el tema sea una innovación absoluta: puede retomar un trabajo previo siempre que lo referencie y justifique claramente la diferenciación en todas sus fases.',
        'Si el trabajo se realiza en un ámbito laboral o empresa externa, se exige un Co-Tutor externo de ese ámbito además del Tutor de la carrera.',
      ],
      links: [
        { label: 'Docentes del Claustro (para elegir Tutor)', urlKey: 'docentes' },
        { label: 'Plan de Asignaturas Correlativas', urlKey: 'correlativas' },
        { label: 'Reglamento Oficial 2015 (PDF)', urlKey: 'reglamento' },
      ],
      keywords: 'inicio correlativas tutor co-tutor externo grupo integrantes 200 horas tema idea empezar',
    },
    {
      id: 'etapa-2',
      number: 2,
      shortTitle: 'Presentar Anexo I',
      title: 'Armado de carpeta y presentación de Propuesta (Anexo I)',
      subtitle: 'Formalizá tu proyecto completando la Ficha de Presentación y entregándola al Encargado de TG.',
      plazoBadge: 'Inicio del trámite',
      anexo: 'Anexo I',
      articulos: 'Punto 2.1 y Anexo I del Reglamento',
      summary:
        'Junto con tu Tutor deben completar íntegramente el Anexo I (título, objetivos generales y específicos, especificaciones, cronograma de tareas, recursos, duración y datos completos) y presentarlo con tu Estado Académico al Encargado de Trabajos de Graduación.',
      responsables: {
        alumno: [
          'Descargar y completar el Anexo I junto con el Tutor (todos los campos de alumnos y tutores son obligatorios).',
          'Armar la carpeta con el juego de Anexos del reglamento y el Estado Académico.',
          'Firmar el Anexo I en conformidad de conocimiento del Reglamento vigente.',
          'Presentar la carpeta ante el Encargado de Trabajos de Graduación.',
        ],
        tutor: [
          'Revisar objetivos, especificaciones, cronograma de tareas y recursos/laboratorios necesarios.',
          'Firmar el Anexo I avalando la propuesta y la cantidad de integrantes.',
          'Adjuntar nota justificativa si el alumno inicia sin las correlativas completas.',
        ],
        institucional: [
          'El Encargado de Trabajos de Graduación verifica que la carpeta esté completa y la remite al Director de Carrera para su evaluación por la Comisión Académica.',
        ],
        jurado: [
          'Todavía no interviene (se designa al aprobarse la propuesta en la etapa siguiente).',
        ],
      },
      entregables: [
        'Ficha de Presentación de Trabajos de Graduación (Anexo I) completa y firmada por alumno(s) y tutor(es).',
        'Copia de los anexos del reglamento para la carpeta de seguimiento.',
        'Estado Académico actualizado (o nota de excepción del Tutor).',
      ],
      checklist: [
        { id: 'c2-1', text: 'Descargué la versión vigente del Anexo I desde la web de la carrera.' },
        { id: 'c2-2', text: 'Completé título, objetivos, especificaciones, cronograma, área de incumbencia y duración.' },
        { id: 'c2-3', text: 'El Anexo I está firmado (hoy se usa firma digital en PDF, ej. Smallpdf) por alumnos y Tutor(es).' },
        { id: 'c2-4', text: 'Adjunté el Estado Académico y envié el PDF por correo a tg.computacion@herrera.unt.edu.ar.' },
      ],
      tips: [
        'En la práctica actual el trámite es 100% digital: se junta la firma del Tutor en PDF (ej. con Smallpdf o firma electrónica) y se envía por correo a tg.computacion@herrera.unt.edu.ar.',
        'El Anexo I es la presentación inicial de tu idea ante la Comisión Académica (a veces llamado informalmente "Anexo 0", pero oficialmente es Anexo I).',
        'El título que pongas en el Anexo I deberá coincidir exactamente con la portada de tu Informe Final.',
      ],
      links: [
        { label: 'Descargar Anexo I (DOCX oficial)', urlKey: 'anexo1' },
        { label: 'Autoridades y Comisión Académica (Web oficial)', urlKey: 'autoridades' },
        { label: 'Página oficial de Modelos y Anexos', urlKey: 'modelos' },
      ],
      keywords: 'anexo 0 anexo 1 anexo I ficha presentacion propuesta carpeta estado academico cronograma encargado',
    },
    {
      id: 'etapa-3',
      number: 3,
      shortTitle: 'Aprobación y Jurado',
      title: 'Evaluación por Experto y Comisión Académica (Anexo II)',
      subtitle: 'La Comisión evalúa tu propuesta, la aprueba y designa a los 3 docentes del Jurado.',
      plazoBadge: 'Aquí arranca el plazo de 1 año',
      anexo: 'Anexo II',
      articulos: 'Punto 2.2 y Anexo II del Reglamento',
      summary:
        'El Director de Carrera entrega tu propuesta a un Profesor Experto del área para una opinión no vinculante. Luego, la Comisión Académica resuelve por consenso si aprueba el proyecto y designa el Tribunal Examinador (Jurado de 3 docentes).',
      responsables: {
        alumno: [
          'Aguardar la notificación oficial del Encargado de Trabajos de Graduación.',
          'Si el trabajo quedó "Aprobado con observaciones" o "Desaprobado", retirar la carpeta, corregir con el Tutor y reiniciar el trámite.',
          'Una vez aprobado, tomar nota exacta de la fecha de notificación: desde ahí corre el plazo máximo de 1 año.',
        ],
        tutor: [
          'Recibir la notificación de aprobación (o coordinar correcciones si hubo observaciones).',
          'Acompañar el inicio formal del desarrollo respetando el cronograma aprobado.',
        ],
        institucional: [
          'Director de Carrera: asigna un Profesor Experto del área antes de la reunión de Comisión.',
          'Comisión Académica: debate, resuelve (Aprobado sin observaciones / Con observaciones / Desaprobado) y designa 3 docentes del claustro como Jurado.',
          'Encargado de TG: completa el Anexo II (con firma del Director) y notifica por correo a alumno, tutor y los 3 miembros del Jurado.',
        ],
        jurado: [
          'Recibe la notificación oficial con el Plan de Trabajo (Anexo I), acusa recibo y firma su notificación en el Anexo II.',
        ],
      },
      entregables: [
        'Ficha de Constancia de Aprobación (Anexo II) completada y firmada por Director, Encargado y los 3 Jurados.',
      ],
      checklist: [
        { id: 'c3-1', text: 'Recibí la notificación de aprobación de la Comisión Académica.' },
        { id: 'c3-2', text: 'Conozco los nombres y correos de los 3 docentes designados como Jurado.' },
        { id: 'c3-3', text: 'Anoté mi fecha de notificación para controlar el plazo máximo de 1 año.' },
      ],
      tips: [
        'Hoy la notificación de aprobación llega por correo electrónico (con copia a tg.computacion@herrera.unt.edu.ar, alumnos, tutor y los 3 evaluadores) y el Anexo II también circula en formato digital (.docx / PDF con firma electrónica).',
        'Anotá tu fecha exacta de notificación: desde ese día corre el plazo máximo de 1 año para finalizar el Trabajo de Graduación.',
      ],
      links: [
        { label: 'Autoridades y Comisión Académica (Web oficial)', urlKey: 'autoridades' },
        { label: 'Ver Anexo II dentro del Reglamento (págs. 12–13)', urlKey: 'reglamento' },
      ],
      keywords: 'anexo 2 anexo II aprobacion comision academica experto jurado tribunal examinador observaciones desaprobado plazo 1 año',
    },
    {
      id: 'etapa-4',
      number: 4,
      shortTitle: 'Seminario de Avance',
      title: 'Desarrollo y Seminario de Avance (Anexo III)',
      subtitle: 'Instancia obligatoria de control intermedio: mínimo 60 días corridos antes de pedir la mesa final.',
      plazoBadge: 'Mín. 60 días antes de pedir mesa',
      anexo: 'Anexo III',
      articulos: 'Punto 2.3.1 y Anexo III del Reglamento',
      summary:
        'Cuando ya tengas definidas las ideas fundamentales, metodologías y primeros avances o pruebas, y con el visto bueno de tu Tutor, debés presentar el Seminario de Avance ante el Jurado. Es obligatorio y sirve para corregir el rumbo a tiempo.',
      responsables: {
        alumno: [
          'Avanzar con el desarrollo y preparar la presentación del seminario con el visto bueno del Tutor.',
          'Coordinar día y horario con los 3 miembros del Jurado y con el Tutor (por correo; puede ser virtual por Google Meet o presencial).',
          'Publicitar la presentación (invitación de Calendar/Meet o carteles en los transparentes del DEEC si es presencial).',
          'Luego de exponer, completar el Anexo III (título, datos/DNI, Tutor, Jurado y fecha), firmarlo y enviarlo en PDF al Tutor y a los 3 Jurados para sus firmas — idealmente online con firma digital (ej. Smallpdf / Sign.com).',
        ],
        tutor: [
          'Dar su consentimiento cuando el grado de avance sea suficiente para el seminario.',
          'Acompañar la exposición, revisar y firmar el Anexo III en PDF que envía el alumno.',
          'Si queda "Aprobado con observaciones", controlar que se cumplan antes de la entrega final. Si queda "Desaprobado", verificar correcciones y definir cuándo fijar nueva fecha.',
        ],
        institucional: [
          'Encargado de TG / DEEC: recibe y archiva el Anexo III firmado en el expediente digital del Trabajo de Graduación.',
        ],
        jurado: [
          'Acuerda día y horario con alumno y Tutor.',
          'Asiste y evalúa la exposición del Seminario de Avance (virtual por Meet o presencial).',
          'Emite dictamen (Aprobado sin obs / Con obs / Desaprobado) y firma el Anexo III en PDF.',
        ],
      },
      entregables: [
        'Presentación oral del Seminario de Avance.',
        'Carteles de difusión en los transparentes del DEEC.',
        'Ficha de Evaluación de Seminario (Anexo III) firmada por alumno(s), tutor(es) y Jurado.',
      ],
      checklist: [
        { id: 'c4-1', text: 'Tengo el visto bueno del Tutor para rendir el Seminario de Avance.' },
        { id: 'c4-2', text: 'Coordiné por correo fecha y horario con Tutor y Jurado (puede ser virtual por Google Meet o presencial).' },
        { id: 'c4-3', text: 'Envié invitación de Calendar/Meet (o reservé aula y difundí en el DEEC si es presencial).' },
        { id: 'c4-4', text: 'Luego del seminario, completé y envié el Anexo III en PDF (idealmente online con firma digital, ej. Smallpdf / Sign.com) para que lo firmen Tutor y los 3 Jurados.' },
        { id: 'c4-5', text: 'Aprobé el Seminario y verifiqué que pasen al menos 60 días corridos antes de pedir la mesa final.' },
      ],
      tips: [
        '¡Clave práctica! Apenas terminás el Seminario de Avance, completá vos el Anexo III con tus datos/DNI, Tutor, Jurado y fecha, y mandalo en PDF a firmar online (ej. Smallpdf / Sign.com) a tu Tutor y a los 3 Jurados: así todos firman rápido y no queda colgado en correos sueltos.',
        'No dejes el Seminario para el final: tienen que pasar al menos 60 días corridos entre el Seminario de Avance y el pedido de mesa examinadora.',
        'Si el Seminario resulta desaprobado (observaciones de fondo), para la nueva fecha hay que adjuntar una copia nueva en blanco del Anexo III.',
      ],
      links: [
        { label: 'Descargar Anexo III (DOCX oficial)', urlKey: 'anexo3' },
        { label: 'Reglamento Punto 2.3.1 (PDF)', urlKey: 'reglamento' },
      ],
      keywords: 'anexo 3 anexo III seminario avance 60 dias corridos jurado carteles deec carpeta observaciones desaprobado',
    },
    {
      id: 'etapa-5',
      number: 5,
      shortTitle: 'Informe y Jurado',
      title: 'Redacción del Informe Final y Conformidad del Jurado',
      subtitle: 'Cumplí el formato del Apartado 4, entregá el informe al Jurado y esperá su visto bueno (máx. 15 días).',
      plazoBadge: 'Jurado: máx. 15 días corridos',
      anexo: 'Apartado 4 del Reglamento',
      articulos: 'Puntos 2.4 (1 y 2) y 4 del Reglamento',
      summary:
        'Una vez que tu Tutor revisa el cumplimiento de todos los objetivos y da conformidad al Informe Final, entregás una copia a cada miembro del Jurado (en PDF o impreso, consensuado con cada uno). El Jurado tiene hasta 15 días corridos para expedirse.',
      responsables: {
        alumno: [
          'Redactar el Informe Final respetando todas las pautas de formato y estructura del Apartado 4 (usá el checklist de formato de esta guía).',
          'Preparar el software desarrollado incluyendo todo el código fuente en soporte informático.',
          'Acordar con cada miembro del Jurado y con el Tutor si prefieren recibir el borrador en PDF o impreso, y entregárselo.',
          'Realizar ajustes menores si el Jurado los solicita antes de dar conformidad.',
        ],
        tutor: [
          'Revisar el cumplimiento integral de los objetivos (y de observaciones del seminario, si hubo).',
          'Dar conformidad al informe habilitando el envío al Jurado.',
          'Recibir la comunicación fidedigna de conformidad de cada miembro del Jurado.',
        ],
        institucional: [
          'Encargado de TG (`tg.computacion@herrera.unt.edu.ar`): queda en copia del envío del Informe Final para seguimiento de plazos.',
        ],
        jurado: [
          'Recibe el Informe Final en PDF y dispone de hasta 15 días corridos para evaluarlo.',
          'Comunica su conformidad al Tutor o señala correcciones menores antes de la defensa (pasados 15 días corridos sin respuesta, el reglamento considera la conformidad otorgada).',
        ],
      },
      entregables: [
        'Informe Final completo cumpliendo formato oficial (DIN A4, márgenes, fuente, encabezados, portada, capítulos, bibliografía).',
        'Copia digital (PDF) o impresa entregada a cada Jurado y al Tutor.',
        'Conformidad del Jurado comunicada al Tutor.',
      ],
      checklist: [
        { id: 'c5-1', text: 'El Tutor revisó y dio conformidad a la versión final del informe (y repositorios/código).' },
        { id: 'c5-2', text: 'Controlé todo el checklist de formato del Apartado 4 (márgenes, fuente, portada, pies de página).' },
        { id: 'c5-3', text: 'Envié el Informe Final en PDF por correo a los 3 Jurados, Tutor y tg.computacion@herrera.unt.edu.ar.' },
        { id: 'c5-4', text: 'Recibimos la conformidad de los 3 jurados (o se cumplieron los 15 días corridos).' },
      ],
      tips: [
        'En la práctica actual el borrador final se envía en PDF por correo a los 3 evaluadores con copia al Tutor y a tg.computacion@herrera.unt.edu.ar (el código/instaladores suelen compartirse por GitHub o Google Drive).',
        'El correo de envío deja constancia exacta de la fecha para el plazo reglamentario de 15 días corridos.',
        'Si iniciaste el trabajo sin correlativas por excepción, al momento de la presentación final debés tener todas las correlatividades cumplidas.',
      ],
      links: [
        { label: 'Pautas de Formato — Apartado 4 (PDF)', urlKey: 'reglamento' },
      ],
      keywords: 'informe final formato a4 margenes portada jurado conformidad 15 dias corridos silencio positivo pdf',
    },
    {
      id: 'etapa-6',
      number: 6,
      shortTitle: 'Anexo IV y Mesa',
      title: 'Pedido de Mesa Examinadora y Entrega Formal (Anexo IV)',
      subtitle: 'Firmas en orden, copias reglamentarias, carteles y presentación 3 días hábiles antes de la defensa.',
      plazoBadge: 'Mín. 3 días hábiles antes',
      anexo: 'Anexo IV',
      articulos: 'Punto 2.4 (3 al 7) y Anexo IV del Reglamento',
      summary:
        'Con la conformidad del Jurado, coordinan lugar, día y hora de la defensa. Se completa el Anexo IV, se junta la cadena de firmas en el orden exacto y se entregan las copias reglamentarias y carteles para que Dirección Alumnos genere el Acta de Examen.',
      responsables: {
        alumno: [
          'Coordinar con el Jurado y el Tutor el lugar, día y hora de la presentación final.',
          'Completar el Anexo IV y hacerlo firmar en este orden exacto: 1) Tutor → 2) los 3 miembros del Jurado.',
          'Entregar al Encargado de TG: Anexo IV firmado + 1 copia impresa anillada (A4 simple faz, tapa plástico traslúcido, contratapa plástica) + 2 copias digitales (CD/DVD en PDF) + 1 PDF para archivo digital + código fuente en soporte informático + copia para cada Tutor + mínimo 5 carteles impresos.',
          'Pegar los carteles de difusión en los transparentes del DEEC.',
          'Una vez que firmen el Encargado y el Director de Carrera, entregar el Anexo IV y el informe impreso en la Secretaría del DEEC (al menos 3 días hábiles antes de la defensa).',
        ],
        tutor: [
          'Firmar primero el Anexo IV (el pedido de mesa está redactado en carácter de Tutor por el DEEC).',
          'Indicar si desea su copia del informe en formato digital o impreso.',
        ],
        institucional: [
          'Encargado de TG: controla que el informe cumpla el formato del Apartado 4 (si no cumple, puede pedir ajustes antes de liberar el Anexo IV) y firma la carpeta.',
          'Director de Carrera: firma el Anexo IV.',
          'Secretaría del DEEC / Cómputos y Dirección Alumnos: gestionan el reporte de tesis en SIU Guaraní con mínimo 3 días hábiles de anticipación y generan el Acta de Examen.',
        ],
        jurado: [
          'Coordina con alumno y Tutor el día, horario y aula de la defensa.',
          'Firma el Anexo IV (luego del Tutor) habilitando el pedido de mesa examinadora.',
        ],
      },
      entregables: [
        'Anexo IV completo con cadena de firmas: Tutor → 3 Jurados → Encargado TG → Director de Carrera.',
        '1 copia impresa anillada A4 simple faz (tapa traslúcida) → Biblioteca del DEEC.',
        '2 copias digitales (CD o DVD) en PDF → Biblioteca Central FACET y Carrera Ing. en Computación.',
        '1 copia en PDF al Encargado de TG (archivo digital y publicación web opcional) + copia para cada Tutor.',
        'Todo el software desarrollado + código fuente en soporte informático junto a cada informe.',
        'Mínimo 5 carteles impresos pegados en los transparentes del DEEC.',
      ],
      checklist: [
        { id: 'c6-1', text: 'Coordinamos por correo fecha, hora y aula (ej. Audiovisuales Block 3 o Lab. de Redes) con Tutor y Jurado.' },
        { id: 'c6-2', text: 'El Anexo IV está firmado en PDF (firma digital o presencial) por Tutor y los 3 Jurados en orden.' },
        { id: 'c6-3', text: 'Envié la documentación final y consulté por la versión final de biblioteca / difusión (FACET Informa o carteles).' },
        { id: 'c6-4', text: 'El Encargado / Director aprobaron el Anexo IV y el Departamento gestionó el Acta en SIU Guaraní (≥ 3 días hábiles antes).' },
      ],
      tips: [
        'En la práctica actual el Anexo IV se firma digitalmente en PDF (ej. vía Smallpdf) y el Departamento tramita la planilla/Acta de Examen en SIU Guaraní ante Cómputos y Dirección Alumnos. La difusión institucional suele salir por FACET Informa.',
        'Aunque el reglamento 2015 menciona CD/DVD y 5 carteles impresos, confirmá antes con tg.computacion@herrera.unt.edu.ar qué formato final piden hoy para la copia de biblioteca.',
        '¡Ojo con el formato del Apartado 4! Si hay errores de formato pueden pedirte ajustes antes de liberar el Anexo IV.',
      ],
      links: [
        { label: 'Descargar Anexo IV (PDF oficial)', urlKey: 'anexo4' },
        { label: 'Página oficial de Modelos y Anexos', urlKey: 'modelos' },
      ],
      keywords: 'anexo 4 anexo IV mesa examinadora firmas 3 dias habiles acta examen secretaria deec direccion alumnos cd dvd anillado carteles codigo fuente',
    },
    {
      id: 'etapa-7',
      number: 7,
      shortTitle: 'Defensa Final',
      title: 'Presentación y Defensa del Trabajo de Graduación',
      subtitle: 'Exposición pública ante el Tribunal Examinador, evaluación final y cierre del Acta de Examen.',
      plazoBadge: '¡Último paso!',
      anexo: 'Acta de Examen',
      articulos: 'Punto 2.4 y Anexo I (criterios)',
      summary:
        'Llegó el día de la defensa pública. Exponés tu trabajo (y demostración del software/hardware si corresponde) ante los 3 docentes del Jurado y tu Tutor. Al finalizar, el Tribunal delibera, califica y firma el Acta de Examen generada por Dirección Alumnos.',
      responsables: {
        alumno: [
          'Asistir con anticipación al aula/laboratorio asignado y probar proyector, demo y respaldo offline.',
          'Exponer claramente objetivos, metodología, diferenciación (si aplica), desarrollo, pruebas y conclusiones.',
          'Responder las preguntas del Tribunal Examinador.',
        ],
        tutor: [
          'Acompañar la presentación del alumno/grupo ante el Tribunal.',
        ],
        institucional: [
          'Secretaría DEEC / Dirección Alumnos: registra el Acta de Examen aprobada en tu historia académica.',
        ],
        jurado: [
          'Asiste a la exposición pública, evalúa el producto, el informe y la defensa oral, y realiza preguntas técnicas.',
          'Delibera, califica (puede considerar también el cumplimiento del cronograma) y firma el Acta de Examen.',
        ],
      },
      entregables: [
        'Exposición oral y demostración del proyecto.',
        'Acta de Examen firmada por el Tribunal Examinador.',
      ],
      checklist: [
        { id: 'c7-1', text: 'Confirmé que Dirección Alumnos generó el Acta de Examen para la fecha acordada.' },
        { id: 'c7-2', text: 'Preparé la presentación y una demo con respaldo offline (por si falla internet).' },
        { id: 'c7-3', text: '¡Defendí mi Trabajo de Graduación ante el Jurado!' },
      ],
      tips: [
        'El Anexo I aclara que el Jurado puede tener en cuenta en la calificación la comparación entre la duración estimada inicialmente y el tiempo real empleado.',
        'Si es tu última materia, consultá luego en Dirección Alumnos los pasos administrativos para iniciar el trámite del título.',
      ],
      links: [
        { label: 'Reglamento Oficial 2015 (PDF)', urlKey: 'reglamento' },
        { label: 'Ver defensas anteriores en YouTube', urlKey: 'youtubePlaylist' },
      ],
      keywords: 'defensa presentacion final tribunal jurado acta examen calificacion nota graduacion recibirse videos youtube',
    },
  ],

  wizard: [
    {
      id: 'q1',
      question: '¿Ya tenés el tema definido y un Tutor confirmado del Claustro de Ing. en Computación?',
      yesNext: 'q2',
      noStage: 'etapa-1',
    },
    {
      id: 'q2',
      question: '¿Ya presentaste el Anexo I y tu Estado Académico al Encargado de Trabajos de Graduación?',
      yesNext: 'q3',
      noStage: 'etapa-2',
    },
    {
      id: 'q3',
      question: '¿La Comisión Académica ya aprobó tu propuesta (Anexo II) y te asignó los 3 Jurados?',
      yesNext: 'q4',
      noStage: 'etapa-3',
    },
    {
      id: 'q4',
      question: '¿Ya rendiste y aprobaste el Seminario de Avance (Anexo III)?',
      yesNext: 'q5',
      noStage: 'etapa-4',
    },
    {
      id: 'q5',
      question: '¿Ya entregaste el Informe Final al Jurado y tenés su conformidad (o pasaron 15 días corridos)?',
      yesNext: 'q6',
      noStage: 'etapa-5',
    },
    {
      id: 'q6',
      question: '¿Ya presentaste el Anexo IV firmado en Secretaría del DEEC (con al menos 3 días hábiles de anticipación)?',
      yesStage: 'etapa-7',
      noStage: 'etapa-6',
    },
  ],

  documents: [
    {
      id: 'doc-reglamento',
      badge: 'Normativa Principal',
      title: 'Reglamento de Trabajos de Graduación (2015)',
      format: 'PDF oficial · 15 págs.',
      description: 'Documento oficial vigente que rige todo el proceso, plazos, roles, formato del informe y anexos I a IV.',
      urlKey: 'reglamento',
      highlight: true,
    },
    {
      id: 'doc-anexo1',
      badge: 'Etapa 2',
      title: 'Anexo I — Ficha de Presentación',
      format: 'DOCX oficial (FACET)',
      description: 'Formulario para proponer el Trabajo de Graduación ante el Encargado y la Comisión Académica.',
      urlKey: 'anexo1',
    },
    {
      id: 'doc-anexo2',
      badge: 'Etapa 3 (Interno)',
      title: 'Anexo II — Constancia de Aprobación y Jurado',
      format: 'Incluido en Reglamento PDF (págs. 12–13)',
      description: 'Lo completan la Comisión Académica, el Director de Carrera y el Encargado al aprobar la propuesta y designar Jurado.',
      urlKey: 'reglamento',
    },
    {
      id: 'doc-anexo3',
      badge: 'Etapa 4',
      title: 'Anexo III — Evaluación de Seminario de Avance',
      format: 'DOCX oficial (FACET)',
      description: 'Ficha que completa y firma el Jurado el día de tu Seminario de Avance (llevar en blanco si se rinde nuevamente).',
      urlKey: 'anexo3',
    },
    {
      id: 'doc-anexo4',
      badge: 'Etapa 6',
      title: 'Anexo IV — Pedido de Mesa Examinadora',
      format: 'PDF oficial (FACET)',
      description: 'Ficha final que firman Tutor → Jurados → Encargado → Director de Carrera para solicitar el Acta de Examen.',
      urlKey: 'anexo4',
    },
    {
      id: 'doc-modelos',
      badge: 'Portal Oficial',
      title: 'Modelos de Notas, Fichas y Anexos (TG y PPS)',
      format: 'Web oficial FACET – UNT',
      description: 'Sección oficial con todas las descargas actualizadas de Trabajo de Graduación y Práctica Profesional Supervisada.',
      urlKey: 'modelos',
    },
    {
      id: 'doc-reglamentos',
      badge: 'Portal Oficial',
      title: 'Sección de Reglamentos de la Carrera',
      format: 'Web oficial FACET – UNT',
      description: 'Acceso al Plan de Estudio 2005 Modificado, Reglamento de TG, Reglamento de PPS y Suficiencia de Inglés.',
      urlKey: 'seccionReglamentos',
    },
    {
      id: 'doc-plan2005',
      badge: 'Correlativas',
      title: 'Plan de Estudio y Correlativas',
      format: 'Web oficial FACET – UNT',
      description: 'Para verificar las correlatividades exigidas para iniciar y presentar el Trabajo de Graduación.',
      urlKey: 'correlativas',
    },
    {
      id: 'doc-autoridades',
      badge: 'Contactos Oficiales',
      title: 'Autoridades y Comisión Académica',
      format: 'Web oficial FACET – UNT',
      description: 'Consultá acá quién es el Director de Carrera actual y los integrantes vigentes de la Comisión Académica.',
      urlKey: 'autoridades',
    },
    {
      id: 'doc-docentes',
      badge: 'Claustro IC',
      title: 'Docentes de Ingeniería en Computación',
      format: 'Web oficial FACET – UNT',
      description: 'Listado oficial de docentes del claustro de la carrera para buscar y contactar a tu posible Tutor.',
      urlKey: 'docentes',
    },
    {
      id: 'doc-deec',
      badge: 'Departamento',
      title: 'Sitio oficial del DEEC (Secretaría)',
      format: 'Web oficial FACET – UNT',
      description: 'Información y medios de contacto actualizados del Departamento de Electricidad, Electrónica y Computación.',
      urlKey: 'deec',
    },
    {
      id: 'doc-sitio-carrera',
      badge: 'Portal Carrera',
      title: 'Web Oficial de Ing. en Computación',
      format: 'Web oficial FACET – UNT',
      description: 'Novedades, horarios, laboratorios y avisos oficiales de la carrera en la FACET – UNT.',
      urlKey: 'sitioCarrera',
    },
    {
      id: 'doc-catedra-ingsoft',
      badge: 'Cátedra',
      title: 'Cátedra de Ingeniería en Software',
      format: 'Web oficial FACET – UNT',
      description: 'Sitio oficial de la Cátedra de Ingeniería en Software (DEEC · FACET – UNT).',
      urlKey: 'catedraIngSoft',
    },
  ],

  exceptions: [
    {
      id: 'exc-prorroga',
      category: 'Plazos',
      title: 'Se venció (o está por vencer) el plazo de 1 año',
      whoStarts: 'El Tutor (la redacta y la envía; firmada por Tutor y Alumno)',
      target: 'Comisión Académica (vía tg.computacion@herrera.unt.edu.ar)',
      article: 'Punto 2.3.2',
      summary: 'A nivel de excepción, el Tutor debe solicitar a la Comisión Académica una ampliación de plazo (hasta 6 meses según Reglamento 2015) si el trabajo sigue vigente. No la envía el alumno por su cuenta.',
      steps: [
        'El Tutor evalúa si el proyecto sigue vigente y amerita continuar.',
        'El Tutor redacta la nota dirigida a la Comisión Académica explicando el origen del retraso y pidiendo la ampliación del plazo (máx. 6 meses).',
        'La nota lleva firma del Tutor y del Alumno (a modo de compromiso), y la envía el Tutor a la Comisión Académica (tg.computacion@herrera.unt.edu.ar).',
        'La Comisión Académica resuelve si aprueba o no, y el Encargado de TG comunica la decisión.',
        'Atención: si la Comisión rechaza la prórroga, deberás iniciar un Trabajo de Graduación nuevo desde cero.',
      ],
      templateId: 'tpl-prorroga',
    },
    {
      id: 'exc-correlativas',
      category: 'Requisitos',
      title: 'Querés empezar sin tener todas las correlativas',
      whoStarts: 'Tutor (mediante nota justificativa)',
      target: 'Encargado de TG / Comisión Académica',
      article: 'Puntos 1 y 2.1',
      summary: 'Se permite excepcionalmente iniciar investigación/desarrollo (por ejemplo, para aspirar a una Beca de Investigación o Fin de Estudio).',
      steps: [
        'Acordá con tu Tutor el motivo excepcional (ej. beca del Ministerio o investigación).',
        'El Tutor redacta y firma una nota justificando el incumplimiento temporal de las correlativas.',
        'Adjuntás esa nota junto a tu Estado Académico y el Anexo I al presentar la carpeta.',
        'Importante: al momento de la presentación final del Trabajo, sí o sí deberás tener todas las correlatividades aprobadas.',
      ],
      templateId: 'tpl-correlativas',
    },
    {
      id: 'exc-propuesta-obs',
      category: 'Evaluación',
      title: 'La propuesta (Anexo I) quedó "Con observaciones" o "Desaprobada"',
      whoStarts: 'Alumno junto con el Tutor',
      target: 'Encargado de TG',
      article: 'Punto 2.2',
      summary: 'La Comisión devuelve la carpeta al Estudiante y al Tutor con los motivos detallados en la ficha.',
      steps: [
        'Retirá la carpeta devuelta y revisá con tu Tutor las observaciones de la Comisión Académica.',
        'Corregí las observaciones puntuales (o reformulá toda la presentación si fue desaprobada).',
        'Volvé a iniciar el trámite presentando nuevamente la carpeta al Encargado de Trabajos de Graduación.',
      ],
    },
    {
      id: 'exc-seminario-obs',
      category: 'Evaluación',
      title: 'El Seminario de Avance quedó "Con observaciones" o "Desaprobado"',
      whoStarts: 'Tutor (control) y Alumno (corrección)',
      target: 'Jurado',
      article: 'Punto 2.3.1',
      summary: 'El procedimiento cambia según si las observaciones son menores o de fondo.',
      steps: [
        'Si fue "Aprobado con observaciones": seguís desarrollando y el Tutor es responsable de controlar que todas las observaciones estén cumplidas al finalizar el trabajo.',
        'Si fue "Desaprobado" (observaciones de fondo): debés corregirlas bajo control del Tutor, quien indicará cuándo estás listo para fijar una nueva fecha con el Jurado.',
        'Para la nueva fecha de seminario hay que adjuntar una copia nueva en blanco de la ficha del Anexo III.',
      ],
    },
    {
      id: 'exc-jurado-demora',
      category: 'Plazos',
      title: 'El Jurado tarda más de 15 días en dar conformidad al Informe Final',
      whoStarts: 'Alumno y Tutor',
      target: 'Jurado / Encargado de TG',
      article: 'Punto 2.4 (ítem 2)',
      summary: 'El reglamento contempla silencio positivo pasado el plazo de 15 días corridos.',
      steps: [
        'Verificá que hayan pasado más de 15 días corridos desde la entrega fehaciente del informe a cada miembro del Jurado.',
        'Según el Punto 2.4.2, pasado ese plazo sin que el Jurado se expida, se considera que la conformidad está otorgada.',
        'Coordiná con tu Tutor para contactar cordialmente al Jurado y avanzar con la fecha de defensa y firma del Anexo IV.',
      ],
    },
    {
      id: 'exc-tutor-externo',
      category: 'Tutores y Ámbito',
      title: 'Trabajo en empresa / ámbito laboral o con Tutor-Externo',
      whoStarts: 'Alumno y Tutor del Claustro',
      target: 'Comisión Académica (junto con Anexo I)',
      article: 'Puntos 3 y 6',
      summary: 'Si trabajás en una empresa o un profesional externo aporta el tema, siempre necesitás un Tutor del claustro de IC.',
      steps: [
        'Designá obligatoriamente un Tutor miembro del Claustro de Profesores de Ing. en Computación.',
        'Si el trabajo se realiza en un ámbito laboral/externo, se exige además un Co-Tutor externo perteneciente a ese ámbito.',
        'El Tutor-Externo debe acreditar conocimientos equivalentes a Ing. en Computación o posgrado en el área y ser aprobado por la Comisión Académica (antes o en el mismo acto que el Anexo I).',
      ],
    },
    {
      id: 'exc-otra-carrera',
      category: 'Casos Especiales',
      title: 'Trabajo conjunto con un alumno de otra carrera de la FACET',
      whoStarts: 'Alumno de IC + Tutor de IC',
      target: 'Comisiones Académicas de ambas carreras',
      article: 'Punto 6',
      summary: 'Es posible hacer trabajos interdisciplinarios, pero el alumno de IC se rige por este reglamento.',
      steps: [
        'Se debe designar obligadamente un Tutor por parte de Ingeniería en Computación.',
        'El estudiante de Ingeniería en Computación debe cumplir todos los pasos y plazos de este reglamento.',
        'El Jurado se define de común acuerdo entre las Comisiones Académicas de ambas carreras.',
      ],
    },
    {
      id: 'exc-formato-retenido',
      category: 'Entrega Final',
      title: 'El Encargado rechaza el formato del Informe al presentar el Anexo IV',
      whoStarts: 'Alumno',
      target: 'Encargado de TG',
      article: 'Punto 2.4 (ítem 4.d)',
      summary: 'Si el informe incumple las pautas del Apartado 4, el Encargado retiene el Anexo IV.',
      steps: [
        'Corregí las observaciones de formato (márgenes, fuente, encabezados, portada, anillado, etc.) indicadas por el Encargado.',
        'Tené presente que la retención del Anexo IV puede obligar a reprogramar la fecha de defensa (porque Secretaría DEEC exige 3 días hábiles previos).',
      ],
    },
    {
      id: 'exc-cambio-jurado',
      category: 'Casos Especiales',
      title: 'Cambio o reemplazo de un miembro del Jurado',
      whoStarts: 'Tutor y/o Alumno (nota formal por correo)',
      target: 'Comisión Académica / Dirección de Carrera (vía tg.computacion@herrera.unt.edu.ar)',
      article: 'Punto 6 (resolución por Comisión Académica)',
      summary: 'Si algún docente del Tribunal Examinador no puede continuar (licencia, jubilación, viaje prolongado o imposibilidad de evaluar), la Comisión Académica designa un reemplazante.',
      steps: [
        'Informá primero a tu Tutor la dificultad con el miembro del Jurado designado.',
        'El Tutor (o junto al alumno) eleva una nota/correo a tg.computacion@herrera.unt.edu.ar dirigida a la Comisión Académica solicitando el reemplazo de ese miembro del Tribunal y explicando el motivo.',
        'La Comisión Académica designa un nuevo docente del claustro y notifica la nueva conformación del Jurado para continuar con el Seminario o la Defensa.',
      ],
    },
    {
      id: 'exc-cambio-tutor',
      category: 'Casos Especiales',
      title: 'Cambio de Tutor, renuncia de integrante o caso no contemplado',
      whoStarts: 'Alumno y/o Tutor (nota formal)',
      target: 'Comisión Académica de Ing. en Computación',
      article: 'Punto 6 (cláusula residual)',
      summary: 'Cualquier situación extraordinaria no prevista expresamente en el reglamento la resuelve la Comisión Académica.',
      steps: [
        'Conversá la situación primero con tu Tutor (o con el Encargado de Trabajos de Graduación si el problema es con el Tutor).',
        'Presentá una nota formal dirigida a la Comisión Académica explicando el motivo y la propuesta de solución (por ejemplo, nuevo Tutor del claustro aceptando el rol con su firma).',
        'Aguardá la resolución de la Comisión para continuar con el expediente actualizado.',
      ],
    },
  ],

  formatChecklist: [
    { id: 'fmt-1', group: 'Página y Márgenes', text: 'Tamaño de hoja DIN A4 (21 cm × 29,7 cm), impreso a simple faz.' },
    { id: 'fmt-2', group: 'Página y Márgenes', text: 'Márgenes: Arriba 2,54 cm · Abajo 2,54 cm · Izquierda 3,17 cm · Derecha 3,17 cm.' },
    { id: 'fmt-3', group: 'Página y Márgenes', text: 'Encabezamiento a 1,2 cm del borde superior (con el nombre del Trabajo y opcionalmente autor/es).' },
    { id: 'fmt-4', group: 'Página y Márgenes', text: 'Pie de página a 1,25 cm del borde inferior (nombre de sección/capítulo + número de hoja en margen derecho).' },
    { id: 'fmt-5', group: 'Tipografía y Estilo', text: 'Redacción preferentemente impersonal y en español (términos en otro idioma en cursiva).' },
    { id: 'fmt-6', group: 'Tipografía y Estilo', text: 'Fuente del cuerpo: Times New Roman o Arial, tamaño 11 o 12, interlineado sencillo (10 pt).' },
    { id: 'fmt-7', group: 'Tipografía y Estilo', text: 'Sin negritas, subrayados ni atributos en el cuerpo del texto (solo cursivas para términos en otro idioma).' },
    { id: 'fmt-8', group: 'Portada Obligatoria', text: 'Incluye los 9 ítems: Universidad–Facultad–Depto, Carrera, "Trabajo de Graduación", Título (idéntico a Anexo I), Autor(es), CX/Libreta, Tutor(es) y rol, Cátedra/Lab (optativo), Año y Mes.' },
    { id: 'fmt-9', group: 'Estructura', text: 'Orden: Portada → (Agradecimientos / Dedicatorias / Prólogo optativos) → Tabla de Contenido → Capítulos (Introducción-Objetivos, Desarrollo, Conclusiones) → Bibliografía → (Anexos / Glosario optativos).' },
    { id: 'fmt-10', group: 'Figuras, Tablas y Ecuaciones', text: 'Figuras centradas, numeradas por capítulo ("Fig. 3.1") con leyenda ABAJO; sin rotar la página. Si hay color, la copia impresa también debe ir en color.' },
    { id: 'fmt-11', group: 'Figuras, Tablas y Ecuaciones', text: 'Tablas centradas, numeradas consecutivamente con leyenda ARRIBA. Ecuaciones con editor, justificadas a la izquierda y numeradas entre paréntesis a la izquierda.' },
    { id: 'fmt-12', group: 'Encuadernado y Soporte', text: '1 copia impresa anillada con cubierta protectora de plástico traslúcido (se debe ver la portada) y contratapa plástica + código fuente en soporte informático.' },
  ],

  pps: {
    summary:
      'La Práctica Profesional Supervisada (PPS) es una actividad curricular obligatoria de Ingeniería en Computación (FACET – UNT) donde aplicás tus conocimientos frente a problemas reales en una empresa, organismo público/privado o laboratorio de I+D de la UNT.',
    highlights: [
      { icon: '⏱️', label: 'Duración obligatoria', value: '200 horas totales' },
      { icon: '📅', label: 'Régimen mínimo', value: 'Mín. 4 horas diarias' },
      { icon: '📚', label: 'Requisito académico', value: 'Módulos I al VII aprobados' },
      { icon: '🏢', label: 'Dónde se realiza', value: 'Empresas, org. públicos o Labs. UNT' },
    ],
    steps: [
      {
        number: 1,
        when: 'Antes de empezar',
        title: 'Chequeá requisitos y elegí lugar + Tutores',
        what: 'Verificá tener aprobadas todas las asignaturas de los Módulos I al VII. Definí la empresa/institución (o laboratorio UNT) y acordá un Tutor Docente de la carrera + Tutor por la Institución.',
        whoSigns: 'Sin firmas aún (solo acuerdos previos).',
      },
      {
        number: 2,
        when: 'Inscripción / Admisión',
        title: 'Presentá la Ficha de Admisión (Anexo I)',
        what: 'Completá el Anexo I con datos de la empresa, fechas/horarios propuestos, Plan de Trabajo y Tutor docente propuesto. Presentalo en Secretaría del DEEC para el Responsable de PPS.',
        whoSigns: 'Firman 4 personas: Alumno, Tutor por la Universidad, Responsable por la Institución y Tutor por la Institución.',
      },
      {
        number: 3,
        when: 'Aprobación previa',
        title: 'Aprobación del Responsable de PPS y Director',
        what: 'El Responsable de PPS verifica tus condiciones y aprueba, junto con el Director de Carrera, tanto la solicitud como el Tutor Docente propuesto, y te notifica.',
        whoSigns: 'Responsable de PPS y Director de Carrera.',
      },
      {
        number: 4,
        when: 'Antes del primer día de práctica',
        title: 'Firma del Convenio y Seguros',
        what: 'Contactá al responsable por la Facultad para firmar el convenio (convenio marco con la empresa + convenio individual y seguros). Presentá copia del convenio al Responsable de PPS.',
        whoSigns: 'Facultad, Empresa y Alumno (verificado y firmado de conformidad por el Responsable de PPS).',
      },
      {
        number: 5,
        when: 'Durante la práctica',
        title: 'Cumplí las 200 horas de práctica',
        what: 'Desarrollás las tareas acordadas en el Plan de Trabajo (mínimo 4 horas diarias) llevando registro de fechas, horarios, tiempo por tarea y tecnologías/equipos utilizados.',
        whoSigns: 'Seguimiento del Tutor por la Institución y Tutor Docente.',
      },
      {
        number: 6,
        when: 'Al finalizar las 200 hs',
        title: 'Informe Final (Anexo II), Avales y Certificado',
        what: 'Entregás el Informe Final (formato Anexo II) avalado por la institución al Tutor Docente. Una vez aprobado, entregás copia al Responsable de PPS, quien emite el Certificado de Cumplimiento y lo gira a Dirección Alumnos.',
        whoSigns: 'Constancia avalada por Responsable de la Institución → Notas de Tutor Empresa y Tutor Universidad → Certificado firmado por Responsable de PPS y Director de Carrera.',
      },
    ],
    equivalentWork: {
      title: '¿Ya trabajás en sistemas o hiciste una pasantía rentada?',
      article: 'Punto 3 del Reglamento PPS — Actividades Equivalentes',
      desc: 'Si realizás una pasantía rentada, trabajás en tareas afines a Ingeniería en Computación o participaste de una beca de intercambio con trabajo profesional, podés pedir a la Comisión Académica que te lo valide como PPS.',
      action: 'Completá la "Solicitud de validación de un trabajo como PPS" y cumplí los requisitos que te indique la Comisión Académica.',
    },
    formatAnexo2: [
      'Hoja A4 · Tipografía Times New Roman tamaño 12.',
      'Numeración de página en la parte superior derecha.',
      'Márgenes: Derecho 3 cm · Izquierdo 2 cm · Superior 2,5 cm · Inferior 2,5 cm.',
      'Orden inicial: 1ª hoja Carátula (modelo Anexo II) · 2ª hoja copia de Ficha de Admisión · 3ª hoja Índice.',
      'Contenido: 1) Descripción de la Institución · 2) Resumen de tareas (lugar, fechas, horarios, horas por tarea, equipos/software) · 3) Conclusiones · 4) Bibliografía.',
      'Cierre obligatorio: Constancia de la Institución avalada por el responsable sobre lo declarado en el informe.',
    ],
    docs: [
      {
        badge: 'Reglamento Oficial',
        title: 'Reglamento de PPS — Ing. en Computación',
        format: 'PDF oficial · FACET UNT (6 págs.)',
        urlKey: 'ppsReglamento',
        highlight: true,
      },
      {
        badge: 'Paso 2 · Admisión',
        title: 'Anexo I — Ficha de Admisión PPS',
        format: 'Google Doc oficial',
        urlKey: 'ppsAnexo1',
      },
      {
        badge: 'Paso 6 · Cierre',
        title: 'Anexo II — Modelo de Informe de PPS',
        format: 'Google Doc oficial',
        urlKey: 'ppsAnexo2',
      },
      {
        badge: 'Nota Aval',
        title: 'Nota del Tutor Docente (Universidad)',
        format: 'Google Doc oficial',
        urlKey: 'ppsNotaTutorUni',
      },
      {
        badge: 'Nota Aval',
        title: 'Nota del Tutor por la Empresa',
        format: 'Google Doc oficial',
        urlKey: 'ppsNotaTutorEmp',
      },
      {
        badge: 'Trabajo Equivalente',
        title: 'Solicitud de validación de trabajo como PPS',
        format: 'Google Doc oficial',
        urlKey: 'ppsValidacion',
      },
    ],
  },

  titulo: {
    summary:
      'Una vez que defendiste tu Trabajo de Graduación y tenés el 100% del plan de estudios cargado en SIU-Guaraní, estos son los pasos oficiales en la FACET – UNT para tramitar tu Diploma de Grado, Constancia de Título en Trámite y Certificado Analítico.',
    highlights: [
      { icon: '✅', label: 'Requisito inicial', value: '100% cargado en SIU-Guaraní' },
      { icon: '✉️', label: 'Dpto. Egresados', value: 'egresadosfacet@herrera.unt.edu.ar' },
      { icon: '⏱️', label: 'Control de legajo', value: 'Hasta 15 días hábiles' },
      { icon: '📚', label: 'Biblioteca (Res. 1913/19)', value: 'Libre Deuda + PDF del TG' },
    ],
    steps: [
      {
        number: 1,
        when: 'Antes de escribir a Egresados',
        title: 'Controlá el 100% y tus Datos Censales en SIU-Guaraní',
        what: 'Verificá que figure el 100% de la carrera aprobada (incluyendo TG, PPS e Inglés). Actualizá tus datos censales: Apellido y Nombre exactos como en el Acta de Nacimiento, DNI, domicilio completo, email, teléfonos y datos del colegio secundario (si tu colegio no figura en el SIU, avisá por mail).',
      },
      {
        number: 2,
        when: 'Inicio del trámite',
        title: 'Enviá DNI y Acta de Nacimiento a Egresados',
        what: 'Mandá un correo a egresadosfacet@herrera.unt.edu.ar (con nombre completo, DNI, carrera y teléfono) adjuntando en PDF a color (escaneado o foto legible): 1) DNI frente y dorso, y 2) Acta de Nacimiento legalizada y actualizada (antigüedad no mayor a 6 meses, frente y dorso).',
      },
      {
        number: 3,
        when: 'Demora aprox.: hasta 15 días hábiles',
        title: 'Control de actas de examen y legajo',
        what: 'El personal del Departamento de Egresados revisa tus actas de examen y legajo académico. Al finalizar, se contactan con vos por correo electrónico para indicarte cómo continuar.',
      },
      {
        number: 4,
        when: 'Al recibir respuesta de Egresados',
        title: 'Libre Deuda de Biblioteca + Depósito Digital del TG',
        what: 'No debés adeudar libros. Enviá el PDF final de tu Trabajo de Graduación junto con la Licencia de Depósito (Res. 1913/19) a biblcet@herrera.unt.edu.ar con copia al Director de Carrera, y completá el formulario online en bibliotecafacet.com.ar/libredeuda/.',
      },
      {
        number: 5,
        when: 'Cuando te lo indique Egresados',
        title: 'Pago de aranceles en Tesorería FACET',
        what: 'Aboná el arancel de Solicitud de Diploma de Grado en Tesorería de la Facultad (Block 3, Planta Baja, lunes a viernes de 9:00 a 12:00 hs). Consultá siempre el importe actualizado en la web oficial de FACET antes de acercarte.',
      },
      {
        number: 6,
        when: 'Seguimiento online',
        title: 'Seguí el estado de tu Diploma en UNT',
        what: 'Una vez iniciado el expediente, podés consultar en qué etapa se encuentra tu título ingresando al sistema oficial de Consulta de Títulos de la UNT (w3.unt.edu.ar/consultatitulos/).',
      },
    ],
    docs: [
      {
        badge: 'Guía Oficial FACET',
        title: 'Recién Graduado — Trámites de Título',
        format: 'Web oficial FACET – UNT (requisitos y aranceles vigentes)',
        urlKey: 'tramiteTitulo',
        highlight: true,
      },
      {
        badge: 'Paso 4 · Biblioteca',
        title: 'Formulario de Libre Deuda de Biblioteca',
        format: 'bibliotecafacet.com.ar/libredeuda/',
        urlKey: 'libreDeudaBib',
      },
      {
        badge: 'Paso 6 · Seguimiento',
        title: 'Consulta de Estado del Trámite de Título (UNT)',
        format: 'w3.unt.edu.ar/consultatitulos/',
        urlKey: 'consultaTitulos',
      },
    ],
  },

  pastDefenses: [
    {
      id: '8Oq12toyV_U',
      title: 'Complemento para SAP Business One: Intercambio de archivos encriptados',
      authors: 'Eduardo Santiago José Ocaranza Bruhn',
      duration: '43:06',
      role: 'Tutor',
      roleDetail: 'Tutor: Ing. Guillermo Rossi · Jurado: M. Odstrcil, G. Giori, R. Nahas',
    },
    {
      id: 'M409ojmBwTQ',
      title: 'Desarrollo y Despliegue de un Microservicio de Gestión de Usuarios y Restricción de Actividades en Aplicaciones Web',
      authors: 'Santiago Latina y Valentina Perelmut',
      duration: '45:14',
      role: 'Tutor',
      roleDetail: 'Tutores: Mag. Ing. Maximiliano Odstrcil y Mag. Ing. Guillermo Rossi',
    },
    {
      id: 'wN9ARyAeaSU',
      title: 'Plataforma Web Descentralizada Para Intercambio de Criptomonedas',
      authors: 'Leandro Campero, Esteban Román y Joaquín Sas',
      duration: '45:10',
      role: 'Tutor',
      roleDetail: 'Tutores: Ing. Maximiliano Odstrcil e Ing. Guillermo Rossi',
    },
    {
      id: '3CloDXImr24',
      title: 'Sistema de Gestión de Productos Manufacturados',
      authors: 'Ignacio Tomás Álvarez González y Benjamín Boeri',
      duration: '47:56',
      role: 'Jurado',
      roleDetail: 'Jurado: L. Nieto Peñalver, J. Younes y Mag. Ing. Guillermo Rossi',
    },
    {
      id: 'NwQgL_Cd-88',
      title: 'Sistema de gestión para trabajos de graduación y prácticas profesionales supervisadas',
      authors: 'Agustín Carrizo Avellaneda y Matías Benjamín Cascales',
      duration: '35:21',
      role: 'Jurado',
      roleDetail: 'Jurado: L. Nieto Peñalver, G. Giori y Mag. Ing. Guillermo Rossi',
    },
    {
      id: 'dhurai7x8YA',
      title: 'Banco Óptico Simulado (BancOpS)',
      authors: 'Gerónimo Vargas Herrera',
      duration: '39:42',
      role: 'Jurado',
      roleDetail: 'Jurado: N. Majorel Padilla, G. Giori y Mag. Ing. Guillermo Rossi',
    },
  ],

  templates: [
    {
      id: 'tpl-tutor',
      tag: 'Etapa 1 · Correo',
      title: 'Pedido de dirección a un posible Tutor',
      toLabel: 'Docente del Claustro de Ing. en Computación',
      subject: 'Consulta sobre dirección de Trabajo de Graduación – {{ALUMNO}}',
      body: `Estimado/a Prof. {{TUTOR}}:

Me pongo en contacto con Ud. porque estoy en condiciones de iniciar mi Trabajo de Graduación de Ingeniería en Computación (CX: {{CX}}) y me gustaría consultarle si tendría disponibilidad para dirigirlo como Tutor.

La idea preliminar del proyecto es: "{{TITULO}}".
Breve descripción del problema / alcance: [Completar en 3–4 líneas el objetivo principal y las tecnologías o áreas involucradas].

Si le interesa la propuesta, quedo a disposición para coordinar una breve reunión (presencial o virtual) para conversar detalles y definir si es viable avanzar con el Anexo I.

Muchas gracias por su tiempo.
Saludos cordiales,
{{ALUMNO}}
CX: {{CX}} · Ingeniería en Computación (FACET – UNT)`,
    },
    {
      id: 'tpl-correlativas',
      tag: 'Etapa 1–2 · Nota formal',
      title: 'Nota del Tutor justificando inicio sin correlativas',
      toLabel: 'Comisión Académica de Ing. en Computación (vía Encargado de TG)',
      subject: 'Solicitud de inicio excepcional de Trabajo de Graduación sin correlativas completas – {{ALUMNO}}',
      body: `San Miguel de Tucumán, {{FECHA}}

Sres. Miembros de la Comisión Académica
Carrera de Ingeniería en Computación – FACET – UNT
PRESENTE

En mi carácter de Docente Tutor del Trabajo de Graduación titulado "{{TITULO}}", me dirijo a Uds. a fin de solicitar, con carácter de excepción conforme al Punto 1 del Reglamento vigente, autorización para que el/la alumno/a {{ALUMNO}} (CX: {{CX}}) inicie el proceso de investigación y desarrollo del mencionado proyecto aun sin contar actualmente con la totalidad de las asignaturas correlativas exigidas por el plan de estudios.

Motivo de la excepción: [Ej.: postulación a Beca de Investigación / Beca de Fin de Estudio / continuidad de proyecto de laboratorio, detallar brevemente].

Se deja expresa constancia de que el/la estudiante cumplirá con la totalidad de las correlatividades exigidas al momento de la presentación del Trabajo Final.

Sin otro particular, saludo a Uds. muy atentamente.

_____________________________
{{TUTOR}}
Docente Tutor – Claustro de Ingeniería en Computación`,
    },
    {
      id: 'tpl-seminario',
      tag: 'Etapa 4 · Correo',
      title: 'Coordinación de fecha para Seminario de Avance',
      toLabel: 'Miembros del Jurado (3 docentes) con copia al Tutor',
      subject: 'Coordinación de Seminario de Avance – TG "{{TITULO}}"',
      body: `Estimados/as integrantes del Tribunal Examinador:

Junto con mi Tutor, {{TUTOR}}, nos ponemos en contacto para coordinar día y horario para la presentación del Seminario de Avance de mi Trabajo de Graduación titulado "{{TITULO}}" (Alumno: {{ALUMNO}}, CX: {{CX}}).

Les proponemos las siguientes opciones de disponibilidad:
- Opción 1: [Día / Fecha / Horario]
- Opción 2: [Día / Fecha / Horario]
- Opción 3: [Día / Fecha / Horario]

Una vez confirmada la fecha, realizaremos la difusión correspondiente en los transparentes del DEEC y gestionaremos la carpeta para el completado del Anexo III.

Quedamos atentos a su respuesta. Muchas gracias.
Saludos cordiales,
{{ALUMNO}} (CX: {{CX}})
CC: {{TUTOR}} (Tutor)`,
    },
    {
      id: 'tpl-informe-jurado',
      tag: 'Etapa 5 · Correo',
      title: 'Envío del Informe Final al Jurado para conformidad',
      toLabel: 'Miembros del Jurado (3 docentes) con copia al Tutor y tg.computacion@herrera.unt.edu.ar',
      subject: 'Informe del Trabajo de Graduación – "{{TITULO}}"',
      body: `Estimados/as integrantes del Tribunal Examinador:

Con el visto bueno de mi Tutor, {{TUTOR}}, les hago entrega de la versión final del informe de mi Trabajo de Graduación titulado "{{TITULO}}" (Alumno: {{ALUMNO}}, CX: {{CX}}), en formato PDF adjunto (y enlace al repositorio/código fuente: [Link si corresponde]).

Conforme al Punto 2.4 del Reglamento de Trabajos de Graduación, quedamos atentos a sus observaciones y/o conformidad dentro del plazo reglamentario de 15 días corridos, para luego coordinar la fecha de defensa y completar las firmas del Anexo IV.

En caso de preferir una copia impresa, por favor avísenme y se la acerco a la brevedad.

Muchas gracias por su tiempo y dedicación.
Saludos cordiales,
{{ALUMNO}} (CX: {{CX}})
CC: {{TUTOR}} (Tutor)`,
    },
    {
      id: 'tpl-prorroga',
      tag: 'Excepción · Nota del Tutor',
      title: 'Pedido de ampliación de plazo / prórroga (la envía el Tutor)',
      toLabel: 'Comisión Académica (envía el Tutor a tg.computacion@herrera.unt.edu.ar)',
      subject: 'Solicitud de ampliación de plazo de Trabajo de Graduación – {{ALUMNO}}',
      body: `San Miguel de Tucumán, {{FECHA}}

Sres. Miembros de la Comisión Académica
Carrera de Ingeniería en Computación – FACET – UNT
PRESENTE

En mi carácter de Docente Tutor del Trabajo de Graduación titulado "{{TITULO}}", correspondiente al/los alumno/s {{ALUMNO}} (CX: {{CX}}), me dirijo a Uds. conforme al Punto 2.3.2 del Reglamento de Trabajos de Graduación a fin de solicitar una ampliación excepcional del plazo de finalización por [indicar cantidad, máximo 6] meses.

Fundamentación del retraso y vigencia del trabajo:
[Explicar brevemente el origen del retraso, el grado de avance actual —por ejemplo, fecha en que se rindió el Seminario de Avance— y el plan concreto para la presentación final].

Considerando que el trabajo se mantiene vigente y amerita su conclusión, elevo la presente solicitud con el compromiso del/los estudiante/s de finalizar dentro del plazo solicitado.

Sin otro particular, saludo a Uds. muy atentamente.

_____________________________          _____________________________
{{TUTOR}}                              {{ALUMNO}}
Docente Tutor                          Alumno/s (CX: {{CX}})`,
    },
    {
      id: 'tpl-cartel',
      tag: 'Etapa 4 y 6 · Difusión',
      title: 'Texto base para Cartel de Difusión (DEEC)',
      toLabel: 'Imprimir y pegar en transparentes del DEEC (mín. 5 carteles para Defensa Final)',
      subject: 'Cartel de difusión – {{TITULO}}',
      body: `UNIVERSIDAD NACIONAL DE TUCUMÁN
FACULTAD DE CIENCIAS EXACTAS Y TECNOLOGÍA (FACET)
Departamento de Electricidad, Electrónica y Computación (DEEC)
Carrera: Ingeniería en Computación

[SEMINARIO DE AVANCE / PRESENTACIÓN FINAL]
DE TRABAJO DE GRADUACIÓN

Título: "{{TITULO}}"
Alumno/s: {{ALUMNO}} (CX: {{CX}})
Tutor/es: {{TUTOR}}
Jurado: [Docente 1] · [Docente 2] · [Docente 3]

Fecha: {{FECHA}}
Hora: [HH:MM hs]
Lugar: [Aula / Laboratorio / Sala del DEEC]

Entrada libre y abierta a toda la comunidad universitaria.`,
    },
  ],
};
