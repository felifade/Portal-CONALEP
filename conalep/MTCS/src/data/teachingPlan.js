export const teachingPlan = {
  module: {
    code: 'MTCS-20',
    subject: 'Manejo de Tecnologias de Ciberseguridad',
    group: '501',
    campus: 'CONALEP Pachuca II',
    teacher: 'Dr. Felipe Lopez Salazar',
    classroomCode: 'j6bnku3j',
    semester: '1.26.27',
  },
  cortes: [
    {
      id: 'C1',
      label: 'Primer corte',
      weight: '30%',
      weeks: 6,
      dates: '10 Ago - 18 Sep',
      captureDates: '21 al 22 Sep 2026',
      deadline: '22 Sep 2026',
      ras: [
        {
          id: 'RA 1.1',
          title: 'Conexiones de red',
          weight: '15%',
          weeks: 4,
          description: 'Identifica conceptos, dispositivos y configuraciones basicas de red.',
          weekIds: ['W00', 'W01', 'W02', 'W03'],
        },
        {
          id: 'RA 1.2',
          title: 'Direccionamiento y enrutamiento',
          weight: '15%',
          weeks: 2,
          description: 'Reconoce direccionamiento IP, rutas y pruebas basicas de conectividad.',
          weekIds: ['W04', 'W05'],
        },
      ],
    },
    {
      id: 'C2',
      label: 'Segundo corte',
      weight: '35%',
      weeks: 8,
      dates: '21 Sep - 04 Nov',
      captureDates: '03 al 04 Nov 2026',
      deadline: '04 Nov 2026',
      ras: [
        {
          id: 'RA 2.1',
          title: 'Fundamentos y principios de ciberseguridad',
          weight: '20%',
          weeks: 3,
          description: 'Relaciona amenazas, vulnerabilidades y medidas de proteccion.',
          weekIds: ['W06', 'W07', 'W08'],
        },
        {
          id: 'RA 2.2',
          title: 'Protocolos y confidencialidad',
          weight: '15%',
          weeks: 3,
          description: 'Distingue protocolos seguros y criterios de confidencialidad.',
          weekIds: ['W09', 'W10', 'W11'],
        },
      ],
    },
    {
      id: 'C3',
      label: 'Tercer corte',
      weight: '35%',
      weeks: 8,
      dates: '02 Nov - 11 Dic',
      captureDates: '10 al 11 Dic 2026',
      deadline: '11 Dic 2026',
      ras: [
        {
          id: 'RA 3.1',
          title: 'Fundamentos y optimizacion',
          weight: '20%',
          weeks: 3,
          description: 'Proyecto Videojuegos: Arte pixel-art, mecánicas y físicas de plataformas en Construct 3.',
          weekIds: ['W12', 'W13', 'W14'],
        },
        {
          id: 'RA 3.2',
          title: 'Estructuras de control',
          weight: '15%',
          weeks: 5,
          description: 'Proyecto Videojuegos: Lógica algorítmica, variables de ciberseguridad, HUD y exportación web.',
          weekIds: ['W15', 'W16', 'W17', 'W18', 'W19'],
        },
      ],
    },
  ],
  weeks: [
    {
      id: 'W00',
      label: 'Semana 00',
      dateRange: '10 - 14 Ago',
      status: 'Histórico',
      corteId: 'C1',
      raId: 'RA 1.1',
      title: 'Diagnostico e Induccion al Modulo',
      result: 'Reconoce los propositos formativos de ciberseguridad y evalua saberes previos de conectividad.',
      htmlUrl: './html/W00.html',
      identification: {
        place: 'Aula 05 / Laboratorio',
        modality: 'Evaluacion diagnostica individual',
        product: 'Prueba diagnostica y encuadre firmado',
      },
      notices: [
        'Presentacion del programa de estudios MTCS-20.',
        'Reglamento del laboratorio y criterios de evaluacion.',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Hora 1',
          title: 'Bienvenida y propositos de la ciberseguridad',
          start: 'Pregunta detonadora: ¿Que informacion personal dejamos en internet cada dia sin darnos cuenta?',
          dictation: 'La ciberseguridad es la disciplina encargada de proteger sistemas, redes, dispositivos y datos contra accesos no autorizados, ataques digitales o robo de identidad.',
          learningResult: 'El estudiante reconoce el valor de proteger activos digitales personales y escolares.',
          identification: 'Tema: Conceptos fundamentales. Evidencia: notas de encuadre en libreta.',
          infographicTitle: 'Los 3 Pilares CIA de la Seguridad',
          infographicSteps: [
            'Confidencialidad: solo personal autorizado lee los datos.',
            'Integridad: los datos no son alterados ni borrados.',
            'Disponibilidad: los sistemas funcionan cuando se necesitan.',
            'Autenticacion: validar que eres quien dices ser.',
          ],
          development: 'Explicacion del mapa curricular del semestre, evaluacion diagnostica y conformacion de las carpetas de trabajo.',
          closure: 'Registro en libreta de los 3 pilares CIA y firma del encuadre.',
        },
        {
          id: 'H02',
          label: 'Hora 2',
          title: 'Evaluacion diagnostica de redes',
          start: 'Identificar que dispositivos de red conocen los estudiantes en su entorno domestico y escolar.',
          dictation: 'Un activo critico es cualquier elemento de hardware, software o informacion que posea valor estrategico y cuya perdida afecte las operaciones de una organizacion.',
          learningResult: 'El estudiante identifica vulnerabilidades comunes en dispositivos domesticos.',
          identification: 'Tema: Evaluacion diagnostica. Evidencia: cuestionario en Classroom.',
          infographicTitle: 'Cadena de Vulnerabilidad',
          infographicSteps: [
            'Usuario: contrasenas debiles o compartidas.',
            'Dispositivo: software sin parches de seguridad.',
            'Red Wi-Fi: transmisiones sin cifrado fuerte.',
            'Servidor: exposicion innecesaria en internet.',
          ],
          development: 'Resolucion del cuestionario diagnostico en Google Classroom j6bnku3j y puesta en comun.',
          closure: 'Retroalimentacion grupal sobre los conceptos de mayor dificultad detectados.',
        },
        {
          id: 'H03',
          label: 'Hora 3',
          title: 'Riesgos digitales y huella en linea',
          start: 'Analisis de casos reales de filtracion de datos en redes sociales.',
          dictation: 'La ingenieria social aprovecha la confianza y el descuido humano para obtener acceso a informacion confidencial sin necesidad de vulnerar software complejo.',
          learningResult: 'El estudiante distingue ataques tecnicos de manipulaciones de ingenieria social.',
          identification: 'Tema: Amenazas digitales. Evidencia: analisis de caso en libreta.',
          infographicTitle: 'Ciclo de la Ingenieria Social',
          infographicSteps: [
            'Recoleccion: busqueda de datos publicos de la victima.',
            'Contacto: suplantacion de identidad de confianza.',
            'Engano: solicitud urgente de clave o codigo.',
            'Ejecucion: acceso indebido y toma de control.',
          ],
          development: 'Revision de tecnicas de phishing y analisis de capturas de correos y mensajes fraudulentos.',
          closure: 'Redaccion de un decálogo de prevencion de fraude en libreta.',
        },
        {
          id: 'H04',
          label: 'Hora 4',
          title: 'Higiene digital: Contrasenas y 2FA',
          start: '¿Cuanto tarda una computadora en descifrar una contrasena de 6 letras comparada con una de 12 caracteres?',
          dictation: 'La autenticacion de dos factores (2FA) combina algo que el usuario sabe (contrasena) con algo que tiene (telefono o llave de seguridad) para evitar accesos no autorizados.',
          learningResult: 'El estudiante disena contrasenas robustas y configura metodos de doble factor.',
          identification: 'Tema: Autenticacion robusta. Evidencia: guia de seguridad personal.',
          infographicTitle: 'Nivel de Robustez de Acceso',
          infographicSteps: [
            'Longitud: minimo 12 a 16 caracteres.',
            'Variedad: mayusculas, minusculas, numeros y simbolos.',
            'Unicidad: nunca repetir contrasenas entre cuentas.',
            'Doble factor: activar verificacion por app autenticadora.',
          ],
          development: 'Demostracion de entropia de contrasenas y simulacion de ataques de fuerza bruta con diccionarios.',
          closure: 'Verificacion y actualizacion de seguridad de la cuenta de Google individual.',
        },
        {
          id: 'H05',
          label: 'Hora 5',
          title: 'Cierre del encuadre y organizacion de trabajo',
          start: 'Revision de las herramientas que usaremos durante el semestre: Docs, Classroom y simuladores.',
          dictation: 'El laboratorio de ciberseguridad exige disciplina operativa: uso exclusivo de la cuenta asignada, no instalar software sin autorizacion y respaldar cada sesion.',
          learningResult: 'El estudiante organiza su espacio de trabajo digital y asume compromisos de clase.',
          identification: 'Tema: Organizacion operativa. Evidencia: carpeta compartida en Drive.',
          infographicTitle: 'Flujo de Trabajo del Semestre',
          infographicSteps: [
            'Classroom j6bnku3j: recepcion y entrega de actividades.',
            'Google Docs: estructuracion de documentos con indice.',
            'Libreta fisica: dictados, esquemas y sellos anti-copia.',
            'Consola y red: practicas guiadas de diagnostico.',
          ],
          development: 'Creacion de la estructura de carpetas en Google Drive y enlace con Google Classroom.',
          closure: 'Sello del docente en libreta y entrega de la primera evidencia de organizacion.',
        },
      ],
    },
    {
      id: 'W01',
      label: 'Semana 01',
      dateRange: '17 - 21 Ago',
      status: 'Histórico',
      corteId: 'C1',
      raId: 'RA 1.1',
      title: 'Fundamentos de Redes y Riesgos Digitales',
      result: 'Reconoce la estructura de una red de datos, los componentes basicos y su relacion con los resultados de aprendizaje.',
      htmlUrl: './html/W01.html',
      identification: {
        place: 'Laboratorio de Computo',
        modality: 'Trabajo en parejas con entrega individual',
        product: 'Documento en Google Docs con tabla curricular e imagenes',
      },
      notices: [
        'Uso obligatorio de la misma cuenta de Google/Drive en Classroom.',
        'Entrega del documento con portada formal y tabla curricular.',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Hora 1',
          title: 'Mapa curricular y arquitectura del modulo',
          start: '¿Que diferencia existe entre navegar en internet y entender la red que hace posible esa navegacion?',
          dictation: 'La ciberseguridad no comienza programando ni configurando cortafuegos, sino comprendiendo la arquitectura de las redes y la importancia de proteger la informacion que viaja por ellas.',
          learningResult: 'El estudiante explica la relacion entre arquitectura de red y prevencion de riesgos.',
          identification: 'Tema: Introduccion a redes. Evidencia: mapa curricular en libreta.',
          infographicTitle: 'Ruta Formativa del Modulo MTCS',
          infographicSteps: [
            'Unidad 1: Conceptos, dispositivos y direccionamiento IP.',
            'Unidad 2: Amenazas, protocolos seguros y confidencialidad.',
            'Unidad 3: Diagnostico, comandos y controles tecnicos.',
            'Proyecto: Auditoria integral de una red local.',
          ],
          development: 'Explicacion detallada del mapa de resultados de aprendizaje (RA 1.1 a RA 3.2) y su ponderacion.',
          closure: 'Registro manuscrito en libreta del mapa formativo y dictado de apertura.',
        },
        {
          id: 'H02',
          label: 'Hora 2',
          title: 'Configuracion de Classroom y Documento Base',
          start: 'Ingreso al laboratorio y conexion a Classroom con codigo j6bnku3j.',
          dictation: 'Un documento formal de ciberseguridad debe contener portada institucional, numeracion automatica, encabezados jerarquicos y una estructura clara de evidencias.',
          learningResult: 'El estudiante estructura un documento formal en Google Docs para el modulo.',
          identification: 'Tema: Documentacion tecnica. Evidencia: portada y formato en Docs.',
          infographicTitle: 'Estructura Formal del Documento',
          infographicSteps: [
            'Portada: datos institucionales, modulo, grupo y alumno.',
            'Indice automatico: tabla de contenido vinculada a estilos.',
            'Cuerpo de trabajo: secciones por hora de clase.',
            'Evidencias: capturas legibles y reflexiones manuscritas.',
          ],
          development: 'Creacion del documento en Google Docs, configuracion de margenes, tipografia y portada oficial.',
          closure: 'Verificacion de acceso a Classroom y guardado en la nube.',
        },
        {
          id: 'H03',
          label: 'Hora 3',
          title: 'Tabla Curricular de Resultados de Aprendizaje',
          start: 'Relacionar cada RA del programa con una situacion cotidiana de proteccion de datos.',
          dictation: 'Cada resultado de aprendizaje representa una competencia tecnica que combina saberes teoricos, habilidades practicas y actitudes profesionales frente al manejo de datos.',
          learningResult: 'El estudiante ejemplifica los 5 RAs del modulo con casos practicos e imagenes.',
          identification: 'Tema: Resultados de aprendizaje. Evidencia: tabla de 3 columnas en Docs.',
          infographicTitle: 'Matriz de Aprendizaje por RAs',
          infographicSteps: [
            'RA 1.1: Conexiones de red optimas y cableado.',
            'RA 1.2: Direccionamiento IP y tablas de enrutamiento.',
            'RA 2.1: Principios de confidencialidad y privacidad.',
            'RA 2.2: Protocolos seguros de mitigacion y alertas.',
          ],
          development: 'Construccion en Google Docs de una tabla de 3 columnas (RA, Ejemplo cotidiano, Imagen representativa).',
          closure: 'Revision del avance de la tabla y retroalimentacion sobre las imagenes seleccionadas.',
        },
        {
          id: 'H04',
          label: 'Hora 4',
          title: 'Riesgos en redes locales: Malware y Phishing',
          start: '¿Como entra un virus a una red escolar si nadie descargo archivos ejecutables sospechosos?',
          dictation: 'El malware en redes modernas utiliza tecnicas de propagacion lateral, aprovechando puertos abiertos y computadoras desactualizadas para infectar otros nodos.',
          learningResult: 'El estudiante clasifica los principales vectores de ataque en redes locales.',
          identification: 'Tema: Vectores de ataque. Evidencia: mapa conceptual en Docs.',
          infographicTitle: 'Vectores de Infeccion en Red',
          infographicSteps: [
            'Descarga directa: archivos adjuntos y sitios no confiables.',
            'Medios extraibles: memorias USB infectadas.',
            'Vulnerabilidades: puertos y protocolos obsoletos sin parche.',
            'Movimiento lateral: salto entre maquinas de la misma LAN.',
          ],
          development: 'Analisis guiado de tipos de malware (troyanos, ransomware, gusanos) y metodos de deteccion.',
          closure: 'Registro de tres medidas preventivas para computadoras en red escolar.',
        },
        {
          id: 'H05',
          label: 'Hora 5',
          title: 'Consolidacion de evidencias y cierre de semana',
          start: 'Revision de formato, ortografia y entrega formal en Google Classroom.',
          dictation: 'La entrega puntual y estructurada de informes tecnicos es un habito profesional basico del analista de sistemas y ciberseguridad.',
          learningResult: 'El estudiante concluye y entrega su reporte de Semana 01 en Classroom.',
          identification: 'Tema: Evaluacion formativa. Evidencia: documento entregado y libreta sellada.',
          infographicTitle: 'Checklist de Entrega Semana 01',
          infographicSteps: [
            'Portada completa y revisada.',
            'Tabla curricular con los 5 RAs ejemplificados.',
            'Imagenes pertinentes insertadas en la tabla.',
            'Apuntes de libreta mostrados para firma docente.',
          ],
          development: 'Verificacion final en pares del documento y envio en Google Classroom j6bnku3j.',
          closure: 'Sellado de libretas y registro de cumplimiento en lista de cotejo docente.',
        },
      ],
    },
    {
      id: 'W02',
      label: 'Semana 02',
      dateRange: '24 - 28 Ago',
      status: 'Histórico',
      corteId: 'C1',
      raId: 'RA 1.1',
      title: 'Redes Basicas: Topologias, Dispositivos y Medios',
      result: 'Identifica los tipos de red (PAN, LAN, WAN), dispositivos clave (Hub, Switch, Router) y medios fisicos de transmision.',
      htmlUrl: './html/W02.html',
      identification: {
        place: 'Laboratorio de Computo',
        modality: 'Trabajo colaborativo con reporte individual',
        product: 'Documento en Docs con comparativas visuales, infografia y mapa de red',
      },
      notices: [
        'Elaboracion de indices automaticos formales en Google Docs.',
        'Reposicion de sesion documentada en oficio oficial.',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Hora 1',
          title: 'Tipos de redes por alcance: PAN, LAN y WAN',
          start: 'Pregunta guia: ¿Que redes usamos todos los dias en la escuela y en casa sin darnos cuenta?',
          dictation: 'Una red de datos es un conjunto de dispositivos conectados que pueden compartir informacion, recursos o servicios. No se puede proteger lo que no se conoce; por eso, mapear una red es el primer paso.',
          learningResult: 'El estudiante diferencia redes PAN, LAN y WAN indicando alcance y riesgos.',
          identification: 'Tema: Tipos de redes. Evidencia: mapa mental en Docs.',
          infographicTitle: 'Escalas de Cobertura de Red',
          infographicSteps: [
            'PAN: metros personales (Bluetooth celular-audifonos).',
            'LAN: edificio o laboratorio (cableado y Wi-Fi escolar).',
            'MAN: interconexion de campus en una misma ciudad.',
            'WAN: alcance mundial e interconexion global (Internet).',
          ],
          development: 'Elaboracion de un mapa mental en Google Docs clasificando PAN, LAN y WAN con ejemplos cotidianos.',
          closure: 'Registro manuscrito en libreta del dictado y preguntas reflexivas.',
        },
        {
          id: 'H02',
          label: 'Hora 2',
          title: 'Dispositivos de conexion: Hub vs Switch',
          start: 'Analogia: ¿Que diferencia hay entre gritar un mensaje a todo el salon o entregarlo en secreto al destinatario?',
          dictation: 'Un Hub repite los paquetes a todos sus puertos provocando colisiones e inseguridad. Un Switch aprende las direcciones MAC y entrega los datos exclusivamente al puerto del destinatario.',
          learningResult: 'El estudiante explica la diferencia tecnica y de seguridad entre Hub y Switch.',
          identification: 'Tema: Hardware de conmutacion. Evidencia: cuadro comparativo.',
          infographicTitle: 'Hub vs Switch: Flujo de Paquetes',
          infographicSteps: [
            'Hub (Inseguro): difunde a todos los puertos a la vez.',
            'Switch (Seguro): inspecciona la MAC destino.',
            'Tabla MAC: asocia puerto fisico con direccion de tarjeta.',
            'Seguridad: previene espionaje pasivo en la red local.',
          ],
          development: 'Creacion de un cuadro comparativo analizando colisiones, rendimiento y vulnerabilidad de sniffing.',
          closure: 'Pregunta analitica en libreta: ¿Por que no se deben usar hubs en entornos que manejen datos confidenciales?',
        },
        {
          id: 'H03',
          label: 'Hora 3',
          title: 'El Router y la puerta hacia el exterior',
          start: '¿Como sabe un paquete de datos del laboratorio como salir de Pachuca y llegar al servidor de Google?',
          dictation: 'El router es el dispositivo de Capa 3 que interconecta redes distintas, determina la mejor ruta para los paquetes y traduce direcciones privadas a publicas mediante NAT.',
          learningResult: 'El estudiante identifica el rol del router como enlace entre la LAN e internet.',
          identification: 'Tema: Enrutamiento basico. Evidencia: diagrama de bloques.',
          infographicTitle: 'Camino de un Paquete hacia Internet',
          infographicSteps: [
            'PC Local: genera el paquete con IP origen y destino.',
            'Switch: conmuta el paquete hasta la puerta de enlace.',
            'Router: traduce la IP con NAT y enruta a la WAN.',
            'Internet: viaja por fibra y nodos hasta el servidor web.',
          ],
          development: 'Diagramacion del flujo de conexion: Computadora ➔ Switch ➔ Router ➔ Proveedor ISP ➔ Internet.',
          closure: 'Explicacion breve en libreta de que es una Puerta de Enlace (Default Gateway).',
        },
        {
          id: 'H04',
          label: 'Hora 4',
          title: 'Medios de transmision: UTP, Fibra Optica y Wi-Fi',
          start: '¿Por que el internet por cable suele ser mas estable y seguro que el Wi-Fi en un examen escolar?',
          dictation: 'Los medios guiados como el cable de par trenzado (UTP) y la fibra optica ofrecen mayor velocidad e inmunidad a interferencias, mientras que el Wi-Fi ofrece movilidad pero mayor exposicion a ataques.',
          learningResult: 'El estudiante compara caracteristicas fisicas, velocidad y seguridad de los medios de red.',
          identification: 'Tema: Medios de transmision. Evidencia: infografia digital.',
          infographicTitle: 'Comparativa de Medios de Transmision',
          infographicSteps: [
            'UTP Cat6: cobre, hasta 100m, sensible a ruido electromagnetico.',
            'Fibra Optica: pulsos de luz, kilometros, maxima velocidad.',
            'Wi-Fi 6: ondas de radio, flexible, requiere cifrado WPA3.',
            'Riesgo: el medio inalambrico puede ser interceptado a distancia.',
          ],
          development: 'Diseno de una infografia digital en Google Docs sobre ventajas, limites y riesgos de cada medio.',
          closure: 'Anotacion en libreta: ¿Que medio fisico conviene mas para el servidor principal de una empresa y por que?',
        },
        {
          id: 'H05',
          label: 'Hora 5',
          title: 'Mapeo de red basica y puntos criticos de seguridad',
          start: 'Observacion del laboratorio de computo: identificar fisicamente el switch, los cables canalizados y el router.',
          dictation: 'El mapa de topologia representa la distribucion fisica y logica de los nodos de red. Permite identificar cuellos de botella y ubicar los puntos criticos donde deben colocarse cortafuegos.',
          learningResult: 'El estudiante dibuja el mapa de red del laboratorio e identifica el punto critico de proteccion.',
          identification: 'Tema: Topologia de red. Evidencia: mapa de red con punto critico.',
          infographicTitle: 'Topologia Estrella del Laboratorio',
          infographicSteps: [
            '50 Equipos de computo conectados por cable UTP.',
            'Switch central en el rack de comunicaciones.',
            'Enlace troncal hacia el Router / Firewall del plantel.',
            'Punto critico: el enlace unico de salida hacia internet.',
          ],
          development: 'Elaboracion del mapa de red del laboratorio en Docs, creacion del Indice Automatico y entrega en Classroom.',
          closure: 'Sellado de libretas con la conclusion del mapa y comprobacion de entrega en Classroom.',
        },
      ],
    },
    {
      id: 'W03',
      label: 'Semana 03',
      dateRange: '31 Ago - 04 Sep',
      status: 'Realizada',
      corteId: 'C1',
      raId: 'RA 1.1',
      title: 'Modelo OSI y Protocolos de Comunicacion',
      result: 'Distingue las 7 capas del Modelo OSI y la diferencia practica entre TCP y UDP mediante ejemplos e inspeccion en navegador.',
      htmlUrl: './html/W03.html',
      identification: {
        place: 'Laboratorio de Computo',
        modality: 'Trabajo individual con apoyo en parejas',
        product: 'Apunte por hora en libreta y evidencia digital en Google Docs',
      },
      notices: [
        'Classroom: j6bnku3j. Usar siempre la misma cuenta de Drive.',
        'Desfile 16 de septiembre: 8:00 a.m., uniforme de gala, Monumento de los Ninos Heroes.',
        'Cooperacion Teleton pendiente.',
        'Forrado de butacas con hule.',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Hora 1',
          title: 'Modelo OSI con palabras cotidianas',
          start: 'Preguntar que pasa cuando mandan un mensaje por WhatsApp antes de que llegue al otro telefono.',
          dictation: 'El Modelo OSI divide la comunicacion de red en siete capas. Sirve para entender como viaja la informacion desde una aplicacion hasta el cable, el Wi-Fi o internet, y como regresa al dispositivo que la recibe.',
          learningResult: 'El estudiante explica para que sirve el Modelo OSI y relaciona al menos tres capas con ejemplos de uso diario.',
          identification: 'Tema: Modelo OSI. Evidencia: apunte en libreta e inspeccion F12 en Docs.',
          infographicTitle: 'El viaje de un mensaje en la red',
          infographicImage: 'mtcs-modelo-osi-paquete-digital.jpg',
          infographicSteps: [
            'Aplicacion (Capa 7): escribo y envio el mensaje en la app.',
            'Transporte (Capa 4): se divide en paquetes y verifica entrega.',
            'Red (Capa 3): se asigna la IP y se decide por donde viaja.',
            'Fisica (Capa 1): viaja como senales por Wi-Fi, cable o antenas.',
          ],
          development: 'Explicar las siete capas con la analogia del envio de una carta postal. Despues observar en vivo en DevTools (F12) de neal.fun los encabezados HTTP, TLS, IP del servidor y bytes transferidos.',
          closure: 'En la libreta dibujan la piramide OSI de 7 capas y responden por que cortar un cable es Capa 1 y robar contrasenas ocurre en Capa 7.',
        },
        {
          id: 'H02',
          label: 'Hora 2',
          title: 'TCP y UDP en la vida diaria',
          start: 'Comparar una llamada, un video en vivo, un videojuego y una descarga para reconocer cuando importa mas la rapidez o la seguridad de llegada.',
          dictation: 'TCP prioriza que la informacion llegue completa y en orden. UDP prioriza la rapidez, aunque pueda perderse una parte. Ambos se usan segun lo que necesite la comunicacion.',
          learningResult: 'El estudiante diferencia TCP y UDP usando ejemplos cotidianos y justifica cual conviene en distintos casos.',
          identification: 'Tema: Protocolos de transporte. Evidencia: telemetria en packetlosstest.com y Kahoot.',
          infographicTitle: 'Rapidez vs Confirmacion',
          infographicImage: 'mtcs-protocolos-transporte-tcp-udp.jpg',
          infographicSteps: [
            'TCP (Garantizado): confirma cada paquete recibido.',
            'TCP (Ordenado): reordena paquetes y reenvia perdidos.',
            'UDP (Rapido): dispara datos en tiempo real sin espera.',
            'UDP (Tolerante): tolera pequenas perdidas para evitar lag.',
          ],
          development: 'Construir una comparacion con casos reales: navegacion web, transferencias bancarias, videollamadas, streaming y videojuegos. Realizar prueba de telemetria en packetlosstest.com.',
          closure: 'Kahoot de cierre de las Horas 1 y 2, y registro en libreta de dos ejemplos de TCP y dos de UDP con justificacion.',
        },
        {
          id: 'H03',
          label: 'Hora 3',
          title: 'MAC, OUI y NIC (Direccion Fisica)',
          start: 'Ubicar que cada dispositivo necesita una identidad fisica inmutable para participar en la red.',
          dictation: 'La direccion MAC es el identificador fisico de 48 bits grabado de fabrica en la tarjeta de red. Los primeros 6 caracteres (OUI) identifican al fabricante y los ultimos 6 son el numero de serie del chip.',
          learningResult: 'El estudiante reconoce la funcion de MAC, OUI y NIC en la identificacion fisica de dispositivos.',
          identification: 'Tema en continuidad hacia Semana 04. Evidencia: ficha forense con getmac y macvendors.com.',
          infographicTitle: 'Anatomia de la Direccion MAC',
          infographicSteps: [
            '48 Bits: representados en 12 digitos hexadecimales.',
            'OUI (Primeros 6 digitos): fabricante asignado por IEEE.',
            'NIC (Ultimos 6 digitos): identificador unico del chip.',
            'MAC Spoofing: riesgo de clonacion por atacantes.',
          ],
          development: 'Ejecutar getmac en la consola CMD para obtener la MAC de la PC del laboratorio y consultar en macvendors.com el fabricante real del hardware.',
          closure: 'Ficha individual en libreta con datos del equipo y reflexion sobre por que el filtrado MAC no es suficiente seguridad.',
        },
        {
          id: 'H04',
          label: 'Hora 4',
          title: 'IP privada, IP publica y NAT (Capa de Red)',
          start: 'Comparar el domicilio interno de una casa con la direccion visible hacia la calle.',
          dictation: 'La IP privada identifica equipos dentro de una red local. La IP publica representa la salida hacia internet. NAT permite que varios equipos compartan una sola salida publica.',
          learningResult: 'El estudiante distingue IP privada, IP publica y NAT en una red escolar o domestica.',
          identification: 'Tema en continuidad hacia Semana 04. Evidencia: mapa de geolocalizacion en iplocation.io.',
          infographicTitle: 'De la Escuela a Internet: Traduccion NAT',
          infographicSteps: [
            'PC Escolar: tiene IP privada (ej. 192.168.1.X).',
            'Router CONALEP: aplica traduccion NAT a la salida.',
            'IP Publica: direccion unica con la que navega ante el mundo.',
            'Servidor Remoto: recibe la peticion desde la IP publica.',
          ],
          development: 'Identificar la IP privada en consola con ipconfig y entrar a iplocation.io para registrar la IP publica del plantel y ubicar satelitalmente servidores mundiales.',
          closure: 'Dibujo en libreta del diagrama de flujo PC privada ➔ Router NAT ➔ Internet ➔ Servidor destino.',
        },
        {
          id: 'H05',
          label: 'Hora 5',
          title: 'Comandos basicos de diagnostico en consola',
          start: 'Preguntar como comprobarian si una computadora tiene red, internet o una falla de ruta sin abrir ventanas graficas.',
          dictation: 'Los comandos de red permiten revisar configuracion y probar conectividad. ipconfig muestra datos del equipo, ping prueba respuesta y tracert muestra la ruta hacia un destino.',
          learningResult: 'El estudiante interpreta resultados de ipconfig, ping y tracert en la consola CMD.',
          identification: 'Tema en continuidad hacia Semana 04. Evidencia: reporte corto de pruebas en CMD.',
          infographicTitle: 'Diagnostico Forense en 3 Pasos',
          infographicSteps: [
            'ipconfig /all: verificar IP, mascara, gateway y DNS.',
            'ping 8.8.8.8: probar latencia en ms y perdida de paquetes.',
            'tracert conalep.edu.mx: rastrear los saltos de routers.',
            'Diagnostico: explicar si la conexion es optima o lenta.',
          ],
          development: 'Realizar pruebas guiadas en laboratorio ejecutando los tres comandos en CMD y pegando capturas con el usuario visible en Google Docs.',
          closure: 'Conclusion semanal de bitacora en libreta y firma autografa del estudiante.',
        },
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'Modelo OSI con analogía cotidiana',
          hourIds: ['H01'],
          product: 'Apunte OSI con analogía y ejemplos por capa.',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '1 hora',
          title: 'Protocolos de transporte TCP y UDP',
          hourIds: ['H02'],
          product: 'Comparación TCP/UDP y Kahoot de cierre.',
        },
      ],
    },
    {
      id: 'W04',
      label: 'Semana 04',
      dateRange: '07 - 11 Sep',
      status: 'Histórico',
      corteId: 'C1',
      raId: 'RA 1.2',
      title: 'Diagnóstico de Red: MAC, IP y Consola',
      result: 'Reconoce y calcula direccionamiento IP, subredes, aislamiento y realiza pruebas básicas de conectividad.',
      htmlUrl: './html/W03.html',
      identification: {
        place: 'Laboratorio de Computo',
        modality: 'Trabajo individual con apoyo operativo en parejas',
        product: 'Diagnostico de red en Google Docs y cierre en libreta',
      },
      notices: [
        'Semana de apertura del RA 1.2: Direccionamiento y Enrutamiento (15% del primer corte).',
        'Lunes 07 y Martes 08: sin clases presenciales. El portal y las actividades se activan el Miércoles 09 a las 15:00 hrs.',
        'Preparativos para el desfile del 16 de septiembre.',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Hora 1',
          title: 'Profundizacion en MAC Address y Filtrado',
          start: '¿Como detecta un administrador de red si alguien conecto un celular no autorizado?',
          dictation: 'La direccion MAC es un identificador fisico asociado a la tarjeta de red de cada dispositivo. Funciona dentro de la red local y permite reconocer que equipo intenta comunicarse, aunque todos esten conectados al mismo modem o switch. Se representa mediante pares hexadecimales; los primeros identifican al fabricante mediante el OUI y los ultimos distinguen la interfaz especifica. Por eso ayuda a auditar equipos, pero no debe considerarse una proteccion perfecta, porque puede falsificarse mediante MAC spoofing.',
          learningResult: 'El estudiante evalua la efectividad del filtrado MAC en redes inalambricas.',
          identification: 'Tema: Seguridad en Capa 2. Evidencia: reporte de filtrado.',
          infographicTitle: 'Ruta Forense de Capa 2: MAC Address y Fabricante OUI',
          infographicImage: 'mtcs-ruta-forense-capa-2-mac-oui-spoofing.jpg',
          infographicSteps: [
            '1. Terminal: ejecutar getmac /v en CMD de Windows.',
            '2. Identificar OUI: separar fabricante (3 primeros pares) y tarjeta (3 ultimos).',
            '3. Auditoria web: buscar en macvendors.com fabricante real de la NIC.',
            '4. Evaluacion forense: analizar riesgos de MAC spoofing y registrar reporte.',
          ],
          development: 'Auditoria de direcciones MAC en el laboratorio escolar y analisis de herramientas de monitoreo.',
          closure: 'Anotacion en libreta: ventajas y vulnerabilidades del filtrado de hardware.',
        },
        {
          id: 'H02',
          label: 'Sesión 02 (2 hrs)',
          title: 'Direccionamiento Lógico: Anatomía IP, Cálculo y Segmentación',
          start: '¿Cómo se calculan los límites de una red y cómo evitamos que una máquina de alumnos ataque a los servidores de Dirección?',
          dictation: 'El direccionamiento IP organiza la red dividiendo cada dirección de 32 bits en porción de red y porción de host. La máscara 255.255.255.0 indica que los tres primeros octetos son comunes para todas las máquinas del laboratorio. A partir de esa máscara se obtienen cuatro datos matemáticos vitales: la dirección de red (.0), el primer host útil o gateway (.1), el último host asignable (.254) y la dirección de broadcast (.255). Además, la segmentación mediante la máscara 255.255.255.128 (/25) divide el espacio con un salto de 128, aislando el tráfico entre subredes para que no se comuniquen directamente sin reglas de firewall.',
          learningResult: 'El estudiante calcula los cuatro datos fundamentales de una red IPv4 y resuelve casos forenses de aislamiento lógico por ciberseguridad.',
          identification: 'Tema: Capa 3 y Segmentación. Evidencia: ficha técnica en Docs y diagrama en libreta.',
          infographicTitle: 'Direccionamiento y Práctica en Laboratorio',
          infographicImages: [
            {
              src: 'mtcs-mapa-anatomia-ip-red-hosts-broadcast-subredes.jpg',
              title: '1. Marco Teórico: Mapa de Anatomía IP, Límites y Subredes',
            },
            {
              src: 'mtcs-ruta-practica-laboratorio-ip.jpg',
              title: '2. Ruta de la Práctica: Diagnóstico IP y Aislamiento en Laboratorio',
            },
          ],
          infographicSteps: [
            '1. CMD ipconfig: abrir consola negra y extraer la IP activa y máscara de la estación.',
            '2. Ficha en Docs: calcular matemáticamente ID (.0), Gateway (.1), Host (.254) y Broadcast (.255).',
            '3. Validación Web: comprobar el cálculo en calculator.net con máscara /24 y pegar captura en Docs.',
            '4. Misión y Libreta: resolver caso de aislamiento Alumno vs Servidor y dibujar esquema con sello docente.',
          ],
          development: 'Taller práctico en laboratorio: extracción de IP en consola CMD, cálculo de la ficha técnica de red en Google Docs, validación con la calculadora web de subredes y resolución del reto de ciberseguridad de aislamiento con máscara /25.',
          closure: 'Registro de la tabla técnica en Docs, dibujo del diagrama de dos subredes con candado en libreta y obtención de sello docente.',
        },
        {
          id: 'H03',
          label: 'Sesión 03 (2 hrs)',
          title: 'Diagnóstico en Consola (CMD) y Evaluación de Direccionamiento',
          start: 'Misión hacker ético: diagnosticar el estado completo de red en consola y evaluar saberes con Kahoot.',
          dictation: 'El diagnóstico de red consiste en revisar datos del equipo y hacer pruebas para saber dónde está la falla, sin depender solo del mensaje general de sin internet. ipconfig /all muestra la identidad lógica del equipo, como IP, máscara, gateway y DNS. ping comprueba si otro equipo o servidor responde y cuánto tarda en contestar; tracert muestra los saltos que siguen los datos hasta llegar a su destino, y nslookup ayuda a verificar la resolución de nombres. Con esos resultados se puede argumentar si el problema está en la computadora, en la red local, en DNS o en la salida a internet.',
          learningResult: 'El estudiante ejecuta una auditoría completa de red en consola, consolida su portafolio en Docs y demuestra dominio en el Kahoot.',
          identification: 'Tema: Auditoría en CMD y Evaluación. Evidencia: portafolio en Classroom y libreta sellada.',
          infographicTitle: 'Cómic Educativo y Batería de Pruebas en Consola (CMD)',
          infographicImages: [
            {
              src: 'mtcs-comic-redes-ciberseguridad-semana04.jpg',
              title: 'Cómic Educativo: Misión Auditoría de Red y Kahoot'
            },
            {
              src: 'mtcs-bateria-pruebas-cmd-forense.jpg',
              title: 'Batería de Pruebas Forenses en Consola (CMD)'
            }
          ],
          infographicSteps: [
            '1. ipconfig /all: capturar identidad lógica local, máscara, gateway y servidores DNS en CMD.',
            '2. ping & tracert: medir latencia en ms, pérdida de paquetes y número de saltos hacia servidores centrales.',
            '3. nslookup: consultar y traducir nombres de dominio a direcciones IP públicas.',
            '4. Kahoot Formativo (20 reactivos): resolver desafío en vivo, capturar podio y actualizar índice en Docs.',
          ],
          development: 'Ejecución de la batería de 4 pruebas forenses en CMD (ipconfig /all, ping, tracert, nslookup), competencia gamificada en Kahoot de 20 reactivos sobre direccionamiento/redes y consolidación del índice formal en Docs.',
          closure: 'Sellado final de libretas de la semana, publicación de podio Kahoot y registro de avance en SIGA.',
        },
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'Diagnóstico inicial: identidad fisica del equipo',
          hourIds: ['H01'],
          product: 'Ficha MAC/OUI/NIC del equipo asignado con explicacion propia.',
          unlockDate: '2026-09-09',
          unlockLabel: 'Miércoles 09 de Septiembre (15:00 hrs)',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'Direccionamiento lógico: anatomía IP, cálculo y segmentación',
          hourIds: ['H02'],
          product: 'Ficha técnica de red calculada, comprobación web y resolución de casos forenses.',
          unlockDate: '2026-09-09',
          unlockLabel: 'Miércoles 09 de Septiembre (15:00 hrs)',
        },
        {
          id: 'S03',
          label: 'Sesión 03',
          duration: '2 horas',
          title: 'Diagnóstico completo con CMD y evaluación de direccionamiento',
          hourIds: ['H03'],
          product: 'Reporte de diagnóstico en CMD, participación en Kahoot y portafolio de direccionamiento acreditado.',
          unlockDate: '2026-09-11',
          unlockLabel: 'Viernes 11 de Septiembre (15:00 hrs)',
        },
      ],
    },
    {
      id: 'W05',
      label: 'Semana 05',
      dateRange: '14 - 18 Sep',
      status: 'Realizada',
      corteId: 'C1',
      raId: 'RA 1.2',
      title: 'Fundamentos de Linux y Ciberseguridad',
      result: 'Investiga y comprende los fundamentos técnicos de Linux, sus distribuciones para ciberseguridad, ventajas frente a Windows y arquitectura de máquinas virtuales.',
      htmlUrl: './html/W05.html',
      identification: {
        place: 'Laboratorio de Cómputo / Aula',
        modality: 'Trabajo individual con discusión en parejas',
        product: 'Cuestionario de 10 temas en libreta con sello docente y evaluación Kahoot',
      },
      notices: [
        'Miércoles 16 de septiembre: suspensión oficial de labores por la conmemoración de la Independencia de México.',
        'Actividades concentradas en investigación documental, marco teórico y evaluación formativa gamificada.',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Sesión 01 (2 hrs)',
          title: 'Investigación Documental: Los 10 Ejes de Linux en Ciberseguridad',
          start: 'Durante cuatro semanas diagnosticamos redes en Windows con CMD, pero en los centros de respuesta a incidentes (SOC) y en la nube, más del 90% de los servidores corren en Linux. ¿Por qué un analista de seguridad profesional está obligado a dominar Linux?',
          dictation: 'Hasta la semana pasada trabajamos sobre Windows porque es el entorno gráfico habitual. Sin embargo, en el ejercicio profesional de la ciberseguridad y la administración de servidores, más del 90% de la infraestructura de internet, centros de datos y dispositivos de red operan sobre sistemas Linux. Adoptamos Linux en esta etapa formativa por cuatro razones estratégicas: 1) Control del sistema: al ser de código abierto, permite inspeccionar el kernel, los permisos y las conexiones sin capas visuales que oculten información; 2) Eficiencia y seguridad: la mayoría de los servidores operan en modo "Headless" (sin entorno gráfico), reduciendo memoria desperdiciada y minimizando puertos vulnerables a ataques; 3) Filosofía unificada: en Linux "todo es un archivo" organizado bajo un árbol único que nace de la raíz (/), lo que permite configurar y auditar cualquier servicio mediante texto plano; y 4) Ecosistema nativo: las herramientas de análisis forense, auditoría y monitoreo se desarrollan prioritariamente para terminales Unix/Linux.',
          learningResult: 'El estudiante investiga y argumenta los 10 ejes técnicos de Linux, sus distribuciones de seguridad y arquitectura de archivos.',
          identification: 'Tema: Fundamentos de Linux. Evidencia: cuestionario en libreta sellado.',
          infographicTitle: 'Los 10 Ejes de Linux para Ciberseguridad',
          infographicSteps: [
            '1. Definición técnica: qué es el kernel Linux y su origen con Linus Torvalds en 1991.',
            '2. Distribuciones generales (Debian, Ubuntu, Fedora) y de ciberseguridad (Kali, Parrot, Tails).',
            '3. Ventajas y desventajas frente a Windows: control, modo Headless y curva de aprendizaje.',
            '4. Arquitectura y seguridad: árbol raíz (/), "Todo es un archivo", permisos root y máquinas virtuales.',
          ],
          development: 'Investigación guiada individual y en parejas de las 10 preguntas clave sobre Linux, distribuciones de pentesting, ventajas operativas, filosofía de archivos y herramientas forenses.',
          closure: 'Revisión preliminar del cuestionario en libreta y asignación de temas para el desafío Kahoot.',
        },
        {
          id: 'H02',
          label: 'Sesión 02 (2 hrs)',
          title: 'Plenaria de Resultados y Desafío Formativo Kahoot (20 Reactivos)',
          start: 'Si tuvieras que auditar una red corporativa hoy mismo, ¿qué distribución de Linux elegirías y por qué no intentarías hacerlo desde una computadora común con Windows?',
          dictation: 'En ciberseguridad no existe una sola herramienta mágica; existe una cadena de herramientas especializadas. Para el reconocimiento de redes usamos Nmap; para inspeccionar el tráfico usamos Wireshark y tcpdump; para pruebas de penetración autorizadas recurrimos a Kali Linux o Parrot OS; para navegar sin dejar rastros forenses en la memoria volátil usamos Tails; y para auditar incidentes posteriores a un ataque analizamos la memoria RAM con Volatility. Todo este ecosistema se apoya en el aislamiento seguro mediante Máquinas Virtuales para garantizar que ninguna prueba dañe la estación anfitriona.',
          learningResult: 'El estudiante consolida conocimientos teóricos sobre Linux y demuestra dominio temático en la evaluación interactiva.',
          identification: 'Tema: Síntesis de Linux y Evaluación. Evidencia: libreta sellada y podio Kahoot.',
          infographicTitle: 'Desafío Kahoot: Fundamentos de Linux y Ciberseguridad',
          infographicSteps: [
            '1. Plenaria: discusión de diferencias entre Unix y Linux, y gestión de permisos root/sudo.',
            '2. Evaluación Kahoot: 20 reactivos cubriendo los 10 temas de investigación.',
            '3. Retroalimentación inmediata reactivo por reactivo para aclarar dudas técnicas.',
            '4. Evidencia: captura del podio o puntaje en Google Docs y sello final en libreta.',
          ],
          development: 'Puesta en común de los resultados de investigación, resolución de dudas en plenaria y aplicación del Kahoot de 20 reactivos con retroalimentación grupal.',
          closure: 'Registro de la captura del podio Kahoot en Google Docs y sellado definitivo del cuestionario en libreta.',
        },
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '2 horas',
          title: 'Investigación documental: los 10 ejes de Linux en ciberseguridad',
          hourIds: ['H01'],
          product: 'Cuestionario de 10 temas avanzado en libreta física con análisis propio.',
          unlockDate: '2026-09-17',
          unlockLabel: 'Jueves 17 de Septiembre (15:00 hrs)',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'Plenaria de resultados y desafío formativo Kahoot',
          hourIds: ['H02'],
          product: 'Cuestionario completo sellado en libreta y captura del podio Kahoot en Google Docs.',
          unlockDate: '2026-09-18',
          unlockLabel: 'Viernes 18 de Septiembre (15:00 hrs)',
        },
      ],
    },
    {
      id: 'W06',
      label: 'Semana 06',
      dateRange: '21 - 25 Sep',
      status: 'Completada',
      defaultWeek: false,
      corteId: 'C2',
      raId: 'RA 2.1',
      title: 'Misión Cloud Recon: Auditoría y Terminal Linux',
      result: 'Audita entornos virtuales en la nube (Google Cloud Shell), reconoce hardware, estructura de directorios y manipula archivos mediante la consola de comandos.',
      htmlUrl: './html/W06.html',
      pdfUrl: './docs/Operacion_Servidor_Fantasma_Lectura_Oficial_MTCS.pdf',
      pdfTitle: 'El Asalto Invisible: El Hackeo Silencioso a Tesla (MTCS-20)',
      readingCase: {
        title: 'El Asalto Invisible: El Hackeo Silencioso a Tesla',
        kicker: '🕵️‍♂️ CRÓNICA DE CIBERSEGURIDAD · CASO FORENSE EN 1 CUARTILLA',
        badge: 'Segundo Corte (35%) · RA 2.1',
        synopsis: 'Una consola de Kubernetes expuesta a Internet sin contraseña permitió a atacantes secuestrar los procesadores Intel Xeon de Tesla en AWS. Sin borrar archivos ni pedir rescate, convirtieron la infraestructura en una mina de Monero al 100% de CPU. El equipo Blue Team debió operar en modo Headless mediante comandos Bash para auditar la intrusión antes de que la factura de la nube se saliera de control.',
        pdfUrl: './docs/Operacion_Servidor_Fantasma_Lectura_Oficial_MTCS.pdf',
        actsCount: 5,
        typeLabel: 'Crónica Pericial de 1 Cuartilla',
        rolesTitle: 'Ejes Clave del Incidente Forense',
        rolesIcon: '🛡️',
        stagesTitle: 'Estructura del Estudio de Caso (5 Momentos)',
        timeEstimate: '15 - 20 minutos (Lectura ágil y análisis en aula)',
        roles: [
          { role: '⚡ La Brecha Abierta', desc: 'Consola Kubernetes expuesta a Internet sin contraseña en Amazon Web Services (AWS).' },
          { role: '⚙️ Parasitismo de Silicio', desc: 'Uso no autorizado de procesadores Intel Xeon para minería de criptomonedas (Monero).' },
          { role: '🕵️ Enmascaramiento Web', desc: 'Tráfico de red camuflado detrás de Cloudflare para eludir las listas de bloqueo del cortafuegos.' },
          { role: '🛠️ Auditoría en Consola', desc: 'Inspección forense en modo Headless con whoami, uptime, lscpu, /etc/passwd y curl ifconfig.me.' },
        ],
        stages: [
          { step: '1', badge: 'Parte 1', title: 'El Robo que Nadie Vio Venir', desc: 'Intrusión sin extorsión: sin pantallas de rescate ni archivos borrados para no alertar al personal.' },
          { step: '2', badge: 'Parte 2', title: 'La Puerta Abierta y el Parásito', desc: 'Acceso por consola Kubernetes desprotegida y despliegue de scripts de Cryptojacking (Monero).' },
          { step: '3', badge: 'Parte 3', title: 'Servidores con Fiebre sin Síntomas', desc: 'Modo Headless sin interfaz gráfica; detección mediante la factura eléctrica y de cómputo en la nube.' },
          { step: '4', badge: 'Parte 4', title: 'Contraataque Pericial del Blue Team', desc: 'Batería de comandos Linux: UID 1000, Load Average > 4.0, silicio Xeon, nologin y doble IP (NAT).' },
          { step: '5', badge: 'Parte 5', title: 'La Moraleja Pericial', desc: 'En la nube, el silicio y la energía son dinero: una consola sin llave se convierte en cajero automático.' },
        ],
        deliverables: [
          { emoji: '📄', label: 'Crónica Oficial en PDF (1 Cuartilla)', detail: 'Lectura ágil de una sola página con la anatomía del ataque real y comandos forenses.' },
          { emoji: '📊', label: 'Organizador Visual de 3 Columnas', detail: 'Vector de ataque, síntomas técnicos y respuesta forense en libreta física con sello docente.' },
          { emoji: '📝', label: 'Cuestionario de Control (5 Preguntas)', detail: 'Comprobación de lectura y síntesis técnica respondida a mano en libreta de apuntes.' },
          { emoji: '⭐', label: 'Sello Docente de Sesión 01', detail: 'Acreditación formativa requerida para acceder a la práctica en terminal de la Sesión 02.' },
        ],
      },
      identification: {
        place: 'Aula de Clase y Laboratorio de Cómputo',
        modality: 'Trabajo individual y lectura colaborativa en parejas',
        product: 'Lectura táctica analizada, organizador visual en libreta con sello y bitácora en Google Cloud Shell',
      },
      notices: [
        'Apertura oficial del Segundo Corte de evaluación (RA 2.1 - 35%).',
        'Miércoles 23 Sep: Estudio del caso Tesla (Cryptojacking en Kubernetes/AWS) y resumen pericial.',
        'Jueves 24 Sep: Laboratorio hands-on en Google Cloud Shell con la Guía Oficial en PDF (Fases 0 a 5).',
        'Viernes 25 Sep (Hoy): Conclusión de bitácora en nano, entrega en Classroom (j6bnku3j) y Desafío Kahoot (20 Reactivos).',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Sesión 01 (Miércoles 23 Sep)',
          title: 'Estudio de Caso Tesla: Cryptojacking en la Nube y Resumen Pericial',
          start: '¿Por qué un ciberdelincuente preferiría secuestrar la potencia de un servidor en la nube para minar criptomonedas silenciosamente en lugar de borrar tus datos o pedir rescate?',
          dictation: 'El Cryptojacking es el uso no autorizado del poder de cómputo de una organización para minar criptomonedas. A diferencia del Ransomware, no destruye información ni altera el funcionamiento aparente, sino que parasita los recursos de procesador y memoria RAM, disparando los costos de infraestructura en la nube. Los servidores empresariales sin interfaz gráfica (modo Headless) se gestionan exclusivamente mediante comandos en la shell de Bash. El análisis pericial defensivo (Blue Team) exige auditar: 1) Identidad y privilegios con whoami e id; 2) Carga de procesamiento con uptime; 3) Arquitectura de hardware con lscpu; 4) Integridad del sistema en /etc/passwd; y 5) Vector de red mediante la correlación entre IP privada interna (hostname -I) y pública (curl ifconfig.me).',
          learningResult: 'El estudiante analiza vectores de ataque en la nube, contrasta amenazas silenciosas y construye un resumen analítico pericial en libreta.',
          identification: 'Tema: Estudio de Caso Cryptojacking en la Nube. Evidencia: Resumen analítico y cuestionario en libreta sellada.',
          infographicTitle: 'Misión Cloud Recon: Auditoría Forense en Google Cloud Shell',
          infographicImage: 'mtcs-auditoria-cloud-recon-semana05.jpg',
          infographicSteps: [
            '1. Vector de Entrada: Consola de Kubernetes expuesta a internet sin contraseña en AWS.',
            '2. Minería Parásita: Procesadores Intel Xeon ejecutando scripts de Monero (XMR) al 100% de CPU.',
            '3. Modo Headless: Servidores sin entorno gráfico detectados por la factura de la nube.',
            '4. Batería Forense Bash: whoami, id (UID 1000), uptime, lscpu y correlación de IP pública.',
          ],
          development: 'Lectura guiada del caso real del hackeo silencioso a Tesla. Elaboración en libreta del resumen analítico pericial y resolución del cuestionario de control de 5 preguntas.',
          closure: 'Revisión grupal y colocación del primer sello docente en libreta.',
        },
        {
          id: 'H02',
          label: 'Sesión 02 (Jueves 24 Sep)',
          title: 'Laboratorio Hands-on: Misión Cloud Recon en Google Cloud Shell (Guía Oficial PDF)',
          start: 'Ayer analizamos la anatomía del incidente de Tesla. Hoy ejecutamos la auditoría en la terminal real de Google Cloud Shell con la Guía Oficial en PDF.',
          dictation: 'Google Cloud Shell proporciona un contenedor efímero con Debian GNU/Linux 12 y 5 GB de almacenamiento persistente en /home. Durante la sesión de laboratorio se ejecutan las 5 fases de reconocimiento: 1) Identidad y privilegios (whoami, id); 2) Carga de silicio (uptime, lscpu, free -h); 3) Inspección del árbol raíz (/etc/os-release, /etc/passwd con shell /usr/sbin/nologin); 4) Red y geolocalización (hostname -I vs curl ifconfig.me en iplocation.io); y 5) Gestión de directorios (mkdir) y edición de bitácora en consola con nano.',
          learningResult: 'El estudiante ejecuta las fases de auditoría forense en Google Cloud Shell, documenta hallazgos y redacta su bitácora en consola.',
          identification: 'Tema: Auditoría en Cloud Shell y Manipulación en Consola. Evidencia: Ficha de laboratorio y avance de bitácora en terminal.',
          infographicTitle: 'Gestión de Archivos en Consola y Guía Oficial de Laboratorio',
          infographicImage: 'mtcs-gestion-archivos-nano-kahoot-semana05.jpg',
          infographicSteps: [
            '1. Conexión y Acceso: shell.cloud.google.com y verificación de Debian GNU/Linux.',
            '2. Auditoría Técnica: Registro de CPU Xeon, memoria RAM disponible y disco persistente.',
            '3. Red y Datacenter: Triangulación de la IP pública y geolocalización con iplocation.io.',
            '4. Inicio de Bitácora: mkdir lab_mtcs y edición de bitacora_semana06.txt en nano.',
          ],
          development: 'Trabajo autónomo y guiado mediante la Guía Oficial de Laboratorio en PDF (Guia_Laboratorio_Cloud_Recon_MTCS_Semana06.pdf). Ejecución de las fases 0 a 5 en la consola de comandos.',
          closure: 'Registro de datos obtenidos en la ficha técnica y resguardo de la sesión en Cloud Shell.',
        },
        {
          id: 'H03',
          label: 'Sesión 03 (Viernes 25 Sep - Hoy)',
          title: 'Cierre de Bitácora, Cómic Pericial de 6 Viñetas y Desafío Gamificado Kahoot',
          start: 'Antes de competir en el Kahoot, ¿cómo podemos ilustrar en 6 cuadros la historia completa del hackeo a Tesla y los comandos que usamos en Cloud Shell?',
          dictation: 'El cierre de la auditoría requiere validar la persistencia del archivo pericial con cat y comprobar la presencia del registro del estudiante utilizando el filtro grep "ALUMNO". Para consolidar los aprendizajes de forma visual y reflexiva, los estudiantes elaboran un cómic técnico de 6 viñetas en su libreta que narra: 1) La brecha en Kubernetes; 2) El silicio Intel Xeon minando Monero; 3) La alarma financiera y el Load Average; 4) La auditoría con whoami e id; 5) El bastionado con /usr/sbin/nologin; y 6) El podio final de Kahoot. La evaluación formativa concluye con el desafío interactivo de 20 reactivos.',
          learningResult: 'El estudiante sintetiza visualmente la intrusión mediante un cómic pericial de 6 viñetas, concluye su bitácora y demuestra dominio en el Kahoot.',
          identification: 'Tema: Cómic Forense de 6 Viñetas y Kahoot. Evidencia: Cómic en libreta sellado, bitácora y podio Kahoot.',
          infographicTitle: 'Cómic de 6 Viñetas y Desafío Kahoot (20 Reactivos)',
          infographicImage: 'mtcs-gestion-archivos-nano-kahoot-semana05.jpg',
          infographicSteps: [
            '1. Cierre en Nano: Guardar con Ctrl+O, salir con Ctrl+X y filtrar con grep "ALUMNO".',
            '2. Cómic en Libreta: Rejilla de 6 viñetas narrando el caso Tesla y los comandos en Cloud Shell.',
            '3. Entrega Classroom: Subida formal del documento Docs con las 4 capturas requeridas (código j6bnku3j).',
            '4. Desafío Kahoot: 20 reactivos (20 seg/reactivo) con retroalimentación grupal y podio.',
          ],
          development: 'Finalización de la bitácora en terminal, creación del cómic pericial de 6 viñetas en libreta como acordeón visual previo, entrega en Classroom y aplicación del Kahoot oficial de 20 reactivos.',
          closure: 'Publicación del podio de ganadores en Kahoot, sellado de libretas (cómic + bitácora) y cierre de semana.',
        },
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'Estudio de caso Tesla: Cryptojacking en la nube y resumen pericial',
          hourIds: ['H01'],
          product: 'Lectura analizada del caso Tesla, resumen analítico pericial en libreta y cuestionario de control con sello docente.',
          unlockDate: '2026-09-23',
          unlockLabel: 'Miércoles 23 de Septiembre (18:30 hrs)',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'Laboratorio en Google Cloud Shell: Misión Cloud Recon (Guía PDF)',
          hourIds: ['H02'],
          product: 'Terminal activa verificada, ejecución de Fases 0 a 5 en la Guía Oficial en PDF y avance de bitácora en nano.',
          unlockDate: '2026-09-24',
          unlockLabel: 'Jueves 24 de Septiembre (16:50 hrs)',
        },
        {
          id: 'S03',
          label: 'Sesión 03',
          duration: '2 horas',
          title: 'Cierre de bitácora, Cómic pericial de 6 viñetas y Desafío Kahoot (20 Reactivos)',
          hourIds: ['H03'],
          product: 'Cómic de 6 viñetas dibujado y coloreado en libreta, bitácora sellada, reporte en Classroom (j6bnku3j) y podio Kahoot.',
          unlockDate: '2026-09-25',
          unlockLabel: 'Viernes 25 de Septiembre (18:30 hrs)',
        },
      ],
    },
    {
      id: 'W07',
      label: 'Semana 07',
      dateRange: '28 Sep - 02 Oct',
      status: 'Completada',
      corteId: 'C2',
      raId: 'RA 2.1',
      title: 'Las Llaves del Reino: Permisos y Mínimo Privilegio en Linux',
      result: 'Aplica el principio de mínimo privilegio y la Tríada CIA, analizando la estructura de usuarios y permisos en Linux (rwx / chmod) y blindando servidores ante configuraciones inseguras.',
      htmlUrl: './html/W07.html',
      pdfUrl: './pdf/Guia_Laboratorio_Forense_Linux_MTCS_Semana07.pdf',
      identification: {
        place: 'Aula de Clase y Laboratorio de Cómputo',
        modality: 'Trabajo individual con libreta y terminal Linux (Cloud Shell)',
        product: 'Tríada CIA en libreta, anatomía de /etc/passwd con ejercicios rwx y laboratorio "Blindando el Servidor"',
      },
      notices: [
        'Arranque del RA 2.1 (Segundo Corte - 20%).',
        'Miércoles 30 Sep: Reactivación con Desafío Kahoot de la Semana 06 e introducción a la Tríada CIA (Sello 1).',
        'Jueves 01 Oct: Anatomía de usuarios (Root vs UID 1000) y lectura forense de permisos rwx (Sello 2).',
        'Viernes 02 Oct: Matemática octal de chmod y laboratorio práctico "Blindando el Servidor" (Sello 3).',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Sesión 01 (Miércoles 30 Sep)',
          title: 'Reactivación Kahoot S06 y Fundamentos de la Tríada CIA',
          hook: '¿Sabían que el 95% de los ciberataques exitosos a nivel mundial no son por hackers de película, sino porque alguien violó una regla de la Tríada CIA o dejó una contraseña débil? Hoy abrimos el corte con nuestro Kahoot pendiente y aprenderemos los 3 mandamientos sagrados de la seguridad.',
          start: '¿Por qué en ciberseguridad todo se resume a proteger la Confidencialidad, Integridad y Disponibilidad?',
          dictation: 'En ciberseguridad, toda protección gira en torno a tres pilares fundamentales conocidos como la Tríada CIA: 1) Confidencialidad: Garantiza que la información solo sea accesible para personas autorizadas; 2) Integridad: Asegura que los datos se mantengan exactos y protegidos contra modificaciones no autorizadas o borrados accidentales; 3) Disponibilidad: Asegura que los servicios y servidores estén operativos en el momento exacto en que los usuarios los necesiten. Regla de Oro: El Principio de Mínimo Privilegio (Zero Trust) exige otorgar únicamente los accesos indispensables para realizar una tarea.',
          workBlock: {
            duration: '25 minutos',
            title: 'Fase de Kahoot y Esquema de Libreta',
            steps: [
              'Competir en el Kahoot S06 (20 reactivos sobre Caso Tesla y terminal Linux). Anotar podio y puntaje en la parte superior de la libreta.',
              'Dibujar en libreta un triángulo grande de la Tríada CIA con 3 divisiones (C, I, A). Redactar en cada arista un ejemplo de la vida real (ej. robo de contraseña, alteración de calificaciones, caída de un servidor).'
            ]
          },
          learningResult: 'El estudiante aplica la Tríada CIA y el principio de mínimo privilegio en el análisis de incidentes de seguridad.',
          identification: 'Tema: Tríada CIA y Principio Zero Trust. Evidencia: Triángulo CIA y registro de Kahoot en libreta sellado.',
          development: 'Evaluación diagnóstica con el Kahoot de la Semana 06 (Caso Tesla y Cloud Recon), dictado técnico sobre la Tríada CIA y elaboración del esquema visual en libreta.',
          closure: 'Firma del Sello 1 y registro del podio de Kahoot.',
          faq: [
            { q: '¿Qué arista rompe un ransomware?', a: 'Disponibilidad (bloquea el acceso) e Integridad al cifrar los archivos sin permiso.' },
            { q: '¿Qué arista rompe tirar el portal escolar?', a: 'Disponibilidad (ataque de denegación de servicio DDoS).' }
          ],
          sello: {
            num: 'Sello 1',
            desc: 'Triángulo de la Tríada CIA en libreta con 3 ejemplos + Puntaje de Kahoot S06 anotado.'
          }
        },
        {
          id: 'H02',
          label: 'Sesión 02 (Jueves 01 Oct · Hora 1)',
          title: 'Auditoría Forense de Identidad: Superusuario Root vs UID y Cuentas Ocultas',
          hook: '¿Sabían que en el código de Linux existe un comando de 7 letras (rm -rf /) que puede borrar un servidor completo en 3 segundos? En Windows sale una ventana que te dice ¿Deseas confirmar?, pero Linux confía ciegamente en root. Si root ordena autodestruirse, la máquina lo hace sin chistar. Por eso nadie trabaja como root; usamos sudo.',
          start: '¿Por qué en Linux nunca se debe iniciar sesión directamente como root para trabajar?',
          dictation: 'En el sistema operativo Linux, la cuenta suprema de administración se denomina root y posee de forma predeterminada el identificador UID 0. Por políticas de ciberseguridad y bastionado (hardening), nunca se opera un servidor directamente desde la sesión de root. Para tareas de mantenimiento se utiliza el comando sudo, el cual otorga privilegios administrativos temporales y genera un registro de auditoría de cada acción ejecutada.',
          workBlock: {
            duration: '25-30 minutos',
            title: 'Misión Cazador de Backdoors y Cuentas Ocultas (Cloud Shell + Libreta)',
            steps: [
              'Paso 1 (Cazador de Backdoors con UID 0): Ejecutar en Cloud Shell: awk -F: \'$3 == 0 {print $1, $3}\' /etc/passwd. Registrar en libreta cuántas cuentas tienen UID 0. Si existiera otra cuenta además de root, documentar que se trata de una puerta trasera.',
              'Paso 2 (Inspección Forense de Tu Cuenta): Ejecutar whoami e id. Anotar en libreta tu nombre de usuario, UID (1000) y grupos a los que perteneces.',
              'Paso 3 (Tabla de Clasificación de Cuentas): Ejecutar head -n 6 /etc/passwd y tail -n 6 /etc/passwd. Construir en libreta una tabla con 4 cuentas (root, daemon, nobody, tu_usuario) indicando: Usuario, UID, Directorio Home y Shell asignado.',
              'Paso 4 (Deducción Técnica): Responder en libreta: ¿Por qué las cuentas de servicio del sistema tienen como shell /usr/sbin/nologin o /bin/false en lugar de /bin/bash?',
              'Paso 5 (El Asalto Fallido a /etc/shadow): Ejecutar cat /etc/shadow. Copiar en la libreta el mensaje exacto de error que arroja el kernel de Linux (Permission denied) y justificar por qué ni siquiera un usuario de informática puede mirar los hashes.'
            ]
          },
          terminalRadar: 'awk -F: \'$3 == 0 {print $1, $3}\' /etc/passwd ➔ root 0\nid ➔ uid=1000(usuario) gid=1000(usuario)...\ncat /etc/shadow ➔ cat: /etc/shadow: Permission denied',
          learningResult: 'El estudiante audita cuentas de sistema y privilegios UID mediante filtros en consola, diferenciando cuentas humanas de servicios protegidos en /etc/passwd y /etc/shadow.',
          identification: 'Tema: Auditoría de Cuentas y Privilegios en Linux. Evidencia: Tabla de 4 cuentas, filtro UID 0 y captura de error de /etc/shadow.',
          development: 'Ejecución de filtros awk y head/tail sobre /etc/passwd en Cloud Shell. Detección de cuentas UID 0, análisis de shells /usr/sbin/nologin e intento de lectura de /etc/shadow para documentar el bloqueo del sistema.',
          closure: 'Revisión grupal rápida del significado del error de /etc/shadow y preparación para la anatomía de permisos rwx.',
          faq: [
            { q: '¿Qué significa que una cuenta tenga UID 0?', a: 'Significa que el kernel de Linux le da autoridad total e ilimitada sobre el sistema, sin importar el nombre que tenga.' },
            { q: '¿Por qué no puedo leer /etc/shadow con mi usuario?', a: 'Porque contiene los hashes criptográficos de las contraseñas y sus permisos son 0000 o 0640 propiedad exclusiva de root.' }
          ],
          sello: {
            num: 'Sello 2 (Parte 1: Identidad)',
            desc: 'Filtro UID 0 anotado + Tabla comparativa de 4 cuentas con shells + Error de /etc/shadow explicado.'
          }
        },
        {
          id: 'H03',
          label: 'Sesión 02 (Jueves 01 Oct · Hora 2)',
          title: 'Laboratorio de Cerraduras Rotas: Anatomía rwx y el Misterio del Búnker',
          hook: '¿Sabían por qué cuando ejecutamos ls -l salen 10 letras raras como -rwxr-xr--? Es un sistema de cerraduras inventado en los años 70 en los Laboratorios Bell que hoy corre en el 96% del top 1 millón de servidores web del planeta. Quien aprende a leer estas 10 letras entiende exactamente si un hacker puede entrar a un servidor o rebotar.',
          start: '¿Qué significan las letras r, w, x que aparecen al ejecutar ls -l en la terminal?',
          dictation: 'En los sistemas basados en UNIX/Linux, los permisos de acceso se dividen en tres tríadas asociadas a tres niveles de propiedad: 1) Dueño (User - u): Creador del archivo; 2) Grupo (Group - g): Cuentas asignadas a un rol específico; 3) Otros (Others - o): Todo usuario que no sea el dueño ni pertenezca al grupo. Los tres permisos fundamentales son: r (Read - Lectura de contenido), w (Write - Modificación o eliminación) y x (Execute - Ejecución como programa o script).',
          workBlock: {
            duration: '25-30 minutos',
            title: 'Laboratorio Hands-on: Bloqueos de Consola y Matriz de Auditoría',
            steps: [
              'Experimento 1 (El Script Desarmado): En Cloud Shell ejecutar: echo \'echo "Auditoría Exitosa"\' > audit.sh. Quitarle permisos de ejecución con: chmod -x audit.sh. Intentar ejecutarlo con: ./audit.sh. Copiar en la libreta el mensaje exacto de error (bash: ./audit.sh: Permission denied). Luego devolverle la ejecución solo al dueño con: chmod u+x audit.sh y verificar su ejecución.',
              'Experimento 2 (El Enigma del Búnker Inaccesible): Crear carpeta con: mkdir bunker y dentro crear touch bunker/secreto.txt. Quitarle el permiso "x" al directorio con: chmod -x bunker. Intentar ingresar con: cd bunker. Anotar el error en libreta y responder la pregunta de oro: ¿Por qué no te deja entrar si todavía tienes permiso de lectura "r"? (Deducción: En directorios, la "x" no es ejecutar programas, ¡es el derecho de cruzar la puerta / navegar!).',
              'Matriz Forense de Auditoría (4 Casos de Empresa en Libreta):',
              '  • Caso A: La llave privada SSH id_rsa tiene permisos -rw-rw-rw-. ¿Por qué el servidor SSH se niega a conectar por seguridad?',
              '  • Caso B: El archivo db_clientes.sql tiene permisos -rw-r-----. Si un usuario pertenece al grupo, ¿puede borrarlo o solo leerlo?',
              '  • Caso C: Un atacante sube un troyano con permisos -rwxrwxrwx. ¿Qué riesgo crítico implica para el servidor?',
              '  • Caso D: Escribe exactamente cómo dejarías los permisos con letras (u, g, o) del archivo config.php que contiene la contraseña de MySQL para que nadie ajeno la lea.'
            ]
          },
          terminalRadar: 'chmod -x audit.sh && ./audit.sh ➔ bash: ./audit.sh: Permission denied\nchmod -x bunker && cd bunker ➔ bash: cd: bunker: Permission denied\nls -ld bunker ➔ drw-r--r-- 2 user user ... bunker',
          learningResult: 'El estudiante ejecuta pruebas de denegación de privilegios en consola con chmod (scripts y directorios), deduciendo la función operativa de r, w y x y auditando matrices de seguridad.',
          identification: 'Tema: Tríadas rwx y Dinámica de Denegación de Permisos. Evidencia: Registro de experimentos 1 y 2 en consola + Matriz de 4 casos resuelta.',
          development: 'Ejecución experimental de denegación de permisos en Cloud Shell: script sin bit "x" y directorio bloqueado con chmod -x. Resolución analítica de la matriz forense de 4 casos empresariales.',
          closure: 'Firma y cotejo del Sello 2 completo (Evidencias de H02 + Experimentos y Matriz de H03).',
          faq: [
            { q: '¿Qué significa la "x" en una carpeta?', a: 'Significa permiso de acceso/travesía. Sin "x", no puedes hacer cd a la carpeta ni acceder a sus archivos, aunque tengas "r".' },
            { q: '¿Por qué SSH rechaza una llave con 666 o rwx para otros?', a: 'Porque OpenSSH exige que las llaves privadas sean estrictamente confidenciales (600 / -rw-------). Si cualquiera puede leerla, la rechaza por insegura.' }
          ],
          sello: {
            num: 'Sello 2',
            desc: 'Tabla de cuentas (H02) + Los 2 experimentos de bloqueo documentados + Matriz de 4 casos resuelta (H03).'
          }
        },
        {
          id: 'H04',
          label: 'Sesión 03 (Viernes 02 Oct · Hora 1)',
          title: 'Cálculo y Notación Octal de Permisos: El Comando chmod',
          hook: '¿Por qué los administradores de sistemas no escriben letras y prefieren decir números como 755 o 644? En los inicios de la computación, la memoria RAM era tan escasa que inventaron un truco matemático binario: sumando solo 3 números (4 para leer, 2 para escribir y 1 para ejecutar), el procesador sabe a quién dejar pasar en microsegundos.',
          start: '¿Por qué los administradores de sistemas usamos números como 755 o 644 para cambiar permisos?',
          dictation: 'Para optimizar la administración de permisos, Linux implementa la notación octal asignando pesos numéricos binarios: Lectura (r) equivale a 4, Escritura (w) equivale a 2 y Ejecución (x) equivale a 1. Mediante la suma de estos valores se genera un número de tres dígitos que representa de forma exacta los privilegios del Dueño, Grupo y Otros. El comando del sistema para modificar estos atributos es chmod (Change Mode).',
          workBlock: {
            duration: '20 minutos',
            title: 'Tabla Matemática y Reto de Cálculo Mental',
            steps: [
              'Copiar la regla matemática en libreta: r=4, w=2, x=1, -=0.',
              'Construir la tabla de 4 sumas: 4+2+1=7 (Todo), 4+2+0=6 (rw), 4+0+1=5 (rx), 4+0+0=4 (r).',
              'Calcular el número octal de: 1) -rwxr-xr-- (754), 2) -rw-r--r-- (644) y 3) -rwx------ (700).'
            ]
          },
          learningResult: 'El estudiante calcula notaciones octales de permisos y aplica cambios de seguridad con chmod.',
          identification: 'Tema: Notación Octal y Comando chmod. Evidencia: Matriz de sumas 4-2-1 en libreta.',
          development: 'Tabla matemática de sumas (4+2+1=7, 4+2+0=6, 4+0+1=5). Análisis de los códigos de la industria: 777 (peligro), 755 (servidor/web), 644 (archivos) y 600 (blindado).',
          closure: 'Resolución del reto rápido de cálculo octal en libreta.',
          faq: [
            { q: '¿Por qué no usar 777 siempre?', a: 'Porque es como dejar la puerta de tu casa abierta con un letrero de bienvenida a cualquier ladrón.' }
          ],
          sello: {
            num: 'Sello 3 (Parte 1)',
            desc: 'Tabla matemática de sumas 4-2-1 y cálculos octales resueltos.'
          }
        },
        {
          id: 'H05',
          label: 'Sesión 03 (Viernes 02 Oct · Hora 2)',
          title: 'Laboratorio Hands-on: Misión Blindando el Servidor y Cierre Semanal',
          hook: 'Caso real: En 2023 un programador dejó una base de datos con 2 millones de registros con permiso 777 en la nube. Un bot automatizado la encontró en menos de 4 minutos y la borró pidiendo rescate. Hoy ustedes son el Blue Team que evitará que eso pase.',
          start: '¿Cómo solucionar un servidor donde un administrador novato dejó archivos confidenciales con 777?',
          dictation: 'El endurecimiento o bastionado de servidores requiere auditar permisos inseguros y aplicar el principio de menor privilegio. En esta misión, los estudiantes crean un entorno con archivos vulnerables (chmod 777), identifican las brechas con ls -l y aplican las correcciones pertinentes: chmod 600 para claves privadas, chmod 640 para bases de datos y chmod 644 para archivos públicos, validando la inmutabilidad de la configuración.',
          workBlock: {
            duration: '30 minutos',
            title: 'Misión Blue Team en Google Cloud Shell',
            steps: [
              'Crear carpeta lab_semana07 con archivos clave.key, base_datos.sql y web.html.',
              'Simular la falla del novato: chmod 777 * y comprobar el color verde de alerta con ls -l.',
              'Blindar clave.key con chmod 600 (solo el dueño puede leer).',
              'Asegurar base_datos.sql con chmod 640 (dueño edita, grupo lee).',
              'Publicar web.html con chmod 644 (todos leen, solo dueño edita).',
              'Validar con ls -l, tomar captura y entregar en Classroom (j6bnku3j).'
            ]
          },
          terminalRadar: 'chmod 600 clave.key ➔ -rw------- 1 user user clave.key\nchmod 640 base_datos.sql ➔ -rw-r----- 1 user user base_datos.sql\nchmod 644 web.html ➔ -rw-r--r-- 1 user user web.html',
          learningResult: 'El estudiante ejecuta una auditoría práctica de permisos, corrige vulnerabilidades con chmod y documenta la evidencia.',
          identification: 'Tema: Bastionado de Permisos en Servidores. Evidencia: Terminal con ls -l blindado, Sello 3 y entrega en Classroom.',
          development: 'Práctica guiada en Google Cloud Shell creando la carpeta lab_semana07, simulando la brecha con 777 y aplicando el blindaje 600, 640 y 644. Captura de pantalla para Google Classroom.',
          closure: 'Firma del Sello 3, encuadre para la subida en Google Classroom (j6bnku3j) y cierre de semana.',
          faq: [
            { q: '¿Por qué me sale Operation not permitted?', a: 'Solo el dueño o root con sudo pueden cambiar permisos de un archivo.' }
          ],
          sello: {
            num: 'Sello 3',
            desc: 'Terminal con ls -l mostrando clave.key (600), base_datos.sql (640) y web.html (644).'
          }
        },
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'Reactivación Kahoot S06 y Fundamentos de la Tríada CIA',
          hourIds: ['H01'],
          product: 'Puntaje de Kahoot registrado y esquema de la Tríada CIA (Confidencialidad, Integridad, Disponibilidad) en libreta.',
          unlockDate: '2026-09-30',
          unlockLabel: 'Miércoles 30 de Septiembre (18:30 hrs)',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'Identidad de Usuarios (Root vs Sudo) y Anatomía de Permisos (rwx)',
          hourIds: ['H02', 'H03'],
          product: 'Diagrama de campos de /etc/passwd y resolución de 3 casos prácticos de permisos rwx en libreta.',
          unlockDate: '2026-10-01',
          unlockLabel: 'Jueves 01 de Octubre (16:50 hrs)',
        },
        {
          id: 'S03',
          label: 'Sesión 03',
          duration: '2 horas',
          title: 'Matemática Octal (chmod) y Laboratorio "Blindando el Servidor"',
          hourIds: ['H04', 'H05'],
          product: 'Matriz de cálculo octal completada, terminal con permisos corregidos y entrega en Classroom (j6bnku3j).',
          unlockDate: '2026-10-02',
          unlockLabel: 'Viernes 02 de Octubre (18:30 hrs)',
        },
      ],
    },
    {
      id: 'W08',
      label: 'Semana 08',
      dateRange: '05 - 09 Oct',
      status: 'Histórico',
      defaultWeek: false,
      corteId: 'C2',
      raId: 'RA 2.1',
      title: 'Tríada CIA, Cerraduras en Linux y Gran Batalla Kahoot',
      result: 'Consolida la Tríada CIA y el principio de mínimo privilegio mediante organizadores gráficos, audita usuarios y permisos en Linux (rwx / chmod) y evalúa el dominio técnico en el laboratorio forense.',
      pdfUrl: './pdf/Guia_Laboratorio_Forense_Linux_MTCS_Semana07.pdf',
      identification: {
        place: 'Aula de Clase y Laboratorio de Cómputo',
        modality: 'Trabajo individual con libreta y Google Cloud Shell',
        product: 'Visualizador gráfico de Tríada CIA en libreta, laboratorio de rwx/chmod en terminal y Gran Kahoot de Cierre',
      },
      notices: [
        'Consolidación del RA 2.1 (Segundo Corte - 20%).',
        'Miércoles 07 Oct: Tríada CIA a fondo, casos reales de impacto y construcción del Visualizador Gráfico en libreta (Sello 1).',
        'Jueves 08 Oct: Cazador de Backdoors (/etc/passwd, root vs sudo) y Anatomía de Permisos rwx en Cloud Shell (Sello 2).',
        'Viernes 09 Oct: El Laboratorio del Búnker, Matemática de chmod y Gran Kahoot de Cierre de Semana (Sello 3).',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Sesión 01 (Miércoles 07 Oct)',
          title: 'La Tríada CIA y Visualizador Gráfico de Ciberdefensa',
          hook: 'Si un atacante roba tus contraseñas vulnera la Confidencialidad; si altera tus notas en el sistema vulnera la Integridad; si tira la plataforma escolar en inscripciones vulnera la Disponibilidad. Hoy construimos el mapa mental definitivo de defensa.',
          start: '¿Cómo se relacionan las amenazas reales (Phishing, SQLi, DDoS) con los 3 pilares de la seguridad?',
          dictation: 'La Tríada CIA constituye la base doctrinaria de la seguridad informática: Confidencialidad (preservar el secreto ante accesos no autorizados), Integridad (garantizar la exactitud y no alteración de la información) y Disponibilidad (asegurar el acceso oportuno y confiable a los sistemas). El Principio de Mínimo Privilegio (Zero Trust) actúa como eje rector: ningún usuario o proceso debe contar con más privilegios de los estrictamente necesarios para su función.',
          workBlock: {
            duration: '30 minutos',
            title: 'Construcción del Visualizador Gráfico en Libreta',
            steps: [
              'Dividir la cuartilla en 3 columnas o bloques: Confidencialidad, Integridad y Disponibilidad.',
              'Anotar en cada bloque: Definición, Amenaza de impacto real y Mecanismo de defensa (Cifrado, Hashes, Respaldos).',
              'Colocar al centro o encabezado el principio Zero Trust / Mínimo Privilegio.',
              'Redactar un caso práctico personal de protección de sus cuentas digitales.'
            ]
          },
          learningResult: 'El estudiante aplica la Tríada CIA y el principio de mínimo privilegio en el diseño de un organizador visual defensivo.',
          identification: 'Tema: Tríada CIA y Principio Zero Trust. Evidencia: Visualizador Gráfico en libreta sellado.',
          development: 'Exposición docente con ejemplos reales de impacto (fuga de contraseñas, alteración de registros y ataques DDoS). Dictado técnico y construcción guiada del visualizador gráfico.',
          closure: 'Firma y sellado del Sello 1 en libreta.',
          faq: [
            { q: '¿Cuál pilar es el más importante de los tres?', a: 'Depende del sistema: en un hospital la Disponibilidad salva vidas; en un banco la Integridad y Confidencialidad protegen el dinero.' }
          ],
          sello: {
            num: 'Sello 1',
            desc: 'Visualizador Gráfico de la Tríada CIA y Principio de Mínimo Privilegio en libreta.'
          }
        },
        {
          id: 'H02',
          label: 'Sesión 02 (Jueves 08 Oct · Hora 1)',
          title: '¿Cómo Viajan los Secretos en Internet? (Confidencialidad y Base64)',
          hook: 'Cuando mandan un mensaje por WhatsApp o compran en línea, sus contraseñas viajan por cables y antenas públicas. Si viajaran en español normal, cualquiera los espiaría. Hoy nos convertiremos en ciberespías y aprenderemos cómo la terminal camufla la información.',
          start: '¿Por qué nunca se deben transmitir contraseñas o datos bancarios en texto legible?',
          dictation: 'En ciberseguridad, la Confidencialidad se garantiza transformando la información legible en código ininteligible para evitar que intermediarios no autorizados la comprendan. La codificación en Base64 es un estándar internacional que convierte secuencias de texto o binarios en un conjunto seguro de 64 caracteres imprimibles (letras mayúsculas, minúsculas, números y signos). Es la base con la que viajan contraseñas en cabeceras de red, tokens de sesión y archivos adjuntos en Internet.',
          workBlock: {
            duration: '25 minutos',
            title: 'Conceptos Clave de Criptografía en Libreta',
            steps: [
              'Definir en libreta texto en claro (plaintext) vs texto codificado (ciphertext).',
              'Registrar la regla de oro: Base64 camufla a simple vista; la criptografía robusta protege con llave matemática.',
              'Dibujar el esquema de transmisión: Mensaje legible ➔ [ Algoritmo Base64 ] ➔ Código Oculto.'
            ]
          },
          learningResult: 'El estudiante comprende los principios de ofuscación y codificación como primer nivel de confidencialidad en redes.',
          identification: 'Tema: Confidencialidad y Codificación Base64. Evidencia: Apunte y esquema de criptografía básica.',
          development: 'Explicación del riesgo de transmisión de datos en claro en redes públicas. Dictado técnico sobre el estándar Base64 y su aplicación en la industria.',
          closure: 'Reflexión grupal y preparación para la práctica en Google Cloud Shell.',
          faq: [
            { q: '¿Base64 es un cifrado inviolable?', a: 'No, es una codificación de transporte. Cualquiera con la herramienta base64 puede decodificarlo, pero evita la lectura directa a simple vista.' }
          ],
          sello: {
            num: 'Sello 2 (Parte 1)',
            desc: 'Apunte teórico de Confidencialidad y esquema de Base64 en libreta.'
          }
        },
        {
          id: 'H03',
          label: 'Sesión 02 (Jueves 08 Oct · Hora 2)',
          title: 'Misión Ciberespía: Cifrado y Descifrado en Google Cloud Shell',
          hook: 'Vamos a convertir su terminal en una estación de inteligencia militar. Crearán su propio mensaje secreto, lo transformarán en código y retarán a su compañero a descifrarlo.',
          start: '¿Cómo transformar una frase en código ininteligible con un solo comando de Linux?',
          dictation: 'En la terminal de Linux, el comando base64 permite codificar y decodificar flujos de texto en tiempo real. Mediante la tubería (|), redirigimos la salida del comando echo hacia base64 para camuflar el mensaje. Para revertir la transformación y recuperar el texto original, se utiliza el parámetro -d (decode), permitiendo la verificación inmediata de la información.',
          workBlock: {
            duration: '25 minutos',
            title: 'Laboratorio de Mensajes Secretos',
            steps: [
              'Camuflar mensaje propio: echo "Mision aprobada" | base64 y registrar el código resultante.',
              'Descifrar el código en terminal con: echo "CODIGO..." | base64 -d.',
              'Reto por parejas: Intercambiar un código en papel con su compañero de banca para descifrarlo en su consola.',
              'Anotar en libreta: Mensaje original, código base64 y mensaje descifrado del compañero.'
            ]
          },
          terminalRadar: 'echo "Hola" | base64 ➔ SG9sYQo=\necho "SG9sYQo=" | base64 -d ➔ Hola',
          learningResult: 'El estudiante aplica comandos de codificación y decodificación en terminal para salvaguardar la confidencialidad de la información.',
          identification: 'Tema: Práctica Forense de Codificación Base64. Evidencia: Registro del mensaje propio y descifrado en libreta sellado.',
          development: 'Demostración en pantalla del uso de base64 con tubería. Práctica guiada por parejas de intercambio de mensajes secretos.',
          closure: 'Revisión de libretas y sellado del Sello 2.',
          faq: [
            { q: '¿Qué pasa si olvido poner la bandera -d?', a: 'La terminal volverá a codificar el código ya codificado en lugar de descifrarlo.' }
          ],
          sello: {
            num: 'Sello 2',
            desc: 'Laboratorio Ciberespía: Mensaje en Base64 propio y descifrado de compañero en libreta.'
          }
        },
        {
          id: 'H04',
          label: 'Sesión 03 (Viernes 09 Oct · Hora 1)',
          title: 'El Candado Digital (chmod) y la Huella Digital Forense (md5sum)',
          hook: 'Ayer camuflamos mensajes en tránsito. Hoy aprenderán a blindar archivos en disco con chmod 000 y descubriremos el secreto que usan los bancos y los forenses para detectar si un hacker alteró una sola letra de un documento: la huella digital matemática (Hash md5sum).',
          start: '¿Cómo sabe un analista forense si un archivo fue alterado sin tener que leerlo completo?',
          dictation: 'En ciberseguridad, la Integridad se verifica mediante funciones hash como MD5, las cuales generan una huella digital matemática única e irreversible de 32 caracteres. El denominado Efecto Avalancha establece que la modificación de un solo carácter en el archivo altera completamente toda la huella resultante. En paralelo, el control de acceso en reposo se gestiona con directivas chmod, empleando 000 para bloqueo total y 600 para bóveda personal del dueño.',
          workBlock: {
            duration: '30 minutos',
            title: 'Laboratorio de Candados y Huellas Digitales',
            steps: [
              'Candado total: echo "Clave: 98765" > secretos.txt y aplicar chmod 000 secretos.txt (copiar el Permission denied).',
              'Bóveda personal: aplicar chmod 600 secretos.txt y comprobar lectura con cat.',
              'Efecto Avalancha en vivo: ejecutar echo "Felipe" | md5sum y luego echo "Felipe." | md5sum para ver cambiar la huella al 100%.',
              'Reto del Examen Hackeado: crear boleta.txt con nota 10, sacar md5sum boleta.txt, alterar la nota a 100 y comprobar que los hashes no coinciden.',
              'Dibujar en libreta el Semáforo de Permisos (000, 600, 644) y la deducción de Integridad.'
            ]
          },
          terminalRadar: 'chmod 000 secretos.txt ➔ cat: Permission denied\necho "Felipe" | md5sum ➔ 955848e...\necho "Felipe." | md5sum ➔ 3d18c2b...',
          learningResult: 'El estudiante aplica candados digitales con chmod y comprueba la integridad de la información mediante análisis forense con md5sum.',
          identification: 'Tema: Candados chmod e Integridad con md5sum. Evidencia: Error de consola, Efecto Avalancha y Semáforo sellados.',
          development: 'Práctica guiada en Google Cloud Shell alternando permisos de acceso 000/600 y experimentación con funciones hash MD5 demostrando el Efecto Avalancha.',
          closure: 'Revisión de libretas y apertura de la sesión de Kahoot.',
          faq: [
            { q: '¿Se puede descifrar un hash MD5 para recuperar la palabra?', a: 'No, los hashes son matemáticamente unidireccionales (de un solo sentido), no son reversibles como Base64.' }
          ],
          sello: {
            num: 'Sello 3 (Parte 1)',
            desc: 'Práctica de Candados chmod (000/600) y Huella Forense md5sum en libreta.'
          }
        },
        {
          id: 'H05',
          label: 'Sesión 03 (Viernes 09 Oct · Hora 2)',
          title: '🏆 Gran Kahoot de Cierre de Semana y Sellado Final',
          hook: 'Llegó la hora de la verdad: Tríada CIA, mensajes secretos en Base64 y los candados de Linux. Abran kahoot.it y compitan por el podio de ciberseguridad de 501.',
          start: '¿Quién dominará el podio en la batalla de ciberdefensa del corte?',
          dictation: 'La evaluación formativa gamificada afianza los conceptos de Confidencialidad, Integridad y Disponibilidad, la transformación de datos con Base64 y el control de accesos con chmod. Permite medir el aprendizaje de forma ágil, participativa y colaborativa en el cierre de ciclo semanal.',
          workBlock: {
            duration: '30 minutos',
            title: 'Batalla Kahoot y Evaluación Semanal',
            steps: [
              'Ingresar a kahoot.it con el PIN proyectado en pantalla.',
              'Resolver los reactivos sobre Tríada CIA, Base64 y permisos chmod.',
              'Registrar podio, puntaje y reflexiones en libreta.',
              'Revisión final de evidencias de la semana y estampado del Sello 3.'
            ]
          },
          learningResult: 'El estudiante demuestra dominio integral de los conceptos de ciberseguridad, criptografía básica y permisos en un entorno interactivo.',
          identification: 'Tema: Evaluación Formativa Integral RA 2.1. Evidencia: Podio de Kahoot y libreta sellada con Sello 3.',
          development: 'Desarrollo de la sesión interactiva en Kahoot, retroalimentación reactivo por reactivo y sellado final de libretas.',
          closure: 'Firma y sellado del Sello 3, felicitación al grupo y cierre de semana.',
          faq: [
            { q: '¿Qué cuenta si no alcancé podio en Kahoot?', a: 'Lo importante es tu participación, registrar tu puntaje y demostrar la libreta completa con los sellos 1, 2 y 3.' }
          ],
          sello: {
            num: 'Sello 3',
            desc: 'Semáforo de Permisos + Podio y puntaje de Kahoot registrado en libreta.'
          }
        }
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'La Tríada CIA y Visualizador Gráfico de Ciberdefensa',
          hourIds: ['H01'],
          product: 'Visualizador Gráfico de la Tríada CIA y Principio de Mínimo Privilegio (Zero Trust) en libreta.',
          unlockDate: '2026-10-07',
          unlockLabel: 'Miércoles 07 de Octubre (18:30 hrs)',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'Misión Ciberespía: Criptografía Exprés en Terminal (Base64)',
          hourIds: ['H02', 'H03'],
          product: 'Apunte de Confidencialidad, mensaje propio cifrado y mensaje de compañero descifrado en libreta.',
          unlockDate: '2026-10-08',
          unlockLabel: 'Jueves 08 de Octubre (16:50 hrs)',
        },
        {
          id: 'S03',
          label: 'Sesión 03',
          duration: '2 horas',
          title: 'El Candado Digital de Linux (chmod 000/600) y Gran Kahoot',
          hourIds: ['H04', 'H05'],
          product: 'Semáforo de permisos (000, 600, 644), captura del Permission denied y podio de Kahoot en libreta.',
          unlockDate: '2026-10-09',
          unlockLabel: 'Viernes 09 de Octubre (18:30 hrs)',
        },
      ],
    },
    {
      id: 'W09',
      label: 'Semana 09',
      dateRange: '12 - 16 Oct',
      status: 'Completada',
      corteId: 'C2',
      raId: 'RA 2.2',
      title: 'El Asalto a las Contraseñas: Fuerza Bruta, OpenSSL y Escudo MFA',
      result: 'Distingue y aplica protocolos tecnológicos y criterios de confidencialidad, experimentando con ataques de diccionario, entropía de claves con OpenSSL y análisis de tráfico plano vs cifrado (HTTP vs HTTPS).',
      pdfUrl: './pdf/Guia_Laboratorio_Forense_Linux_MTCS_Semana07.pdf',
      identification: {
        place: 'Aula de Clase y Laboratorio de Cómputo',
        modality: 'Trabajo individual con libreta y Google Cloud Shell',
        product: 'Matriz del Riesgo, tabla de entropía, generación con openssl, comparativa HTTP/HTTPS y Gran Kahoot',
      },
      notices: [
        'Apertura oficial del RA 2.2 (Segundo Corte - 15% · Protocolos y Confidencialidad).',
        'Miércoles 14 Oct: El Triángulo del Riesgo (Activo, Amenaza y Vulnerabilidad) + Matriz de Libreta (Sello 1).',
        'Jueves 15 Oct: La Guerra de las Contraseñas (Fuerza Bruta vs Diccionarios) y Claves Militares con OpenSSL (Sello 2).',
        'Viernes 16 Oct: Auditoría Forense con Black Mirror (Triángulo del Riesgo en Videojuegos Inmersivos) y Gran Kahoot Semana 09 (Sello 3).',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Sesión 01 (Miércoles 14 Oct)',
          title: 'El Triángulo del Riesgo: Activos, Amenazas y Vulnerabilidades',
          hook: '¿Sabían que los hackers casi nunca atacan la computadora más difícil, sino a la persona más confiada? En un banco pueden tener un firewall de 10 millones de pesos, pero si el cajero deja su contraseña pegada en un post-it, el banco está hackeado.',
          start: '¿Cómo se relacionan un activo valioso, una amenaza informática y una vulnerabilidad en un incidente real?',
          dictationTitle: 'EL TRIÁNGULO DEL RIESGO EN CIBERSEGURIDAD: ACTIVOS, AMENAZAS Y VULNERABILIDADES',
          dictation: 'En ciberseguridad corporativa, la gestión del riesgo se fundamenta en tres componentes interdependientes: 1) Activo de Información: Todo dato, sistema o infraestructura que posee valor tangible o intangible para la organización (ejemplos: bases de datos de clientes, propiedad intelectual, dinero digital o expedientes escolares); 2) Amenaza: Cualquier agente externo o interno con el potencial de causar daño o explotar un sistema (ejemplos: ciberdelincuentes, software malicioso, filtraciones de empleados o desastres físicos); 3) Vulnerabilidad: Debilidad o fallo en el diseño, configuración o procedimiento que permite a una amenaza materializarse (ejemplos: contraseñas débiles, puertos de red abiertos innecesariamente o software sin actualizar). La fórmula fundamental de la ciberdefensa establece que el Riesgo es directamente proporcional a la probabilidad de que una amenaza explote una vulnerabilidad (Riesgo = Amenaza × Vulnerabilidad). La mitigación consiste en aplicar salvaguardas y controles de seguridad para reducir dicha exposición a niveles tolerables.',
          workBlock: {
            duration: '30 minutos',
            title: 'Construcción de la Matriz de Riesgo en Libreta',
            steps: [
              'Anotar título centrado (tamaño 20) y copiar el dictado oficial justificado (tamaño 14).',
              'Dividir la cuartilla en 3 cuadrantes: 1) El Activo (base de datos escolar), 2) La Amenaza (atacante externo / phishing), 3) La Vulnerabilidad (clave 123456).',
              'Al centro de la página, redactar la fórmula matemática: Riesgo = Amenaza × Vulnerabilidad.',
              'Plantear un ejemplo de mitigación real: Implementar autenticación de dos factores (2FA) y claves de más de 12 caracteres.'
            ]
          },
          visualExample: {
            title: 'Esquema de la Matriz del Riesgo',
            badge: 'Referencia para Libreta',
            description: 'Distribución recomendada para el apunte gráfico de los 3 cuadrantes:',
            mockup: '┌────────────────────────────────────────────────────────┐\n│      [ TÍTULO CENTRADO · TAMAÑO 20 ]                   │\n│                                                        │\n│  [ TEXTO DEL DICTADO OFICIAL JUSTIFICADO · TAMAÑO 14 ] │\n├────────────────────────┬───────────────────────────────┤\n│ 1. EL ACTIVO (Valor)   │ 2. LA AMENAZA (Peligro)       │\n│ • Datos de alumnos     │ • Hacker / Malware espía      │\n│ • Calificaciones       │ • Ataques de phishing         │\n├────────────────────────┴───────────────────────────────┤\n│ 3. LA VULNERABILIDAD (Falla)                           │\n│ • Contraseñas débiles (ej. "admin123")                 │\n│ • Servidores sin parches de seguridad                  │\n├────────────────────────────────────────────────────────┤\n│   FÓRMULA: RIESGO = AMENAZA × VULNERABILIDAD           │\n│   MITIGACIÓN: Actualizar sistemas + Doble Factor (2FA) │\n└────────────────────────────────────────────────────────┘'
          },
          learningResult: 'El estudiante analiza los componentes del riesgo tecnológico y formula medidas de mitigación para salvaguardar activos de información.',
          identification: 'Tema: Gestión del Riesgo Tecnológico. Evidencia: Matriz de Riesgo de 3 cuadrantes en libreta.',
          development: 'Exposición interactiva sobre la anatomía de los ciberataques modernos. Dictado técnico sobre activos y vulnerabilidades, seguido de la elaboración gráfica de la Matriz de Riesgo.',
          closure: 'Revisión y sellado del Sello 1 en libreta.',
          faq: [
            { q: '¿Si no hay vulnerabilidad, existe riesgo?', a: 'El riesgo se reduce prácticamente a cero, porque aunque exista la amenaza, no tiene ninguna puerta para entrar.' }
          ],
          sello: {
            num: 'Sello 1',
            desc: 'Matriz de Riesgo con los 3 cuadrantes, fórmula y ejemplo de mitigación en libreta.'
          }
        },
        {
          id: 'H02',
          label: 'Sesión 02 (Jueves 15 Oct · Hora 1)',
          title: 'La Guerra de las Contraseñas: Fuerza Bruta vs Diccionarios',
          hook: '¿Sabían que en México la contraseña más usada sigue siendo "123456"? Los hackers usan una lista filtrada real con 32 millones de contraseñas llamada RockYou. Si tu clave está ahí, tardan 0.001 segundos en entrar.',
          start: '¿Cómo calcula un atacante el tiempo necesario para quebrar una contraseña por fuerza bruta?',
          dictationTitle: 'LA GUERRA DE LAS CONTRASEÑAS: ATAQUES DE DICCIONARIO Y FUERZA BRUTA',
          dictation: 'El mecanismo de autenticación más extendido en los sistemas informáticos sigue siendo la contraseña, representando simultáneamente el eslabón más vulnerable de la cadena de seguridad. Los atacantes no intentan adivinar contraseñas de forma manual, sino mediante herramientas automatizadas que ejecutan dos vectores principales: 1) Ataque por Fuerza Bruta: Prueba matemática exhaustiva de todas las combinaciones posibles de caracteres hasta dar con la correcta; su efectividad depende directamente de la longitud de la clave y de la potencia de cómputo del atacante; 2) Ataque de Diccionario: Utiliza listas masivas de contraseñas previamente filtradas y palabras comunes (como la célebre lista RockYou que contiene más de 32 millones de registros). Una contraseña compuesta únicamente por 6 u 8 caracteres numéricos puede ser vulnerada en milisegundos mediante aceleración por GPU. Para neutralizar estos ataques, se exige una longitud mínima de 12 a 16 caracteres alfanuméricos con caracteres especiales, alcanzando una entropía que eleva el tiempo de descifrado a miles de millones de años.',
          workBlock: {
            duration: '25 minutos',
            title: 'Tabla de Entropía y Tiempos de Ruptura',
            steps: [
              'Anotar título centrado (tamaño 20) y dictado justificado (tamaño 14).',
              'Dibujar en libreta una tabla comparativa de 4 niveles: Débil (6 núm), Regular (8 letras), Fuerte (10 letras+núm), Militar (14 alfanum con símbolos).',
              'Registrar los tiempos de ruptura estimados por GPU: de 0.001 segundos a más de 35,000 años.',
              'Responder: ¿Por qué las plataformas bloquean el acceso tras 3 o 5 intentos fallidos?'
            ]
          },
          visualExample: {
            title: 'Tabla de Entropía de Contraseñas',
            badge: 'Tiempos de Ruptura',
            description: 'Muestra de clasificación de contraseñas para libreta:',
            mockup: '┌─────────────────┬──────────────┬───────────────────────────────┐\n│ TIPO DE CLAVE   │ EJEMPLO      │ TIEMPO ESTIMADO DE RUPTURA    │\n├─────────────────┼──────────────┼───────────────────────────────┤\n│ Débil (6 car.)  │ 123456       │ 0.001 segundos (Instantáneo)  │\n│ Media (8 car.)  │ escuelaa     │ 3 minutos por diccionario     │\n│ Fuerte (10 car.)│ Escuel4#26   │ 4 semanas por fuerza bruta    │\n│ Militar (14 c.) │ xK9$mP2!qL9@ │ +35,000 años (Invulnerable)   │\n└─────────────────┴──────────────┴───────────────────────────────┘'
          },
          learningResult: 'El estudiante evalúa la fortaleza de contraseñas basándose en su longitud, complejidad y entropía criptográfica.',
          identification: 'Tema: Entropía y Ataques de Diccionario. Evidencia: Tabla comparativa de 4 niveles de contraseñas sellada.',
          development: 'Análisis de vectores de ataque por fuerza bruta y diccionarios de filtraciones masivas (RockYou). Construcción guiada de la tabla de entropía.',
          closure: 'Reflexión grupal y preparación para la práctica en Cloud Shell.',
          faq: [
            { q: '¿Qué es la lista RockYou?', a: 'Un archivo de texto real filtrado en 2009 que contiene más de 32 millones de contraseñas comunes usadas en ataques.' }
          ],
          sello: {
            num: 'Sello 2 (Parte 1)',
            desc: 'Tabla de entropía y tiempos de descifrado de contraseñas en libreta.'
          }
        },
        {
          id: 'H03',
          label: 'Sesión 02 (Jueves 15 Oct · Hora 2)',
          title: 'Generación Robusta de Secretos con Criptografía OpenSSL',
          hook: 'En ciberseguridad nunca inventamos contraseñas usando nuestra cabeza porque los atacantes usan psicología. Usamos la entropía matemática del procesador para generar claves militares.',
          start: '¿Cómo utilizar el motor criptográfico de Linux para generar contraseñas invulnerables?',
          dictationTitle: 'GENERACIÓN ROBUSTA DE SECRETOS CON CRIPTOGRAFÍA OPENSSL',
          dictation: 'Para garantizar que los secretos administrativos, credenciales de conexión y tokens de autenticación posean verdadera entropía matemática, los administradores de sistemas y analistas de ciberseguridad nunca inventan contraseñas basadas en nombres o palabras del diccionario. En entornos de producción GNU/Linux se emplean herramientas criptográficas como OpenSSL acopladas al generador de números pseudoaleatorios del kernel (/dev/urandom). Mediante el comando openssl rand, el procesador genera cadenas binarias aleatorias codificadas en Base64 o hexadecimal que garantizan una distribución estadística uniforme, anulando por completo la efectividad de los ataques de diccionario y forzando al atacante a un coste computacional inasumible.',
          workBlock: {
            duration: '25 minutos',
            title: 'Taller en Google Cloud Shell: Claves Militares',
            steps: [
              'Generar clave militar de 12 caracteres: openssl rand -base64 12.',
              'Generar superclave bancaria de 18 caracteres: openssl rand -base64 18.',
              'Guardar el secreto en un archivo: openssl rand -base64 16 > mis_claves.txt.',
              'Blindar con candado de dueño: chmod 600 mis_claves.txt.',
              'Anotar en libreta: La clave generada y la salida de ls -l mis_claves.txt (-rw-------).'
            ]
          },
          terminalRadar: 'openssl rand -base64 18 ➔ kL9#mP2!qL9@vX7$... \nchmod 600 mis_claves.txt\nls -l mis_claves.txt ➔ -rw------- 1 user user',
          learningResult: 'El estudiante utiliza herramientas de línea de comandos para generar secretos criptográficos y aplicar permisos de restricción en Linux.',
          identification: 'Tema: Generación Criptográfica con OpenSSL. Evidencia: Terminal con openssl y archivo blindado registrado.',
          development: 'Demostración de generación pseudoaleatoria con openssl en Cloud Shell. Creación y aseguramiento del archivo mis_claves.txt con permisos 600.',
          closure: 'Firma y sellado del Sello 2 en libreta.',
          faq: [
            { q: '¿Por qué base64 en openssl rand?', a: 'Porque convierte los bytes aleatorios crudos en caracteres legibles que se pueden escribir en cualquier teclado.' }
          ],
          sello: {
            num: 'Sello 2',
            desc: 'Generación con openssl rand y archivo mis_claves.txt con chmod 600 en libreta.'
          }
        },
        {
          id: 'H04',
          label: 'Sesión 03 (Viernes 16 Oct · Hora 1)',
          title: 'Auditoría Forense de Videojuegos: El Triángulo del Riesgo en Black Mirror',
          hook: 'Imaginen un videojuego tan inmersivo que se conecta directamente a sus neuronas para leer sus peores miedos... pero el sujeto olvida apagar su celular y no existe ningún botón de apagado de emergencia. Hoy veremos cómo un fallo físico destruye la mente en segundos.',
          start: '¿Cómo se materializa el Triángulo del Riesgo y colapsa la Tríada CIA en un videojuego neuronal?',
          dictationTitle: 'AUDITORÍA FORENSE DE SISTEMAS INMERSIVOS Y EL TRIÁNGULO DEL RIESGO',
          dictation: 'En ciberseguridad, la evaluación de riesgos en entornos inmersivos y tecnologías neuronales exige la aplicación estricta de la Tríada CIA y controles de mitigación física. Cuando un sistema interactúa con datos biométricos y neuronales, el Activo más crítico es la integridad mental y privacidad del usuario. La ausencia de mecanismos de desconexión física de emergencia (Kill Switch), la omisión de aislamiento electromagnético (como permitir teléfonos celulares encendidos) y la firma de acuerdos abusivos representan vulnerabilidades críticas que exponen al sistema a fallas catastróficas. Toda tecnología sin controles de riesgo auditados vulnera simultáneamente la Confidencialidad, Integridad y Disponibilidad del sujeto.',
          workBlock: {
            duration: '25 minutos',
            title: 'Ficha de Auditoría Forense: Caso Black Mirror en Libreta',
            steps: [
              'Anotar título centrado (tamaño 20) y dictado oficial justificado (tamaño 14).',
              'Identificar el Activo en riesgo: la mente, recuerdos y datos neuronales del protagonista.',
              'Señalar la Vulnerabilidad crítica: el celular encendido causando interferencia y la falta de un Kill Switch.',
              'Explicar el colapso de la Tríada CIA: Confidencialidad (miedos expuestos), Integridad (alucinación) y Disponibilidad (bloqueo mental).',
              'Proponer 2 medidas de mitigación que el docente o auditor habría exigido antes de conectar el chip.'
            ]
          },
          visualExample: {
            title: 'Ficha Forense de Ciberseguridad: Caso Black Mirror',
            badge: 'Auditoría de Ciberdefensa',
            description: 'Esquema visual para plasmar en libreta:',
            mockup: '┌─────────────────────────────────────────────────────────────────────────────┐\n│         FICHA FORENSE: EL TRIÁNGULO DEL RIESGO EN BLACK MIRROR              │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ 1. EL ACTIVO CRÍTICO (Valor):                                               │\n│    • El cerebro, recuerdos íntimos y sistema nervioso del usuario.          │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ 2. LA VULNERABILIDAD (Falla):                                               │\n│    • Celular encendido (sin modo avión) + Falta de botón Kill Switch.       │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ 3. LA AMENAZA (Peligro):                                                    │\n│    • Interferencia electromagnética externa + Software experimental.        │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ 4. IMPACTO EN TRÍADA CIA:                                                   │\n│    • Confidencialidad: Rota (extrae secretos y miedos privados).            │\n│    • Integridad: Rota (la señal corrompe la percepción de la realidad).     │\n│    • Disponibilidad: Rota (el sistema se congela y no permite salir).       │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ 5. MEDIDA DE MITIGACIÓN (Solución):                                         │\n│    • Jaula de Faraday (aislamiento total) + Botón físico de corte de luz.   │\n└─────────────────────────────────────────────────────────────────────────────┘'
          },
          terminalRadar: 'Análisis Forense ➔ RIESGO = AMENAZA (Interferencia) × VULNERABILIDAD (Celular encendido sin Kill Switch)',
          learningResult: 'El estudiante aplica el Triángulo del Riesgo y la Tríada CIA al análisis crítico de incidentes tecnológicos en entornos inmersivos.',
          identification: 'Tema: Auditoría Forense Caso Black Mirror. Evidencia: Ficha de Triángulo del Riesgo y Tríada CIA en libreta.',
          development: 'Proyección del episodio, debate guiado sobre fallas de seguridad física y redacción de la ficha forense en libreta.',
          closure: 'Revisión de libretas y preparación para el Kahoot de cierre.',
          faq: [
            { q: '¿Qué es un Kill Switch?', a: 'Un interruptor físico de emergencia que corta la energía y desconecta el sistema de golpe si algo sale mal.' }
          ],
          sello: {
            num: 'Sello 3',
            desc: 'Ficha Forense de Black Mirror y podio de Kahoot registrado en libreta.'
          }
        },
        {
          id: 'H05',
          label: 'Sesión 03 (Viernes 16 Oct · Hora 2)',
          title: '🏆 Gran Kahoot de Cierre Semana 09 (Riesgo, Claves y Black Mirror)',
          hook: 'Llegó el momento de la verdad: Activos, Amenazas, Vulnerabilidades, ataques de Fuerza Bruta, claves militares con OpenSSL y el análisis forense de Black Mirror. Abran kahoot.it y que gane el mejor estratega de 501.',
          start: '¿Quién dominará el podio en la batalla de ciberseguridad de la Semana 09?',
          dictationTitle: 'EVALUACIÓN INTEGRAL DEL TRIÁNGULO DEL RIESGO Y CASO BLACK MIRROR',
          dictation: 'La evaluación formativa al cierre de la Semana 09 consolida el análisis integral de riesgos informáticos, la generación matemática de credenciales robustas y el análisis crítico de incidentes tecnológicos. La comprensión de los fallos de seguridad en sistemas inmersivos refuerza la necesidad de implementar controles preventivos, protocolos de aislamiento y salvaguardas antes de desplegar cualquier software en entornos de producción.',
          workBlock: {
            duration: '30 minutos',
            title: 'Batalla Gamificada Kahoot y Cierre Semanal',
            steps: [
              'Ingresar a kahoot.it con el PIN proyectado en pantalla.',
              'Competir en los 20 reactivos oficiales sobre Riesgos, Contraseñas y el Caso Black Mirror.',
              'Anotar puntaje, podio y conclusiones en libreta.',
              'Revisión final de evidencias de la semana y estampado del Sello 3.'
            ]
          },
          learningResult: 'El estudiante demuestra dominio integral de los conceptos de riesgo, contraseñas y ciberdefensa en una evaluación gamificada.',
          identification: 'Tema: Evaluación Formativa Integral Semana 09. Evidencia: Podio de Kahoot y libreta sellada con Sello 3.',
          development: 'Desarrollo de la sesión interactiva en Kahoot con 20 reactivos, retroalimentación técnica de reactivos clave y sellado de libretas.',
          closure: 'Firma y sellado del Sello 3, felicitación al grupo y cierre de semana.',
          faq: [
            { q: '¿Cómo subo mi evidencia a Classroom?', a: 'Toma foto de tus libretas con los sellos 1, 2 y 3 y súbela a la tarea de la Semana 09 (código j6bnku3j).' }
          ],
          sello: {
            num: 'Sello 3',
            desc: 'Ficha Forense de Black Mirror + Podio de Kahoot Semana 09 registrado en libreta.'
          }
        }
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'El Triángulo del Riesgo: Activos, Amenazas y Vulnerabilidades',
          hourIds: ['H01'],
          product: 'Matriz de Riesgo con los 3 cuadrantes, fórmula y medidas de mitigación en libreta.',
          unlockDate: '2026-10-14',
          unlockLabel: 'Miércoles 14 de Octubre (18:30 hrs)',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'El Asalto a las Contraseñas y Claves Militares con OpenSSL',
          hourIds: ['H02', 'H03'],
          product: 'Tabla de entropía, generación de clave con openssl rand y archivo mis_claves.txt blindado con chmod 600.',
          unlockDate: '2026-10-15',
          unlockLabel: 'Jueves 15 de Octubre (16:50 hrs)',
        },
        {
          id: 'S03',
          label: 'Sesión 03',
          duration: '2 horas',
          title: 'Auditoría Forense con Black Mirror y Gran Kahoot Semana 09',
          hourIds: ['H04', 'H05'],
          product: 'Ficha de auditoría forense (Triángulo del Riesgo y Tríada CIA) y podio de Kahoot Semana 09 en libreta.',
          unlockDate: '2026-10-16',
          unlockLabel: 'Viernes 16 de Octubre (18:30 hrs)',
        },
      ],
    },
    {
      id: 'W10',
      label: 'Semana 10',
      dateRange: '19 - 23 Oct',
      status: 'Histórico',
      corteId: 'C2',
      raId: 'RA 2.2',
      title: 'Protocolos Web TLS, Técnica de Salting y Escudo MFA',
      result: 'Distingue protocolos seguros de capa de aplicación, experimentando con análisis forense de puertos HTTP/HTTPS, técnica de salting con OpenSSL y autenticación multifactor (MFA).',
      pdfUrl: './pdf/Guia_Laboratorio_Forense_Linux_MTCS_Semana07.pdf',
      identification: {
        place: 'Aula de Clase y Laboratorio de Cómputo',
        modality: 'Trabajo individual con libreta y Google Cloud Shell',
        product: 'Diagrama HTTP vs HTTPS con curl, práctica de Salting con OpenSSL, infografía MFA y Gran Kahoot',
      },
      notices: [
        'Consolidación del RA 2.2 (Segundo Corte - 15% · Protocolos y Confidencialidad).',
        'Miércoles 21 Oct: La Trampa de las Redes Abiertas (HTTP 80 vs HTTPS 443 con curl) (Sello 1).',
        'Jueves 22 Oct: Técnica de Salting con OpenSSL y neutralización de Tablas Rainbow (Sello 2).',
        'Viernes 23 Oct: El Escudo Multifactor (MFA / 2FA) y Gran Kahoot Semana 10 (Sello 3).',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Sesión 01 (Miércoles 21 Oct)',
          title: 'La Trampa de las Redes Públicas: HTTP (80) vs HTTPS (443)',
          hook: 'Navegar en una web HTTP en una plaza comercial es como gritar tu contraseña con un megáfono: viaja en texto plano en el aire. Hoy aprenderemos a inspeccionar cabeceras con curl y blindar el canal con HTTPS.',
          start: '¿Cómo expone el protocolo HTTP las contraseñas en redes abiertas y qué capa agrega HTTPS?',
          dictationTitle: 'EL TRÁFICO WEB EN TEXTO PLANO FRENTE AL BLINDAJE HTTPS',
          dictation: 'En las redes de comunicación, los protocolos de la capa de aplicación determinan la privacidad de los datos transmitidos: 1) HTTP (Hypertext Transfer Protocol, puerto predeterminado 80): Transmite credenciales y contenido en texto claro sin cifrar, siendo vulnerable a ataques de intermediario (Man-in-the-Middle) e intercepción en redes abiertas; 2) HTTPS (HTTP Secure, puerto predeterminado 443): Incorpora la capa de seguridad TLS/SSL (Transport Layer Security), estableciendo un túnel criptográfico asimétrico de extremo a extremo que vuelve los datos ininteligibles para cualquier observador no autorizado. Toda plataforma digital moderna exige el redireccionamiento obligatorio hacia HTTPS para preservar la confidencialidad.',
          workBlock: {
            duration: '25 minutos',
            title: 'Inspección Forense con curl en Cloud Shell',
            steps: [
              'Anotar título centrado (tamaño 20) y dictado oficial justificado (tamaño 14).',
              'En Cloud Shell, consultar sitio inseguro: curl -I http://neverssl.com (observar HTTP/1.1 en puerto 80).',
              'Consultar sitio blindado: curl -I https://google.com (observar TLS y protocolo HTTP/2 en puerto 443).',
              'Dibujar en libreta el esquema comparativo de Candado Abierto vs Candado Cerrado.'
            ]
          },
          visualExample: {
            title: 'Diferencia de Puertos: HTTP (80) vs HTTPS (443)',
            badge: 'Seguridad en Redes Web',
            description: 'Esquema visual para plasmar en libreta:',
            mockup: '┌──────────────────────────────────────┬──────────────────────────────────────┐\n│  HTTP (Puerto 80) · INSEGURO         │  HTTPS (Puerto 443) · BLINDADO       │\n├──────────────────────────────────────┼──────────────────────────────────────┤\n│ 🔓 Candado Abierto                   │ 🔒 Candado Verde / Cerrado           │\n│ • Texto en claro (sin cifrar)        │ • Cifrado extremo a extremo (TLS)    │\n│ • Vulnerable a intercepción WiFi     │ • Datos ininteligibles para hackers  │\n└──────────────────────────────────────┴──────────────────────────────────────┘'
          },
          terminalRadar: 'curl -I http://neverssl.com ➔ HTTP/1.1 200 OK (Puerto 80 texto plano)\ncurl -I https://google.com ➔ HTTP/2 200 (Puerto 443 TLS blindado)',
          learningResult: 'El estudiante identifica la vulnerabilidad del tráfico en texto claro y verifica el blindaje de canales web mediante inspección de cabeceras.',
          identification: 'Tema: Protocolos de Aplicación HTTP/HTTPS. Evidencia: Pruebas con curl e infografía comparativa en libreta.',
          development: 'Análisis de puertos 80 y 443 en terminal, experimentación forense con curl y debate sobre riesgos de WiFi público.',
          closure: 'Revisión de libretas y estampado del Sello 1.',
          faq: [
            { q: '¿Por qué no debemos usar banca móvil en WiFi público?', a: 'Porque si el sitio o app no usa cifrado estricto, cualquier persona en la misma red WiFi puede interceptar el tráfico.' }
          ],
          sello: {
            num: 'Sello 1',
            desc: 'Prueba forense con curl e infografía HTTP vs HTTPS en libreta.'
          }
        },
        {
          id: 'H02',
          label: 'Sesión 02 (Jueves 22 Oct · Hora 1)',
          title: 'Tablas Rainbow y la Técnica Criptográfica de Salting',
          hook: 'Si todos usamos contraseñas comunes, un atacante no las adivina: busca el hash en un catálogo precalculado llamado Tablas Rainbow. ¿Cómo lo neutralizan los ingenieros? Echándole SAL criptográfica a la clave.',
          start: '¿Por qué el hash simple es vulnerable a diccionarios y cómo el Salting anula las Tablas Rainbow?',
          dictationTitle: 'CONTROLES DE INTEGRIDAD Y LA TÉCNICA CRIPTOGRÁFICA DE SALTING',
          dictation: 'El almacenamiento seguro de contraseñas prohíbe el uso de texto en claro y exige algoritmos de resumen criptográfico (hashing). Sin embargo, un atacante que posee hashes simples puede descifrarlos mediante ataques de diccionario y tablas precomputadas (Rainbow Tables). Para anular este vector, se implementa la técnica de Salting: Consiste en anexar una secuencia aleatoria de caracteres única («sal») a la contraseña del usuario antes de procesarla con la función hash. Al alterar drásticamente la entrada, el Efecto Avalancha genera un hash totalmente impredecible, inutilizando por completo las listas filtradas y obligando a calcular cada intento de forma individual.',
          workBlock: {
            duration: '25 minutos',
            title: 'Concepto y Mecánica del Salting en Libreta',
            steps: [
              'Anotar título centrado (tamaño 20) y dictado oficial justificado (tamaño 14).',
              'Dibujar el flujo del Salting: [ Contraseña ] + [ Sal Aleatoria ] ➔ Hash Criptográfico.',
              'Anotar la regla de oro: La sal inutiliza las tablas Rainbow porque convierte cada clave en única.',
              'Responder: ¿Dónde se almacena la sal? (R: Se guarda junto al hash en la base de datos de usuarios).'
            ]
          },
          visualExample: {
            title: 'Mecánica de Salting y Tablas Rainbow',
            badge: 'Criptografía Defensiva',
            description: 'Esquema visual para plasmar en libreta:',
            mockup: '┌─────────────────────────────────────────────────────────────────────────────┐\n│                       LA TÉCNICA DEL SALTING                                │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ 1. HASH SIMPLE (Vulnerable):                                                │\n│    "conalep123" ➔ [ MD5 ] ➔ d2b78... (¡Está en la Tabla Rainbow!)           │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ 2. HASH CON SALTING (Blindado):                                             │\n│    "conalep123" + [ Sal: 8a4f9c1b ] ➔ [ MD5 ] ➔ e7f10... (¡Imposible!)     │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ ➔ El Efecto Avalancha destruye la efectividad de la lista RockYou.          │\n└─────────────────────────────────────────────────────────────────────────────┘'
          },
          terminalRadar: 'openssl rand -hex 4 ➔ Generador de sal criptográfica aleatoria de alta entropía',
          learningResult: 'El estudiante explica la vulnerabilidad de hashes simples y la necesidad de incorporar salting para neutralizar ataques de diccionario.',
          identification: 'Tema: Salting y Tablas Rainbow. Evidencia: Esquema del proceso de salting y respuesta de análisis en libreta.',
          development: 'Explicación de ataques precalculados (Rainbow Tables), demostración conceptual del salting y redacción en libreta.',
          closure: 'Preparación para el laboratorio práctico en Cloud Shell.',
          faq: [
            { q: '¿Qué es una Tabla Rainbow?', a: 'Una base de datos gigantesca con millones de contraseñas ya convertidas a hash para buscar coincidencias al instante.' }
          ],
          sello: {
            num: 'Sello 2 (Parte 1)',
            desc: 'Apunte formal de Salting y esquema de defensa contra Tablas Rainbow.'
          }
        },
        {
          id: 'H03',
          label: 'Sesión 02 (Jueves 22 Oct · Hora 2)',
          title: 'Taller en Cloud Shell: Salting con OpenSSL y Candado 600',
          hook: 'Es hora de poner a prueba la sal en consola: veremos cómo dos alumnos con la misma contraseña generan dos hashes totalmente distintos gracias a la sal de OpenSSL.',
          start: '¿Cómo generamos una sal en Linux y cómo altera el hash de nuestra contraseña?',
          dictationTitle: 'GENERACIÓN DE SAL Y BÓVEDA DE CREDENCIALES EN LINUX',
          dictation: 'En entornos GNU/Linux y servidores de autenticación, la generación de sal se realiza mediante fuentes criptográficas del sistema operativo (/dev/urandom). Al acoplar el generador pseudoaleatorio con OpenSSL mediante el comando openssl rand -hex, el sistema crea valores únicos e irrepetibles para cada usuario. La persistencia de estas credenciales se protege mediante el principio de mínimo privilegio en el sistema de archivos, restringiendo los permisos con chmod 600 para impedir la lectura no autorizada por otros procesos o usuarios locales.',
          workBlock: {
            duration: '25 minutos',
            title: 'Laboratorio de Salting en Google Cloud Shell',
            steps: [
              'Anotar título centrado (tamaño 20) y dictado oficial justificado (tamaño 14).',
              'Calcular hash sin sal: echo -n "conalep123" | md5sum (anotar huella en libreta).',
              'Generar sal aleatoria: SAL=$(openssl rand -hex 4); echo "Sal: $SAL".',
              'Calcular hash con sal: echo -n "conalep123$SAL" | md5sum (comprobar el cambio radical).',
              'Guardar credencial: echo "Usuario: alumno501 | Sal: $SAL" >> credenciales_seguras.txt && chmod 600 credenciales_seguras.txt.'
            ]
          },
          visualExample: {
            title: 'Flujo del Laboratorio en Terminal',
            badge: 'Laboratorio de Ciberdefensa',
            description: 'Comandos ejecutados en consola:',
            mockup: '┌─────────────────────────────────────────────────────────────────────────────┐\n│ $ echo -n "conalep123" | md5sum                                             │\n│ d2b78a946...  ➔ HASH ESTÁTICO VULNERABLE                                    │\n│                                                                             │\n│ $ SAL=$(openssl rand -hex 4)                                                │\n│ $ echo "Sal: $SAL"                                                          │\n│ Sal: 4f8b2e1a                                                               │\n│                                                                             │\n│ $ echo -n "conalep123$SAL" | md5sum                                         │\n│ c9a103f75...  ➔ HASH ÚNICO BLINDADO CON EFECTO AVALANCHA                    │\n│                                                                             │\n│ $ chmod 600 credenciales_seguras.txt ➔ BÓVEDA PRIVADA DEL DUEÑO             │\n└─────────────────────────────────────────────────────────────────────────────┘'
          },
          terminalRadar: 'echo -n "clave$SAL" | md5sum ➔ Hash personalizado inmune a tablas precalculadas',
          learningResult: 'El estudiante aplica técnicas prácticas de salting y gestión de permisos en consola para salvaguardar credenciales.',
          identification: 'Tema: Práctica de Salting con OpenSSL. Evidencia: Captura de comandos y salida de consola anotada en libreta.',
          development: 'Ejecución del taller en Google Cloud Shell, comprobación del Efecto Avalancha y blindaje del archivo con chmod 600.',
          closure: 'Revisión de pantallas, sellado del Sello 2 y conclusión.',
          faq: [
            { q: '¿Por qué usamos echo -n?', a: 'El parámetro -n evita agregar un salto de línea invisible al final del texto para que el hash sea exacto.' }
          ],
          sello: {
            num: 'Sello 2',
            desc: 'Práctica de Salting con OpenSSL, hashes comparados y archivo blindado en libreta.'
          }
        },
        {
          id: 'H04',
          label: 'Sesión 03 (Viernes 23 Oct · Hora 1)',
          title: 'El Escudo Multifactor (MFA / 2FA) y Tokens de Tiempo TOTP',
          hook: 'Si un hacker adivina tu contraseña y tu sal, ¿está todo perdido? NO, si tienes activado el Escudo Multifactor. Aunque tenga tu clave, el sistema le pedirá un código de 6 dígitos que solo existe en tu celular y cambia cada 30 segundos.',
          start: '¿Cuáles son los 3 factores de autenticación y cómo un código TOTP detiene una intrusión?',
          dictationTitle: 'EL ESCUDO MULTIFACTOR (MFA) Y ALTA DISPONIBILIDAD DE ACCESOS',
          dictation: 'La Autenticación Multifactor (MFA/2FA) es una salvaguarda de control de acceso que exige validar al menos dos categorías probatorias independientes antes de autorizar el ingreso a un sistema: 1) Factor de Conocimiento: Algo que sabes (contraseña o PIN); 2) Factor de Posesión: Algo que tienes (teléfono móvil, llave física FIDO o token generador de contraseñas de un solo uso TOTP); 3) Factor de Inherencia: Algo que eres (huella dactilar, biometría facial o de iris). La implementación de MFA neutraliza el 99.9% de los ataques de usurpación de identidad y fuerza bruta, garantizando la defensa en profundidad institucional.',
          workBlock: {
            duration: '25 minutos',
            title: 'Infografía de los 3 Factores de Autenticación en Libreta',
            steps: [
              'Anotar título centrado (tamaño 20) y dictado oficial justificado (tamaño 14).',
              'Dibujar los 3 pilares de MFA: 1) Lo que sabes, 2) Lo que tienes, 3) Lo que eres.',
              'Anotar la definición de TOTP (Time-based One-Time Password) y su ciclo de 30 segundos.',
              'Concluir: ¿Por qué un código por SMS es menos seguro que una app como Google Authenticator? (R: Por ataques de clonación SIM).'
            ]
          },
          visualExample: {
            title: 'Los 3 Factores de Autenticación (MFA)',
            badge: 'Control de Accesos',
            description: 'Infografía para plasmar en libreta:',
            mockup: '┌─────────────────────────────────────────────────────────────────────────────┐\n│                   🛡️ LOS 3 FACTORES DE AUTENTICACIÓN (MFA)                  │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ 1. FACTOR DE CONOCIMIENTO (Algo que SABES):                                 │\n│    • Contraseñas alfanuméricas, PIN de 4 dígitos, respuestas secretas.      │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ 2. FACTOR DE POSESIÓN (Algo que TIENES):                                    │\n│    • Celular con Google Authenticator (TOTP que cambia cada 30 segundos).   │\n│    • Llave física USB FIDO / YubiKey.                                       │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ 3. FACTOR DE INHERENCIA (Algo que ERES · Biometría):                        │\n│    • Sensor de huella dactilar, reconocimiento facial 3D, escáner de iris.  │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ ➔ Regla de Oro: [ Contraseña ] + [ Celular ] = 100% Protegido               │\n└─────────────────────────────────────────────────────────────────────────────┘'
          },
          terminalRadar: 'MFA Defense ➔ [ Conocimiento ] + [ Posesión ] neutraliza el 99.9% de ataques automatizados',
          learningResult: 'El estudiante diseña esquemas de autenticación multifactor diferenciando los factores probatorios para proteger accesos críticos.',
          identification: 'Tema: Autenticación Multifactor y Tokens TOTP. Evidencia: Infografía de los 3 factores en libreta.',
          development: 'Explicación interactiva de factores de prueba, demostración del funcionamiento de TOTP y dibujo de infografía en libreta.',
          closure: 'Preparación de dispositivos para el Kahoot de cierre de semana.',
          faq: [
            { q: '¿Qué significa TOTP?', a: 'Time-based One-Time Password: una contraseña de un solo uso que expira automáticamente cada 30 segundos.' }
          ],
          sello: {
            num: 'Sello 3 (Parte 1)',
            desc: 'Infografía de los 3 Factores de Autenticación y esquema TOTP en libreta.'
          }
        },
        {
          id: 'H05',
          label: 'Sesión 03 (Viernes 23 Oct · Hora 2)',
          title: '🏆 Gran Kahoot de Cierre Semana 10 y Sellado Final',
          hook: 'Llegó el momento de la verdad: HTTP vs HTTPS, Salting con OpenSSL, Tablas Rainbow y los 3 factores del Escudo MFA. Abran kahoot.it y compitan por el podio de 501.',
          start: '¿Quién dominará el podio en la batalla de ciberseguridad de la Semana 10?',
          dictationTitle: 'EVALUACIÓN INTEGRAL DE PROTOCOLOS, INTEGRIDAD Y AUTENTICACIÓN',
          dictation: 'La evaluación formativa al cierre de la Semana 10 consolida los principios técnicos del RA 2.2: el blindaje del transporte de datos mediante TLS, la neutralización de ataques de diccionario precalculados con la técnica de Salting, y la implementación de controles de acceso robustos mediante Autenticación Multifactor. El dominio de estos mecanismos constituye la base de la ingeniería de ciberdefensa profesional.',
          workBlock: {
            duration: '30 minutos',
            title: 'Batalla Gamificada Kahoot y Cierre Semanal',
            steps: [
              'Ingresar a kahoot.it con el PIN proyectado en pantalla.',
              'Competir en los 20 reactivos oficiales sobre Protocolos TLS, Salting y Escudo MFA.',
              'Anotar puntaje, podio y conclusiones en libreta.',
              'Revisión final de evidencias de la semana y estampado del Sello 3.'
            ]
          },
          learningResult: 'El estudiante demuestra dominio integral de los conceptos de protocolos seguros, salting y autenticación en una evaluación gamificada.',
          identification: 'Tema: Evaluación Formativa Integral Semana 10. Evidencia: Podio de Kahoot y libreta sellada con Sello 3.',
          development: 'Desarrollo de la sesión interactiva en Kahoot con 20 reactivos, retroalimentación técnica de reactivos clave y sellado de libretas.',
          closure: 'Firma y sellado del Sello 3, felicitación al grupo y cierre de semana.',
          faq: [
            { q: '¿Cómo subo mi evidencia a Classroom?', a: 'Toma foto de tus libretas con los sellos 1, 2 y 3 y súbela a la tarea de la Semana 10 (código j6bnku3j).' }
          ],
          sello: {
            num: 'Sello 3',
            desc: 'Infografía de los 3 Factores de MFA + Podio de Kahoot Semana 10 registrado en libreta.'
          }
        }
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'La Trampa de las Redes Públicas: HTTP (80) vs HTTPS (443)',
          hourIds: ['H01'],
          product: 'Prueba forense con curl e infografía comparativa HTTP vs HTTPS en libreta.',
          unlockDate: '2026-10-21',
          unlockLabel: 'Miércoles 21 de Octubre (18:30 hrs)',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'Tablas Rainbow y la Técnica Criptográfica de Salting con OpenSSL',
          hourIds: ['H02', 'H03'],
          product: 'Práctica de Salting con OpenSSL, comparación de hashes y archivo blindado con chmod 600.',
          unlockDate: '2026-10-22',
          unlockLabel: 'Jueves 22 de Octubre (16:50 hrs)',
        },
        {
          id: 'S03',
          label: 'Sesión 03',
          duration: '2 horas',
          title: 'El Escudo Multifactor (MFA / 2FA) y Gran Kahoot Semana 10',
          hourIds: ['H04', 'H05'],
          product: 'Infografía de los 3 factores de autenticación, esquema TOTP y podio de Kahoot registrado.',
          unlockDate: '2026-10-23',
          unlockLabel: 'Viernes 23 de Octubre (18:30 hrs)',
        },
      ],
    },
    {
      id: 'W11',
      label: 'Semana 11',
      dateRange: '26 - 30 Oct',
      status: 'Histórico',
      corteId: 'C2',
      raId: 'RA 2.2',
      title: 'Ingeniería Social, Phishing y Enlaces Trampa (Typosquatting)',
      result: 'Identifica técnicas de manipulación psicológica (Ingeniería Social, Phishing y Spear Phishing) y detecta enlaces fraudulentos mediante inspección visual y en consola Linux.',
      pdfUrl: './pdf/Guia_Laboratorio_Forense_Linux_MTCS_Semana07.pdf',
      identification: {
        place: 'Aula de Clase y Laboratorio de Cómputo',
        modality: 'Trabajo individual en libreta, Linux Shell y evaluación Kahoot (2 sesiones por suspensión del viernes 30 Oct)',
        product: 'Cuadro de los 3 Anzuelos Mentales, Tabla de 2 Columnas en Linux Shell, Las 5 Banderas Rojas y Gran Kahoot Semana 11',
      },
      notices: [
        'Ajuste Oficial de Calendario: Viernes 30 de Octubre Suspensión de Actividades (Semana concentrada en Miércoles y Jueves).',
        'Miércoles 28 Oct (Sesión 01 · 1 hr): Ingeniería Social, Phishing y Cuadro de los 3 Anzuelos Mentales (Sello 1).',
        'Jueves 29 Oct (Sesión 02 · 2 hrs): Enlaces Trampa (Typosquatting) en Linux Shell, Las 5 Banderas Rojas y Gran Kahoot Semana 11 (Sellos 2 y 3).',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Sesión 01 (Miércoles 28 Oct · 1 Hora)',
          title: 'Ingeniería Social, Phishing y los 3 Botones Mentales',
          hook: 'Cuando la computadora ya está blindada con HTTPS, Salting y MFA, el hacker ya no ataca a la máquina: ataca a la persona disfrazándose de banco, beca o jefe para que tú solito entregues tu clave.',
          start: '¿Por qué las personas caen en estafas digitales y cuáles son los 3 botones mentales que usa un atacante?',
          dictationTitle: 'INGENIERÍA SOCIAL, PHISHING Y GATILLOS DE MANIPULACIÓN',
          dictation: 'La Ingeniería Social es la técnica de manipular psicológicamente a una persona para que ella misma entregue sus contraseñas o información confidencial sin necesidad de hackear el sistema. Su método más común es el Phishing (pesca masiva), que envía millones de mensajes falsos iguales esperando que alguien caiga, mientras que el Spear Phishing (pesca con arpón) investiga a una sola víctima para enviarle un engaño personalizado con su nombre real y datos de su escuela o trabajo. Para lograr que la víctima actúe rápido y sin pensar, los estafadores presionan tres botones mentales: 1) Urgencia o Miedo (amenazar con cancelar una cuenta o beca en pocos minutos); 2) Curiosidad o Premio (prometer regalos, sorteos falsos o chismes); y 3) Autoridad (fingir ser un jefe, banco o director escolar para exigir obediencia inmediata).',
          workBlock: {
            duration: '25 minutos',
            title: 'Cuadro de los 3 Anzuelos de la Ingeniería Social en Libreta',
            steps: [
              'Anotar título centrado (tamaño 20) y dictado oficial justificado (tamaño 14).',
              'Trazar en libreta el Cuadro de los 3 Anzuelos Mentales (Urgencia/Miedo, Premio/Codicia y Autoridad).',
              'Escribir un ejemplo de mensaje trampa escolar para cada botón mental y la acción correcta para evitarlo.',
              'Revisión y estampado del Sello 1.'
            ]
          },
          visualExample: {
            title: 'Los 3 Anzuelos de la Ingeniería Social',
            badge: 'Factor Humano',
            description: 'Cuadro comparativo para plasmar en libreta:',
            mockup: '┌─────────────────────────────────────────────────────────────────────────────┐\n│                🎣 LOS 3 ANZUELOS DE LA INGENIERÍA SOCIAL                    │\n├──────────────────────┬───────────────────────────────────┬──────────────────┤\n│ BOTÓN MENTAL         │ EJEMPLO DE MENSAJE TRAMPA         │ ¿CÓMO LO EVITO?  │\n├──────────────────────┼───────────────────────────────────┼──────────────────┤\n│ 1. URGENCIA / MIEDO  │ "¡Tu beca CONALEP se cancelará    │ Respirar, no dar │\n│    (Te asusta)       │  en 15 min si no entras aquí!"    │ clic y preguntar │\n├──────────────────────┼───────────────────────────────────┼──────────────────┤\n│ 2. PREMIO / CODICIA  │ "¡Felicidades! Ganaste un iPhone, │ Desconfiar: nada │\n│    (Te emociona)     │  pon tu clave para reclamarlo."   │ es gratis en red │\n├──────────────────────┼───────────────────────────────────┼──────────────────┤\n│ 3. AUTORIDAD         │ "Soy el Director, pásame el       │ Confirmar en     │\n│    (Te intimida)     │  código de 6 dígitos que te llegó"│ persona o llamar │\n└──────────────────────┴───────────────────────────────────┴──────────────────┘'
          },
          terminalRadar: 'Regla de Oro: Ninguna institución legítima (Banco, Gobierno o CONALEP) te pedirá jamás tu contraseña ni tu código de 6 dígitos por mensaje.',
          learningResult: 'El estudiante distingue entre Phishing masivo y Spear Phishing, identificando los gatillos psicológicos de manipulación.',
          identification: 'Tema: Ingeniería Social y Phishing. Evidencia: Dictado y Cuadro de los 3 Anzuelos en libreta.',
          development: 'Explicación con ejemplos cotidianos de WhatsApp y becas, registro de dictado y elaboración del cuadro de anzuelos.',
          closure: 'Revisión de libretas y firma del Sello 1.',
          faq: [
            { q: '¿Qué es el Smishing?', a: 'Es el mismo ataque de Phishing pero enviado por mensaje SMS o WhatsApp en lugar de correo electrónico.' }
          ],
          sello: {
            num: 'Sello 1',
            desc: 'Dictado de Ingeniería Social y Cuadro de los 3 Anzuelos en libreta.'
          }
        },
        {
          id: 'H02',
          label: 'Sesión 02 (Jueves 29 Oct · Hora 1)',
          title: 'Enlaces Trampa (Typosquatting) y Tabla de 2 Columnas en Linux Shell',
          hook: '¿Cómo engaña un hacker a tus ojos cuando miras rápido el celular? Cambia la letra "o" por un cero (faceb00k.com) o junta una "r" y una "n" para simular una "m" (rnicrosoft.com). Hoy programaremos una tabla de 2 columnas en Linux que caza enlaces falsos.',
          start: '¿Qué es el Typosquatting y cómo podemos detectar dominios falsos en una tabla de 2 columnas en la terminal?',
          dictationTitle: 'ENLACES FALSOS Y SUPLANTACIÓN DE DOMINIOS (TYPOSQUATTING)',
          dictation: 'El Typosquatting (secuestro por error tipográfico) es una trampa visual que consiste en registrar nombres de páginas web casi idénticos a los sitios oficiales para robar contraseñas. Los atacantes aprovechan que las personas leen rápido en el celular y cambian letras parecidas: sustituyen la letra "o" por un cero (g00gle.com), cambian la letra "m" por una "r" y una "n" juntas (rnicrosoft.com), o agregan palabras con guiones (becas-conalep-gob.xyz). Antes de escribir cualquier contraseña, la regla de oro es revisar letra por letra el dominio principal de la página.',
          workBlock: {
            duration: '25 minutos',
            title: 'Práctica en Linux Shell: Tabla Detectora de 2 Columnas',
            steps: [
              'Anotar título centrado (tamaño 20) y dictado oficial justificado (tamaño 14).',
              'Ejecutar en Linux Shell el bucle comparador de enlaces reales vs enlaces con números cero o terminación .xyz.',
              'Copiar en la libreta la Tabla de 2 Columnas generada por la terminal (Columna 1: Enlace | Columna 2: Veredicto).',
              'Revisión y firma del Sello 2.'
            ]
          },
          visualExample: {
            title: 'Tabla de 2 Columnas en Linux Shell (Detector Typosquatting)',
            badge: 'Laboratorio Linux Shell',
            description: 'Comando y tabla de 2 columnas para plasmar en libreta:',
            mockup: '┌─────────────────────────────────────────────────────────────────────────────┐\n│ $ for url in "google.com" "g00gle.com" "facebook.com" "faceb00k.com" \\      │\n│              "conalep.edu.mx" "c0nalep-beca.xyz"; do                        │\n│     if [[ "$url" == *"0"* || "$url" == *".xyz"* ]]; then                    │\n│       printf "%-20s | 🚨 FALSO (TRAMPA DETECTADA)\\n" "$url"                 │\n│     else                                                                    │\n│       printf "%-20s | ✅ SITIO OFICIAL SEGURO\\n" "$url"                     │\n│     fi                                                                      │\n│   done                                                                      │\n├──────────────────────┬──────────────────────────────────────────────────────┤\n│ COLUMNA 1: ENLACE    │ COLUMNA 2: VEREDICTO AUTOMÁTICO                      │\n├──────────────────────┼──────────────────────────────────────────────────────┤\n│ google.com           │ ✅ SITIO OFICIAL SEGURO                              │\n│ g00gle.com           │ 🚨 FALSO (TRAMPA DETECTADA - Usa ceros)              │\n│ facebook.com         │ ✅ SITIO OFICIAL SEGURO                              │\n│ faceb00k.com         │ 🚨 FALSO (TRAMPA DETECTADA - Usa ceros)              │\n│ conalep.edu.mx       │ ✅ SITIO OFICIAL SEGURO                              │\n│ c0nalep-beca.xyz     │ 🚨 FALSO (TRAMPA DETECTADA - Dominio .xyz)           │\n└──────────────────────┴──────────────────────────────────────────────────────┘'
          },
          terminalRadar: 'Typosquatting Detector ➔ Revisa siempre ceros por letras "o" (0/o), "i" mayúscula por "l" (I/l) y terminaciones extrañas (.xyz, .top).',
          learningResult: 'El estudiante inspecciona URLs para identificar suplantación tipográfica (Typosquatting) apoyándose en scripts básicos de consola.',
          identification: 'Tema: Typosquatting y Análisis de Enlaces. Evidencia: Dictado y Tabla de 2 columnas en libreta.',
          development: 'Demostración visual de dominios engañosos, ejecución de la tabla de 2 columnas en Linux Shell y registro en libreta.',
          closure: 'Revisión de la tabla en libreta y estampado del Sello 2.',
          faq: [
            { q: '¿Si un enlace trampa tiene candado HTTPS significa que ya es real?', a: '¡No! Hoy los estafadores también pueden ponerle candado HTTPS gratuito a sus páginas falsas. Por eso debes leer bien las letras del nombre.' }
          ],
          sello: {
            num: 'Sello 2',
            desc: 'Dictado de Typosquatting y Tabla de 2 Columnas de enlaces verificada en libreta.'
          }
        },
        {
          id: 'H03',
          label: 'Sesión 02 (Jueves 29 Oct · Hora 2)',
          title: 'Reto "Las 5 Banderas Rojas" y 🏆 Gran Kahoot Semana 11',
          hook: 'Antes de irnos al puente del viernes 30, pondremos a prueba su ojo de detective: encontraremos las 5 Banderas Rojas ocultas en un mensaje falso de becas y competiremos en el Gran Kahoot "¿Real o Estafa?".',
          start: '¿Cuáles son las 5 señales de alerta en un correo fraudulento y quién dominará el podio del Kahoot Semana 11?',
          dictationTitle: 'AUDITORÍA DE LAS 5 BANDERAS ROJAS Y REGLAS DE VERIFICACIÓN',
          dictation: 'Todo mensaje de Phishing deja cinco rastros o Banderas Rojas que permiten descubrir el engaño antes de hacer clic: 1) Remitente extraño que no pertenece a la institución oficial; 2) Saludo genérico como "Estimado usuario" porque desconocen tu nombre real; 3) Amenaza urgente que exige actuar en pocos minutos; 4) Enlace falsificado mediante Typosquatting o sin protocolo seguro; y 5) Solicitud directa de contraseñas o códigos de verificación. Ante cualquier alerta, la regla defensiva es nunca abrir el enlace recibido y verificar la información por un canal independiente.',
          workBlock: {
            duration: '30 minutos',
            title: 'Detección de las 5 Banderas Rojas y Batalla Kahoot Semana 11',
            steps: [
              'Anotar título centrado (tamaño 20) y dictado oficial justificado (tamaño 14).',
              'Identificar y anotar en libreta las 5 Banderas Rojas del correo simulado de Becas proyectado en clase.',
              'Ingresar a kahoot.it para competir en los 20 reactivos de la Semana 11 ("¿Real o Estafa?").',
              'Registrar puntaje obtenido y pasar por el Sello 3 (Cierre Semanal).'
            ]
          },
          visualExample: {
            title: 'Radiografía de una Estafa: Las 5 Banderas Rojas',
            badge: 'Auditoría Anti-Phishing',
            description: 'Mensaje trampa analizado en clase:',
            mockup: '┌─────────────────────────────────────────────────────────────────────────────┐\n│ 📧 De: soporte-urgente@becas-benitojuarez.xyz          [🚩 1. Correo raro]  │\n│ Para: Estimado Alumno Seleccionado                     [🚩 2. Sin tu nombre]│\n│ Asunto: ¡ÚLTIMO AVISO! TU BECA SERÁ CANCELADA HOY      [🚩 3. Mete miedo]   │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ Detectamos un error en tu pago. Tienes 15 minutos para entrar al siguiente  │\n│ enlace y escribir tu contraseña y el código de 6 dígitos de tu celular:     │\n│                                                                             │\n│ 👉 http://www.gob-mx-becas2026.xyz/login               [🚩 4. Sin HTTPS/.xyz]│\n│                                                                             │\n│ Si no envías tu contraseña y código ahorita, perderás el apoyo.             │\n│                                                        [🚩 5. Pide claves]  │\n└─────────────────────────────────────────────────────────────────────────────┘'
          },
          terminalRadar: 'Kahoot Semana 11 (20 Reactivos) ➔ Ingeniería Social, Phishing vs Spear Phishing, Botones Mentales y Typosquatting.',
          learningResult: 'El estudiante audita mensajes sospechosos identificando las 5 banderas rojas y acredita los conocimientos de la Semana 11.',
          identification: 'Tema: Auditoría Anti-Phishing y Evaluación Kahoot. Evidencia: Las 5 Banderas Rojas y podio de Kahoot con Sello 3.',
          development: 'Inspección grupal del mensaje simulado de becas, competencia en vivo en Kahoot y sellado final de libretas.',
          closure: 'Firma del Sello 3 y cierre de actividades previo a la suspensión oficial del viernes 30 de octubre.',
          faq: [
            { q: '¿Habrá sesión el viernes 30 de octubre?', a: 'No, por suspensión oficial de labores las actividades y los 3 sellos de la Semana 11 concluyen el jueves 29 de octubre.' }
          ],
          sello: {
            num: 'Sello 3',
            desc: 'Análisis de las 5 Banderas Rojas + Puntaje del Kahoot Semana 11 en libreta.'
          }
        }
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'Ingeniería Social, Phishing y los 3 Botones Mentales',
          hourIds: ['H01'],
          product: 'Dictado oficial y Cuadro de los 3 Anzuelos Mentales en libreta (Sello 1).',
          unlockDate: '2026-10-28',
          unlockLabel: 'Miércoles 28 de Octubre (18:30 hrs)',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'Enlaces Trampa (Typosquatting), Las 5 Banderas Rojas y Gran Kahoot Semana 11',
          hourIds: ['H02', 'H03'],
          product: 'Tabla de 2 Columnas en Linux Shell, las 5 Banderas Rojas y podio de Kahoot Semana 11 (Sellos 2 y 3).',
          unlockDate: '2026-10-29',
          unlockLabel: 'Jueves 29 de Octubre (16:50 hrs)',
        },
      ],
    },
    {
      id: 'W12',
      label: 'Semana 12',
      dateRange: '02 - 06 Nov',
      status: 'Histórico',
      corteId: 'C3',
      raId: 'RA 3.1',
      title: 'Cierre de 2° Corte y Proyecto Videojuego: Sprites Pixel-Art en Construct 3',
      result: 'Comprende la estructura gráfica de un motor de videojuegos 2D y diseña el catálogo de 6 sprites en cuadrícula de 16×16 píxeles con animaciones, puntos de origen y polígonos de colisión en Construct 3.',
      htmlUrl: './html/Manual_Videojuegos_Construct3.html',
      identification: {
        place: 'Aula de Clase y Laboratorio de Cómputo',
        modality: 'Trabajo individual en libreta y en editor web Construct 3 (editor.construct.net)',
        product: 'Ficha Técnica en libreta, proyecto .c3p con los 6 sprites de 16×16 px animados y Gran Kahoot Semana 12',
      },
      notices: [
        'Inicio oficial del Tercer Corte (35% · Unidad 3: Programación y Videojuegos en Construct 3).',
        'Miércoles 04 Nov (Sesión 01 · 1 hr): Cierre de promedios 2° Corte + ¿Qué es un Sprite, FPS y Punto de Origen? (Sello 1).',
        'Jueves 05 Nov (Sesión 02 · 2 hrs): Lienzo 640×360, Héroe Analista (16×16 px) y animaciones Idle, Run y Jump (Sello 2).',
        'Viernes 06 Nov (Sesión 03 · 2 hrs): Bot Malware, Llave TLS, Cristal Salting, Bloques y Gran Kahoot Semana 12 (Sello 3).',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Sesión 01 (Miércoles 04 Nov · 1 Hora)',
          title: '¿Qué es un Videojuego, Investigación de Conceptos y Aplicación en CyberDefender?',
          hook: '¡Bienvenidos al Tercer Corte! Antes de abrir Construct 3, hoy investigaremos y definiremos los 8 conceptos clave que tendrá nuestro videojuego y cómo cada concepto de ciberseguridad se convierte en una regla del juego.',
          start: '¿Qué es un videojuego, por qué lo programamos en Ciberseguridad y cómo se aplican sus conceptos técnicos en nuestro proyecto?',
          dictationTitle: '¿QUÉ ES UN VIDEOJUEGO Y POR QUÉ LO PROGRAMAMOS EN CIBERSEGURIDAD?',
          dictation: 'Desde el punto de vista de la informática, un videojuego es un programa interactivo en tiempo real que ejecuta un ciclo continuo de tres pasos: leer las órdenes del usuario (teclado o pantalla), evaluar reglas lógicas en la memoria (variables y condiciones) y actualizar los gráficos llamados Sprites en el monitor. En el módulo de Ciberseguridad desarrollamos un videojuego porque nos permite programar de forma visual las mismas estructuras de control que utiliza un sistema de defensa real: variables de estado (vidas y puntos), condiciones de acceso (verificar si el usuario posee la Llave TLS antes de abrir una puerta chmod 600) y escudos de protección temporal (Salting). El objetivo de nuestro proyecto integrador "CyberDefender" en Construct 3 es diseñar en cuatro semanas un videojuego 2D completo donde un Analista de Ciberdefensa se infiltra en un servidor infectado, esquiva centinelas de malware, recolecta llaves criptográficas para desbloquear puertos seguros y finalmente exporta el juego en formato web HTML5 funcional.',
          workBlock: {
            duration: '30 minutos',
            title: 'Investigación en Libreta: Tabla de 3 Columnas de Conceptos Aplicados al Videojuego',
            steps: [
              'Confirmar calificación final del Segundo Corte y hacer el separador del Tercer Corte en la libreta.',
              'Anotar título centrado (tamaño 20) y dictado oficial justificado (tamaño 14).',
              'Elaborar en la libreta la Tabla de Investigación de 3 Columnas con los 8 conceptos del juego: 1) Concepto, 2) ¿Qué es y ejemplo?, 3) ¿Cómo se aplica en nuestro videojuego CyberDefender?',
              'Revisión de la tabla completa y firma del Sello 1.'
            ]
          },
          visualExample: {
            title: 'Tabla de Investigación: Conceptos Aplicados a CyberDefender',
            badge: 'Investigación · Hora 1',
            description: 'Tabla de 3 columnas para investigar y plasmar hoy en la libreta:',
            mockup: '┌────────────────────┬────────────────────────────────┬────────────────────────────────┐\n│ 1. CONCEPTO        │ 2. ¿QUÉ ES Y EJEMPLO?          │ 3. ¿CÓMO SE APLICA EN          │\n│                    │    (Investigación)             │    NUESTRO JUEGO CYBERDEFENDER?│\n├────────────────────┼────────────────────────────────┼────────────────────────────────┤\n│ 1. Sprite          │ Imagen 2D que se mueve en      │ Nuestros dibujos de 16×16 px   │\n│    (Objeto 2D)     │ pantalla (ej. Mario o moneda). │ (Analista, Bot, Llave y Gema). │\n├────────────────────┼────────────────────────────────┼────────────────────────────────┤\n│ 2. Fotogramas      │ Cuadros por segundo que crean  │ 3 FPS para respirar (Idle) y   │\n│    (FPS)           │ la ilusión de movimiento.      │ 8 FPS para correr (Run).       │\n├────────────────────┼────────────────────────────────┼────────────────────────────────┤\n│ 3. Hitbox          │ Caja invisible que detecta     │ Detecta cuando el héroe pisa   │\n│    (Colisión)      │ cuando dos objetos se tocan.   │ el suelo, toma llave o choca.  │\n├────────────────────┼────────────────────────────────┼────────────────────────────────┤\n│ 4. Variable Global │ Espacio en memoria que guarda  │ Guardará Vidas = 3, Puntos = 0 │\n│    (Estado)        │ datos que cambian (ej. vidas). │ y TieneLlaveTLS = 0.           │\n├────────────────────┼────────────────────────────────┼────────────────────────────────┤\n│ 5. Malware / Bot   │ Programa dañino que infecta    │ Enemigo rojo patrullero que    │\n│    (Amenaza)       │ un servidor o computadora.     │ quita 1 vida al tocarlo.       │\n├────────────────────┼────────────────────────────────┼────────────────────────────────┤\n│ 6. Llave TLS       │ Candado criptográfico que      │ Candado dorado coleccionable   │\n│    (Puerto 443)    │ protege conexiones web.        │ necesario para abrir puertas.  │\n├────────────────────┼────────────────────────────────┼────────────────────────────────┤\n│ 7. Salting         │ Ingrediente aleatorio que      │ Cristal azul que otorga 6 seg  │\n│    (Sal / Escudo)  │ blinda las contraseñas.        │ de escudo e inmunidad total.   │\n├────────────────────┼────────────────────────────────┼────────────────────────────────┤\n│ 8. Permiso         │ Regla de Linux donde solo el   │ Compuerta blindada que solo se │\n│    chmod 600       │ dueño con llave puede pasar.   │ abre si traes la Llave TLS.    │\n└────────────────────┴────────────────────────────────┴────────────────────────────────┘'
          },
          terminalRadar: 'Actividad de Hoy (Miércoles) ➔ Dictado + Tabla de 3 Columnas (Concepto | ¿Qué es y Ejemplo? | ¿Cómo se aplica en el Videojuego?)',
          learningResult: 'El estudiante investiga y define los conceptos técnicos de videojuegos y ciberseguridad explicando su aplicación directa en el proyecto.',
          identification: 'Tema: Investigación de Conceptos del Videojuego. Evidencia: Separador de 3er Corte, dictado y Tabla de 8 Conceptos en libreta.',
          development: 'Explicación de qué es un videojuego y su objetivo, seguida de la investigación y llenado de la tabla de 3 columnas en libreta.',
          closure: 'Revisión de la tabla de conceptos y estampado del Sello 1.',
          faq: [
            { q: '¿Por qué investigamos primero los conceptos antes de abrir Construct 3?', a: 'Para que al momento de crear cada objeto mañana jueves sepamos exactamente qué función cumple dentro de la seguridad del servidor.' }
          ],
          sello: {
            num: 'Sello 1',
            desc: 'Separador del 3er Corte, Dictado y Tabla de Investigación de los 8 Conceptos Aplicados al Videojuego.'
          }
        },
        {
          id: 'H02',
          label: 'Sesión 02 (Jueves · Hora 1)',
          title: 'Registro en Construct 3 (Sin Bad Request) e Importación de tu Personaje al Juego',
          hook: 'Ayer ya dibujaron y guardaron su personaje estático. Hoy primero resolveremos el error "Bad Request" registrándonos antes de iniciar sesión, y luego importaremos nuestro dibujo directo al escenario del videojuego.',
          start: '¿Por qué aparece "Bad Request" al intentar iniciar sesión sin cuenta y cómo importamos nuestro dibujo guardado hacia Construct 3?',
          infographicTitle: 'Paso 1: Solución al error Bad Request en Construct 3',
          infographicImage: 'construct3_paso1_registro_sin_bad_request.png',
          infographicImages: [
            { src: 'construct3_paso1_registro_sin_bad_request.png', title: 'Paso 1: Registro correcto en Construct 3 (Evitar Bad Request)' },
            { src: 'construct3_paso2_importar_dibujo.png', title: 'Paso 2: Cómo importar tu dibujo de ayer al videojuego en 4 clics' }
          ],
          dictationTitle: 'REGISTRO DE CUENTA, CONFIGURACIÓN DE VIEWPORT E IMPORTACIÓN DE SPRITE',
          dictation: 'Para conectarse a Construct 3 sin recibir el error "Bad Request", el usuario debe crear primero su cuenta en la opción Registrarse (Register) antes de utilizar el botón Iniciar Sesión (Log In). Una vez dentro del editor, el proyecto Pixel-Art se configura en una resolución de 640 por 360 píxeles con muestreo en modo Punto (Point) para conservar bordes nítidos. Para integrar el personaje dibujado previamente, se inserta un objeto Sprite llamado Jugador y se utiliza el botón de la carpeta (Cargar una imagen desde un archivo) para importar el dibujo estático, fijando finalmente su Punto de Origen en la base de los pies con la tecla numérica 2.',
          workBlock: {
            duration: '30 minutos',
            title: 'Paso a Paso: Registro en Construct 3 e Importación de tu Dibujo',
            steps: [
              '1. EVITAR BAD REQUEST: Entrar a editor.construct.net ➔ Icono de Usuario (arriba a la derecha) ➔ Elegir primero REGISTRARSE (Register) y crear cuenta. Ya registrado, ahora sí dar clic en INICIAR SESIÓN (Log In).',
              '2. CREAR PROYECTO: Clic en Nuevo Proyecto ➔ Nombre: CyberDefender_Apellido_501 (Viewport 640×360, Landscape, y en Propiedades cambiar Muestreo / Sampling a Punto / Point).',
              '3. IMPORTAR TU DIBUJO DE AYER: Doble clic en el lienzo blanco ➔ Insertar objeto Sprite llamado "Jugador" ➔ En la barra superior de la ventana de dibujo, hacer clic en la CARPETITA 📁 ("Cargar una imagen desde un archivo") y elegir el personaje que guardaste ayer.',
              '4. ANCLAR EN LOS PIES: Seleccionar la herramienta Mira 🎯 (Punto de Origen) a la izquierda y presionar la Tecla 2 para poner el punto en las botas. Cerrar con [X] para ver a tu personaje dentro del juego.'
            ]
          },
          visualExample: {
            title: 'Guía Visual: Evitar "Bad Request" e Importar tu Dibujo al Videojuego',
            badge: 'Registro + Importar Sprite',
            description: 'Sigue este diagrama paso a paso (también disponible con imágenes a color en el botón Manual de Construct 3):',
            mockup: '┌─────────────────────────────────────────────────────────────────────────────┐\n│ 🔐 PASO A: ¿POR QUÉ SALE "BAD REQUEST" Y CÓMO ENTRAR BIEN?                  │\n├──────────────────────────────────────┬──────────────────────────────────────┤\n│ ❌ ERROR COMÚN (Sale Bad Request):   │ ✅ CAMINO CORRECTO (En 2 Pasos):     │\n│ Dar clic directo en "Iniciar Sesión" │ 1° Clic en Perfil ➔ REGISTRARSE      │\n│ cuando todavía NO tienes cuenta.     │    (Crea usuario, correo y clave).   │\n│ Construct busca un usuario que no    │ 2° Ya creado, ahora sí da clic en    │\n│ existe y bloquea la ventana.         │    INICIAR SESIÓN (Log In).          │\n├──────────────────────────────────────┴──────────────────────────────────────┤\n│ 📁 PASO B: ¿CÓMO METER TU DIBUJO DE AYER AL VIDEOJUEGO? (4 CLICS)           │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ [1. Doble clic en lienzo] ➔ Elige el objeto "Sprite" (Nómbralo: Jugador).   │\n│ [2. Clic en Carpeta 📁]   ➔ Arriba a la izquierda: "Cargar imagen de archivo"│\n│                             y selecciona el dibujo .png que guardaste ayer. │\n│ [3. Mira 🎯 + Tecla 2]    ➔ Pone el Punto de Origen en la suela de los pies.│\n│ [4. Cerrar con la X]      ➔ ¡Listo! Tu personaje ya aparece en el escenario.│\n└─────────────────────────────────────────────────────────────────────────────┘'
          },
          terminalRadar: 'Solución Bad Request ➔ 1° Registrarse (Register) y 2° Iniciar Sesión (Log In) | Importar ➔ Sprite ➔ Carpeta 📁 ➔ Mira 🎯 (Tecla 2)',
          learningResult: 'El estudiante registra su cuenta en Construct 3, configura el lienzo 640×360 e importa su sprite estático con el punto de origen en los pies.',
          identification: 'Tema: Registro en Construct 3 e Importación de Sprite. Evidencia: Personaje importado en el escenario del juego.',
          development: 'Registro guiado para evitar Bad Request, creación del proyecto y carga del dibujo realizado en la sesión anterior.',
          closure: 'Verificación del personaje en el lienzo con punto de origen en la base antes de animarlo.',
          faq: [
            { q: '¿Por qué me salió "Bad Request" al querer entrar?', a: 'Porque diste clic en "Iniciar sesión" sin haber creado tu cuenta primero. Cierra esa ventana, entra a "Registrarse" (Register), crea tu cuenta y luego inicia sesión.' },
            { q: '¿Qué hago si ayer guardé mi avance como archivo .c3p en lugar de imagen .png?', a: 'En la pantalla principal de Construct 3 ve a Menú ➔ Proyecto ➔ Abrir desde ➔ Archivo local y elige tu archivo .c3p.' }
          ],
          sello: {
            num: 'Sello 2 (Parte 1)',
            desc: 'Cuenta conectada e importación del Sprite del Héroe en el escenario con origen en los pies.'
          }
        },
        {
          id: 'H03',
          label: 'Sesión 02 (Jueves · Hora 2)',
          title: 'Cómo Animar tu Personaje Importado (Idle, Run y Jump) sin Volver a Dibujar',
          hook: 'Ya tenemos a nuestro personaje estático dentro del juego. Ahora aprenderemos el truco de los animadores: duplicar el dibujo que ya importamos y mover solo 1 o 2 cuadritos para que respire y corra.',
          start: '¿Cómo convertimos nuestro dibujo estático en un personaje que respira (Idle) y corre (Run) usando fotogramas?',
          infographicTitle: 'Paso 3: Cómo animar tu dibujo duplicando fotogramas en Construct 3',
          infographicImage: 'construct3_paso3_animar_duplicando.png',
          dictationTitle: 'ANIMACIÓN POR DUPLICACIÓN DE FOTOGRAMAS Y CAJA DE COLISIÓN',
          dictation: 'Para animar un personaje previamente importado en Construct 3 sin redibujarlo desde cero, se utiliza la técnica de duplicación de fotogramas (Frames): 1) Animación Idle (Respirar): Se renombra la animación por defecto a Idle, se duplica el Cuadro 0 en la barra inferior y en el Cuadro 1 se selecciona la mitad superior del cuerpo para bajarla un píxel, activando Velocidad 3 FPS y Bucle (Loop); 2) Animación Run (Correr): Se crea una nueva animación a 8 FPS en bucle donde se duplica el personaje alternando la altura de los pies para simular el paso; y 3) Polígono de Colisión: Se ajusta a una caja rectangular uniforme para que el personaje pise firme sin atorarse.',
          workBlock: {
            duration: '30 minutos',
            title: 'Práctica Paso a Paso: Animar tu Dibujo Estático',
            steps: [
              '1. ANIMACIÓN RESPIRAR (Idle): Doble clic a tu personaje ➔ A la derecha cambia el nombre "Default" por "Idle". Abajo en la tira de cuadros (Frames), haz clic derecho sobre el Cuadro 0 ➔ Duplicar.',
              '2. MOVER 1 PÍXEL: Haz clic en el Cuadro 1, elige la herramienta Seleccionar [Rectángulo punteado], encierra la cabeza/pecho de tu personaje y bájalo 1 píxel con la flecha abajo del teclado. A la izquierda pon Speed: 3 y marca Loop (Bucle) ☑️.',
              '3. ANIMACIÓN CORRER (Run): A la derecha haz clic derecho en Animations ➔ Añadir animación ("Run", Speed: 8, Loop ☑️). Carga tu dibujo en el Cuadro 0, duplícalo al Cuadro 1 y sube un pie 2 píxeles.',
              '4. COLISIÓN Y GUARDADO: Haz clic en el icono de Polígono de Colisión ➔ Clic derecho ➔ Ajustar a caja delimitadora (Bounding box). Descarga tu archivo .c3p (Menú ➔ Proyecto ➔ Guardar como ➔ Descargar copia) y pasa por tu Sello 2.'
            ]
          },
          visualExample: {
            title: 'Truco Visual: Animar tu Dibujo en 3 Pasos sin Volver a Dibujar',
            badge: 'Animación Rápida',
            description: 'Mira cómo animar tu personaje estático duplicando el Cuadro 0:',
            mockup: '┌─────────────────────────────────────────────────────────────────────────────┐\n│ 🎬 PASO 1: DUPLICAR TU DIBUJO EN LA BARRA INFERIOR (FRAMES)                 │\n│    [ Cuadro 0 (Tu dibujo) ] ──(Clic derecho ➔ Duplicar)──> [ Cuadro 1 ]     │\n├─────────────────────────────────────────────────────────────────────────────┤\n│ ✂️ PASO 2: MODIFICAR SOLO EL CUADRO 1 CON LA SELECCIÓN RECTANGULAR [ ⬚ ]   │\n│    • Para IDLE (Respirar): Encierra cabeza y torso y presiona Flecha Abajo ↓│\n│    • Para RUN  (Correr):   Encierra un pie y presiona Flecha Arriba ↑       │\n├──────────────────┬────────────┬───────────────┬──────────────────────────────┤\n│ NOMBRE ANIMACIÓN │ CUADROS    │ VELOCIDAD FPS │ BUCLE (LOOP) ☑️             │\n├──────────────────┼────────────┼───────────────┼──────────────────────────────┤\n│ 1. Idle (Quieto) │ 2 frames   │ 3 FPS         │ ☑️ Sí (Respira sin parar)   │\n│ 2. Run (Correr)  │ 2 a 4 fr.  │ 8 FPS         │ ☑️ Sí (Mueve los pies)      │\n│ 3. Jump (Salto)  │ 1 frame    │ 0 FPS         │ ❌ No (Pies flexionados)    │\n└──────────────────┴────────────┴───────────────┴──────────────────────────────┘'
          },
          terminalRadar: 'Guardado Obligatorio hoy ➔ Menú ➔ Proyecto ➔ Guardar como ➔ Descargar una copia (.c3p)',
          learningResult: 'El estudiante anima su sprite importado duplicando fotogramas, configurando velocidad en FPS y bucle (Loop).',
          identification: 'Tema: Animación de Sprite Importado (Idle, Run, Jump). Evidencia: Personaje respirando y corriendo en Construct 3.',
          development: 'Duplicación del cuadro importado, ajuste de píxeles con la herramienta selección, activación de Loop y respaldo .c3p.',
          closure: 'Descarga del archivo .c3p con el personaje animado y firma del Sello 2.',
          faq: [
            { q: '¿Por qué mi personaje hace el movimiento una sola vez y luego se queda quieto?', a: 'Porque te faltó activar la casilla "Loop" (Bucle) en el panel de Propiedades de la izquierda cuando tienes seleccionada la animación Idle o Run.' }
          ],
          sello: {
            num: 'Sello 2',
            desc: 'Personaje importado con animaciones Idle y Run activas + Apunte en libreta.'
          }
        },
        {
          id: 'H04',
          label: 'Sesión 03 (Viernes 06 Nov · Hora 1)',
          title: 'Diseño del Bot Malware, Llave TLS, Cristal Salting y Bloques',
          hook: 'Un héroe necesita desafíos: hoy dibujaremos al centinela Troyano rojo, el candado dorado TLS del puerto 443, el cristal azul de Salting y los pisos del servidor.',
          start: '¿Cómo diseñamos los enemigos, coleccionables criptográficos y bloques del escenario en 16×16 px?',
          dictationTitle: 'DISEÑO DE ENEMIGOS, ÍTEMS CRIPTOGRÁFICOS Y BLOQUES MODULARES',
          dictation: 'El catálogo visual del videojuego integra la simbología técnica de ciberseguridad en objetos interactivos de 16 por 16 píxeles: 1) Malware_Bot: Utiliza colores de alerta (rojo #ef4444 y amarillo #facc15) con un polígono de colisión reducido al domo central para garantizar jugabilidad justa; 2) Llave_TLS y Cristal_Salting: Coleccionables con punto de origen en el centro exacto (tecla numérica 5) y animación de brillo a 4 FPS; y 3) Piso_Servidor y Puerta_Servidor: Bloques modulares repetibles que conforman la estructura física del centro de datos.',
          workBlock: {
            duration: '35 minutos',
            title: 'Laboratorio en Construct 3: Completar los 6 Sprites del Catálogo',
            steps: [
              'Anotar título centrado (tamaño 20) y dictado oficial justificado (tamaño 14).',
              'Crear el Sprite Malware_Bot (16×16 px) copiando la plantilla roja del Manual del Portal (Origen: Tecla 5).',
              'Crear los Sprites Llave_TLS (candado dorado) y Cristal_Salting (gema azul) con 2 cuadros de brillo.',
              'Crear los Sprites Piso_Servidor y Puerta_Servidor (compuerta chmod 600).'
            ]
          },
          visualExample: {
            title: 'Plantilla 16×16 del Bot de Malware y Llave TLS',
            badge: 'Catálogo de Sprites',
            description: 'Usa el botón del Manual Interactivo en el Portal para ver las 7 cuadrículas a color:',
            mockup: '┌──────────────────────────────────────┬──────────────────────────────────────┐\n│ 🔴 MALWARE_BOT (16×16 px)            │ 🟡 LLAVE_TLS (16×16 px)              │\n├──────────────────────────────────────┼──────────────────────────────────────┤\n│ • Carcasa Roja: #ef4444              │ • Oro Brillante: #facc15             │\n│ • Ojo Escáner:  #facc15              │ • Sombra Bronce: #b45309             │\n│ • Patas Acero:  #94a3b8              │ • Reflejo Luz:   #ffffff             │\n│ • Origen: Tecla 5 (Centro X:8, Y:8)  │ • Origen: Tecla 5 (Centro X:8, Y:8)  │\n│ • Colisión: Solo en la cabeza roja   │ • Animación: 2 cuadros a 4 FPS       │\n└──────────────────────────────────────┴──────────────────────────────────────┘'
          },
          terminalRadar: 'Recurso en Vivo ➔ Abre el Manual de Videojuegos Construct 3 en la cabecera del Portal para copiar cada píxel.',
          learningResult: 'El estudiante completa el catálogo de 6 objetos gráficos de su videojuego aplicando paletas cromáticas y puntos de origen.',
          identification: 'Tema: Catálogo de Sprites de Ciberseguridad. Evidencia: Los 6 objetos creados en el panel de Construct 3.',
          development: 'Dibujo guiado en el editor de Construct 3 apoyándose en los lienzos SVG del Manual del Portal.',
          closure: 'Verificación de los 6 objetos en el proyecto.',
          faq: [
            { q: '¿Dónde veo los dibujos a color grandes para copiarlos?', a: 'Haz clic en el botón del Manual de Construct 3 aquí mismo en el Portal y entra a la pestaña Sem 1: Sprites Pixel-Art.' }
          ],
          sello: {
            num: 'Sello 3 (Parte 1)',
            desc: 'Catálogo completo de 6 sprites diseñados en Construct 3.'
          }
        },
        {
          id: 'H05',
          label: 'Sesión 03 (Viernes 06 Nov · Hora 2)',
          title: '🏆 Gran Kahoot Semana 12 y Entrega del Archivo .c3p',
          hook: '¡Llegó la hora de demostrar quién domina Construct 3! Guardamos nuestro archivo .c3p de la Semana 1 del juego y competimos en el Gran Kahoot de la Semana 12.',
          start: '¿Quién conquistará el primer podio del Tercer Corte en el Kahoot de Construct 3 y Sprites Pixel-Art?',
          dictationTitle: 'AUDITORÍA DEL CATÁLOGO GRÁFICO Y RESPALDO DE PROYECTO (.C3P)',
          dictation: 'Al concluir la primera fase de desarrollo del videojuego, todo proyecto en Construct 3 debe empaquetarse y respaldarse en formato nativo .c3p (Construct 3 Project). La auditoría técnica verifica que los seis objetos gráficos posean dimensiones estandarizadas de 16 por 16 píxeles, muestreo en modo Punto, puntos de origen correctamente anclados y polígonos de colisión optimizados para preparar la programación física del nivel en la siguiente semana.',
          workBlock: {
            duration: '30 minutos',
            title: 'Respaldo .c3p y Batalla Gamificada Kahoot Semana 12',
            steps: [
              'Descargar el archivo del proyecto: Menú ➔ Proyecto ➔ Guardar como ➔ Descargar una copia (Sem12_Sprites_Apellido_501.c3p).',
              'Ingresar a kahoot.it con el PIN proyectado en el pizarrón.',
              'Competir en los 20 reactivos oficiales sobre Construct 3, Sprites, FPS, Origen y Colisiones.',
              'Anotar puntaje en la libreta, revisar los 6 sprites en pantalla con el docente y recibir el Sello 3.'
            ]
          },
          learningResult: 'El estudiante respalda su proyecto fuente .c3p y acredita el dominio conceptual de diseño de sprites y animaciones 2D.',
          identification: 'Tema: Evaluación Semana 12 y Entrega de Sello 1 de Videojuegos. Evidencia: Archivo .c3p, Kahoot y Sello 3.',
          development: 'Respaldo de archivos .c3p para la siguiente semana, aplicación del Kahoot de 20 preguntas y firma de libretas.',
          closure: 'Estampado del Sello 3 y cierre exitoso de la Semana 12.',
          faq: [
            { q: '¿Por qué es obligatorio guardar mi archivo .c3p en mi Google Drive o Classroom?', a: 'Porque la próxima semana abriremos ese mismo archivo .c3p para armar el escenario y ponerle gravedad a tus dibujos.' }
          ],
          sello: {
            num: 'Sello 3',
            desc: 'Catálogo de 6 sprites en archivo .c3p + Puntaje del Kahoot Semana 12 en libreta.'
          }
        }
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'Cierre de 2° Corte e Introducción a los Videojuegos 2D en Construct 3',
          hourIds: ['H01'],
          product: 'Separador de 3er Corte, Dictado de Sprites y Ficha Técnica de CyberDefender en libreta (Sello 1).',
          unlockDate: '2026-11-04',
          unlockLabel: 'Miércoles 04 de Noviembre (18:30 hrs)',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'Lienzo 640×360, Trazo del Héroe (16×16 px) y Animaciones (Idle, Run, Jump)',
          hourIds: ['H02', 'H03'],
          product: 'Proyecto creado en Construct 3 con el Héroe dibujado y sus 3 animaciones activas (Sello 2).',
          unlockDate: '2026-11-05',
          unlockLabel: 'Jueves 05 de Noviembre (16:50 hrs)',
        },
        {
          id: 'S03',
          label: 'Sesión 03',
          duration: '2 horas',
          title: 'Catálogo Completo (Malware_Bot, Llave_TLS, Cristal_Salting) y Gran Kahoot Semana 12',
          hourIds: ['H04', 'H05'],
          product: 'Los 6 sprites terminados en archivo .c3p y puntaje del Gran Kahoot Semana 12 (Sello 3).',
          unlockDate: '2026-11-06',
          unlockLabel: 'Viernes 06 de Noviembre (18:30 hrs)',
        },
      ],
    },
    {
      id: 'W13',
      label: 'Semana 13',
      dateRange: '09 - 13 Nov',
      status: 'Histórico',
      corteId: 'C3',
      raId: 'RA 3.1',
      title: 'Diseño de Sprites Pixel-Art con IA y Animaciones en Construct 3',
      result: 'Diseña el catálogo de 6 sprites en cuadrícula de 16×16 píxeles apoyándose en Inteligencia Artificial y plantillas técnicas, configurando animaciones (Idle, Run, Jump), puntos de origen y cajas de colisión en Construct 3.',
      htmlUrl: './html/Manual_Videojuegos_Construct3.html',
      identification: {
        place: 'Aula de Clase y Laboratorio de Cómputo',
        modality: 'Trabajo individual en libreta, apoyo con IA y editor Construct 3 (editor.construct.net)',
        product: 'Dictados en libreta, los 6 sprites de 16×16 px con animaciones en archivo .c3p y Gran Kahoot Semana 13',
      },
      notices: [
        'Tercer Corte en Curso (RA 3.1 · 20%): Diseño asistido por IA y programación visual en Construct 3.',
        'Miércoles 11 Nov (Sesión 01 · 1 hr): Prompts de IA para Pixel-Art + Lienzo 640×360 y Héroe Analista 16×16 px (Sello 1).',
        'Jueves 12 Nov (Sesión 02 · 2 hrs): Animaciones del Héroe (Idle, Run, Jump) + Diseño con IA de Malware_Bot, Llave_TLS y Cristal_Salting (Sello 2).',
        'Viernes 13 Nov (Sesión 03 · 2 hrs): Bloques del Servidor (Piso y Puerta chmod 600), respaldo .c3p y Gran Kahoot Semana 13 (Sello 3).',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Sesión 01 (Miércoles 11 Nov · 1 Hora)',
          title: 'Prompts de IA para Videojuegos y Diseño del Héroe Analista (16×16 px)',
          hook: 'Ya terminamos el recorrido por la interfaz de Construct 3. Hoy usaremos Inteligencia Artificial como copiloto creativo para diseñar a nuestro Héroe Analista de 16×16 píxeles en minutos y sin trabarnos.',
          start: '¿Cómo estructuramos un Prompt de IA para generar sprites Pixel-Art de 16×16 px y cómo lo llevamos a Construct 3?',
          infographicImages: [
            { src: 'construct3_paso1_registro_sin_bad_request.png', title: 'Paso 1: Registro correcto en Construct 3 (Evitar Bad Request)' },
            { src: 'construct3_paso2_importar_dibujo.png', title: 'Paso 2: Cómo importar tu dibujo al videojuego en 4 clics' }
          ],
          dictationTitle: 'DISEÑO DE SPRITES PIXEL-ART ASISTIDO POR INTELIGENCIA ARTIFICIAL',
          dictation: 'En el desarrollo moderno de videojuegos 2D, la Inteligencia Artificial generativa funciona como un asistente visual que acelera la creación de personajes y objetos llamados Sprites. Para obtener un diseño útil en estilo Pixel-Art, debemos redactar una instrucción precisa llamada Prompt con cuatro elementos: 1) Sujeto y Rol (un analista de ciberseguridad con casco y visor); 2) Dimensión exacta (cuadrícula de 16 por 16 píxeles, vista lateral 2D); 3) Paleta de colores de alto contraste (azul oscuro #0f172a y verde neón #00ff66); y 4) Fondo transparente o sólido para recortar fácilmente. Al llevar el personaje a Construct 3 sobre un lienzo de 640 por 360 píxeles en modo Punto (Point), es obligatorio colocar el Punto de Origen en la base de las botas (tecla numérica 2) para que apoye los pies correctamente sobre el suelo.',
          workBlock: {
            duration: '30 minutos',
            title: 'Ruta en 3 Columnas: Libreta ➔ IA ➔ Construct 3',
            steps: [
              'Copiar en libreta el Dictado Oficial y la Fórmula de los 4 Elementos del Prompt.',
              'Usar el Prompt de IA o la cuadrícula del Manual para definir al Héroe Analista.',
              'En Construct 3 crear proyecto 640×360 (Sampling: Point), dibujar/importar al Jugador (16×16) y fijar Origen en los pies (Tecla 2).'
            ]
          },
          devColumns: [
            {
              color: 'green',
              badge: '🟢 Columna 1 · En tu Libreta',
              title: 'Dictado y Fórmula del Prompt',
              items: [
                'Escribe el título centrado (tamaño 20) y el dictado justificado (tamaño 14).',
                'Anota los 4 ingredientes del Prompt: 1) Personaje, 2) Tamaño 16×16 px, 3) Colores Neón, 4) Vista lateral 2D.',
                'Dibuja un boceto rápido de 4 colores de tu Héroe Analista.'
              ]
            },
            {
              color: 'purple',
              badge: '🟣 Columna 2 · Apoyo con IA',
              title: 'Generar Idea o Paleta con IA',
              items: [
                'Copia el Prompt inferior en ChatGPT, Gemini o el generador de imágenes para obtener tu referencia visual.',
                'También puedes abrir el botón "Ver Diapositivas / Manual Construct 3" arriba para copiar la cuadrícula exacta.',
                'Colores sugeridos: Traje #0f172a, Visor #00ff66, Piel #fcd34d, Botas #334155.'
              ],
              prompt: 'Diseña una cuadrícula pixel-art de 16x16 píxeles de un Héroe Analista de Ciberseguridad en vista lateral 2D, con casco oscuro (#0f172a), visor verde neón (#00ff66) y botas grises (#334155), estilo retro nítido.'
            },
            {
              color: 'blue',
              badge: '🔵 Columna 3 · En Construct 3',
              title: 'Crear Proyecto y Sprite Jugador',
              items: [
                'Abre editor.construct.net ➔ Nuevo Proyecto: CyberDefender_Apellido_501.',
                'Configura Viewport: 640×360, Orientación: Landscape y Sampling: Point (Punto).',
                'Doble clic en el lienzo ➔ Insertar Sprite "Jugador" ➔ Redimensionar a 16×16 px.',
                'Pinta o pega tu Héroe y presiona la Mira (Origin) + Tecla numérica 2 (en los pies).'
              ]
            }
          ],
          visualExample: {
            title: 'Mapa de Colores y Configuración del Héroe Analista',
            badge: 'Guía Visual en Columnas',
            description: 'Identifica rápidamente las 3 partes técnicas de tu primer Sprite:',
            columns: [
              {
                color: 'amber',
                badge: '🎨 Paleta de 4 Colores',
                title: 'Colores Oficiales del Héroe',
                items: [
                  '⬛ Casco y Traje: #0f172a (Azul noche)',
                  '🟩 Visor y Núcleo: #00ff66 (Verde neón)',
                  '🟨 Rostro: #fcd34d (Dorado claro)',
                  '⬜ Guantes y Botas: #334155 (Acero)'
                ]
              },
              {
                color: 'cyan',
                badge: '📐 Lienzo Nítido',
                title: 'Propiedades del Proyecto',
                items: [
                  'Viewport Size: 640 × 360 px (16:9)',
                  'Muestreo (Sampling): Point (Punto)',
                  'Tamaño del Sprite: 16 × 16 píxeles',
                  'Evita que el dibujo se vea borroso'
                ]
              },
              {
                color: 'red',
                badge: '🎯 Regla del Origen',
                title: 'Punto de Anclaje (Tecla 2)',
                items: [
                  'Selecciona el icono de Mira (Origin) en el editor de imagen.',
                  'Presiona la tecla 2 del teclado numérico (X: 8, Y: 16).',
                  'El punto queda en la suela de las botas para pisar firme.'
                ]
              }
            ]
          },
          terminalRadar: 'Revisión Sello 1 ➔ Dictado en libreta + Sprite "Jugador" (16×16 px, Sampling Point y Origen en los pies con Tecla 2).',
          learningResult: 'El estudiante utiliza prompts de IA y plantillas técnicas para diseñar el sprite del protagonista en Construct 3.',
          identification: 'Tema: Prompts de IA y Trazo del Héroe. Evidencia: Apunte en libreta y Sprite Jugador en Construct 3.',
          development: 'Explicación del diseño asistido por IA, creación del proyecto 640×360 y trazo del Héroe Analista en 16×16 px.',
          closure: 'Verificación del punto de origen en los pies y estampado del Sello 1.',
          faq: [
            { q: '¿Qué pasa si mi personaje de 16×16 se ve borroso en Construct 3?', a: 'En la barra izquierda (Propiedades del Proyecto), cambia Muestreo (Sampling) de Trilinear a Punto (Point).' }
          ],
          sello: {
            num: 'Sello 1',
            desc: 'Dictado + Fórmula de Prompt en libreta + Sprite "Jugador" de 16×16 px creado en Construct 3.'
          }
        },
        {
          id: 'H02',
          label: 'Sesión 02 (Jueves 12 Nov · Hora 1)',
          title: 'Registro sin Bad Request, Importar tu Dibujo y Animaciones del Héroe (Idle, Run y Jump)',
          hook: 'Ayer ya dibujaron y guardaron su personaje estático. Hoy primero nos registramos bien en Construct 3 (sin Bad Request), importamos el dibujo al juego y le damos vida con 3 animaciones moviendo solo 1 píxel.',
          start: '¿Cómo nos conectamos sin "Bad Request", cómo importamos nuestro dibujo guardado y cómo lo animamos?',
          infographicImages: [
            { src: 'construct3_paso1_registro_sin_bad_request.png', title: '1. Solución al error Bad Request (Registrarse antes de Iniciar Sesión)' },
            { src: 'construct3_paso2_importar_dibujo.png', title: '2. Cómo importar tu dibujo guardado ayer hacia el videojuego' },
            { src: 'construct3_paso3_animar_duplicando.png', title: '3. Cómo animar tu dibujo estático (Idle, Run y Jump) duplicando cuadros' }
          ],
          dictationTitle: 'CICLOS DE ANIMACIÓN (FPS) Y CAJA DE COLISIÓN DEL JUGADOR',
          dictation: 'Para que un personaje 2D cobre vida dentro del videojuego, se programan tres secuencias de animación en el panel Animations de Construct 3: 1) Idle (Reposo), compuesta por 2 cuadros a una velocidad de 3 fotogramas por segundo (FPS) con la opción Loop (Bucle) activada para simular que el personaje respira; 2) Run (Correr), formada por 4 cuadros a 8 FPS con bucle activo alternando la altura de las botas para simular la carrera; y 3) Jump (Salto), de un solo cuadro sin bucle con las botas flexionadas en el aire. Finalmente, el polígono de colisión (Hitbox) debe configurarse como una caja rectangular uniforme en todos los cuadros para evitar que el jugador se atore en el piso.',
          workBlock: {
            duration: '30 minutos',
            title: 'Las 3 Animaciones por Colores en Construct 3',
            steps: [
              'Copiar el Dictado Oficial en la libreta.',
              'Configurar la animación Idle (verde), la animación Run (azul) y la animación Jump + Hitbox (ámbar) siguiendo las 3 columnas.'
            ]
          },
          devColumns: [
            {
              color: 'green',
              badge: '🟢 Columna 1 · Animación Idle',
              title: '1. Respirar Quieto (Idle)',
              items: [
                'En el panel derecho (Animations), cambia el nombre "Default" por "Idle".',
                'Haz clic derecho en el cuadro 0 (abajo) ➔ Duplicar.',
                'En el cuadro 1, baja el casco y visor 1 píxel.',
                'En propiedades a la izquierda pon: Speed = 3 FPS y Loop = ✅ Activado.'
              ]
            },
            {
              color: 'blue',
              badge: '🔵 Columna 2 · Animación Run',
              title: '2. Correr Alternando Pies (Run)',
              items: [
                'Clic derecho en la carpeta Animations ➔ Añadir animación ➔ Nómbrala "Run".',
                'Duplica tu personaje para tener 4 cuadros (0, 1, 2 y 3).',
                'En el cuadro 1 sube la bota izquierda 1 px; en el cuadro 3 sube la bota derecha 1 px.',
                'En propiedades pon: Speed = 8 FPS y Loop = ✅ Activado.'
              ]
            },
            {
              color: 'amber',
              badge: '🟠 Columna 3 · Jump y Colisión',
              title: '3. Saltar (Jump) + Hitbox',
              items: [
                'Añade una tercera animación llamada "Jump" (1 solo cuadro, Speed = 0, Loop = ❌ Desactivado).',
                'Sube ambas botas 1 píxel para que parezca suspendido en el aire.',
                'Haz clic en el icono de Polígono de Colisión ➔ Clic derecho ➔ Establecer en caja delimitadora (Bounding box).',
                'Guarda tu avance (.c3p).'
              ]
            }
          ],
          terminalRadar: 'Chequeo Rápido ➔ Idle (2 frames, 3 FPS, Loop Sí) | Run (4 frames, 8 FPS, Loop Sí) | Jump (1 frame, Loop No).',
          learningResult: 'El estudiante configura secuencias de animación en bucle y estandariza el polígono de colisión de su personaje.',
          identification: 'Tema: Animaciones Idle, Run y Jump. Evidencia: Apunte en libreta y Héroe animado en Construct 3.',
          development: 'Duplicación de fotogramas, ajuste de FPS y bucle por cada estado del personaje y calibración de hitbox.',
          closure: 'Prueba en vista previa de las 3 animaciones.',
          faq: [
            { q: '¿Cómo veo si mi animación se mueve antes de programar el juego?', a: 'En el editor de imagen haz clic en el botón Vista Previa (Preview) o presiona Ctrl + P.' }
          ],
          sello: {
            num: 'Sello 2 (Parte 1)',
            desc: 'Dictado en libreta + Héroe con las 3 animaciones (Idle, Run y Jump) configuradas.'
          }
        },
        {
          id: 'H03',
          label: 'Sesión 02 (Jueves 12 Nov · Hora 2)',
          title: 'Diseño con IA del Enemigo (Malware_Bot), Llave TLS y Cristal Salting',
          hook: 'Un héroe sin enemigos ni tesoros se aburre. Ahora usaremos IA y nuestras tarjetas por colores para crear en 16×16 px al centinela Malware_Bot, el candado dorado Llave_TLS y la gema azul Cristal_Salting.',
          start: '¿Cómo representamos visualmente el Malware, el protocolo TLS y la técnica de Salting como objetos del videojuego?',
          dictationTitle: 'SIMBOLOGÍA VISUAL DE AMENAZAS E ÍTEMS CRIPTOGRÁFICOS EN 16×16 PÍXELES',
          dictation: 'En el videojuego CyberDefender, cada concepto de ciberseguridad visto en el semestre se transforma en un Sprite interactivo de 16 por 16 píxeles con su Punto de Origen en el centro exacto (tecla numérica 5): 1) Malware_Bot: Representa un programa malicioso patrullero diseñado en colores de peligro (rojo #ef4444 y ojo escáner amarillo #facc15) cuya caja de colisión se ajusta al domo central; 2) Llave_TLS: Representa el certificado criptográfico del puerto 443 mediante un candado dorado que abrirá puertas restringidas; y 3) Cristal_Salting: Representa la sal criptográfica mediante una gema azul cian (#06b6d4) con animación de destello a 4 FPS que otorgará un escudo de inmunidad.',
          workBlock: {
            duration: '30 minutos',
            title: 'Creación de los 3 Sprites Interactivos por Colores',
            steps: [
              'Copiar el Dictado Oficial en la libreta.',
              'Diseñar en Construct 3 el Malware_Bot (Columna Roja), la Llave_TLS (Columna Ámbar) y el Cristal_Salting (Columna Cian) apoyándote en IA o en el Manual.'
            ]
          },
          devColumns: [
            {
              color: 'red',
              badge: '🔴 Columna 1 · Enemigo',
              title: 'Sprite 2: Malware_Bot (16×16)',
              items: [
                'Inserta un nuevo Sprite llamado "Malware_Bot" de 16×16 px.',
                'Dibuja un dron/araña roja (#ef4444) con un ojo amarillo brillante (#facc15) y patas grises (#94a3b8).',
                'Duplica el cuadro (2 frames a 6 FPS, Loop: Sí) moviendo las patas 1 px.',
                'Pon el Punto de Origen en el centro (Tecla numérica 5).'
              ],
              prompt: 'Genera un sprite pixel-art de 16x16 píxeles de un robot enemigo Malware troyano color rojo (#ef4444) con un ojo láser amarillo (#facc15) y patas metálicas.'
            },
            {
              color: 'amber',
              badge: '🟠 Columna 2 · Puerto 443',
              title: 'Sprite 3: Llave_TLS (16×16)',
              items: [
                'Inserta un nuevo Sprite llamado "Llave_TLS" de 16×16 px.',
                'Dibuja un candado o llave dorada (#facc15) con borde bronce (#b45309) y centro blanco (#ffffff).',
                'Duplica el cuadro (2 frames a 4 FPS, Loop: Sí) cambiando un píxel blanco para que brille.',
                'Pon el Punto de Origen en el centro (Tecla numérica 5).'
              ],
              prompt: 'Genera un icono pixel-art de 16x16 píxeles de un candado dorado brillante (#facc15) que representa una llave criptográfica TLS.'
            },
            {
              color: 'cyan',
              badge: '🩵 Columna 3 · Escudo Hash',
              title: 'Sprite 4: Cristal_Salting (16×16)',
              items: [
                'Inserta un nuevo Sprite llamado "Cristal_Salting" de 16×16 px.',
                'Dibuja un diamante/gema azul cian (#06b6d4) con núcleo blanco brillante (#ffffff).',
                'Duplica el cuadro (2 frames a 4 FPS, Loop: Sí) para darle efecto de destello.',
                'Pon el Punto de Origen en el centro (Tecla numérica 5) y pide tu Sello 2.'
              ],
              prompt: 'Genera un icono pixel-art de 16x16 píxeles de un cristal diamante azul cian (#06b6d4) con destello blanco para escudo de ciberseguridad.'
            }
          ],
          terminalRadar: 'Sello 2 Completo ➔ Jugador animado + Malware_Bot + Llave_TLS + Cristal_Salting en el proyecto.',
          learningResult: 'El estudiante traduce conceptos de ciberseguridad (Malware, TLS y Salting) en objetos gráficos animados dentro de Construct 3.',
          identification: 'Tema: Diseño de Malware_Bot, Llave_TLS y Cristal_Salting. Evidencia: 4 Sprites en Construct 3 y Sello 2.',
          development: 'Creación guiada por columnas de colores de la amenaza y los dos coleccionables criptográficos con origen centrado.',
          closure: 'Revisión de los 4 objetos en pantalla y firma del Sello 2 en libreta.',
          faq: [
            { q: '¿Por qué en el Malware, la Llave y el Cristal usamos la Tecla 5 para el Origen?', a: 'Porque al estar el origen en el centro exacto (X:8, Y:8), la semana que entra podrán flotar y patrullar de forma simétrica.' }
          ],
          sello: {
            num: 'Sello 2',
            desc: 'Dictado + Animaciones del Héroe + Sprites Malware_Bot, Llave_TLS y Cristal_Salting terminados.'
          }
        },
        {
          id: 'H04',
          label: 'Sesión 03 (Viernes 13 Nov · Hora 1)',
          title: 'Bloques del Escenario (Piso_Servidor y Puerta chmod 600) y Catálogo Completo',
          hook: 'Hoy completamos los 6 objetos oficiales: diseñaremos las plataformas metálicas del servidor y la compuerta blindada chmod 600 que solo se abrirá con la Llave TLS.',
          start: '¿Cómo diseñamos bloques modulares de 16×16 px que puedan repetirse para armar todo el centro de datos?',
          dictationTitle: 'BLOQUES MODULARES DEL SERVIDOR Y COMPUERTA DE ACCESO CHMOD 600',
          dictation: 'La arquitectura física del nivel se construye mediante bloques modulares de 16 por 16 píxeles que se repiten a lo largo del escenario: 1) Piso_Servidor: Bloque de acero oscuro (#334155) con una franja superior en verde neón (#22c55e) que le indica visualmente al jugador qué superficies son seguras para pisar; y 2) Puerta_Servidor: Compuerta vertical blindada con marco de alerta rojo (#ef4444) y cerrojo dorado que representa el permiso restrictivo chmod 600 de Linux, bloqueando el paso hacia la terminal maestra hasta que el jugador presente la Llave TLS.',
          workBlock: {
            duration: '30 minutos',
            title: 'Completar los Sprites 5 y 6 y Auditar el Catálogo',
            steps: [
              'Copiar el Dictado Oficial en la libreta.',
              'Crear el Piso_Servidor (Columna Verde), la Puerta_Servidor (Columna Morada) y verificar la lista de los 6 objetos (Columna Azul).'
            ]
          },
          devColumns: [
            {
              color: 'green',
              badge: '🟢 Columna 1 · Bloque de Piso',
              title: 'Sprite 5: Piso_Servidor (16×16)',
              items: [
                'Inserta un nuevo Sprite llamado "Piso_Servidor" de 16×16 px.',
                'Pinta las 2 filas de arriba de color verde neón (#22c55e) como pista luminosa.',
                'Rellena el resto del bloque con gris metálico (#334155) y remaches oscuros (#0f172a).',
                'Deja su animación estática (Speed = 0) y su colisión cuadrada completa.'
              ]
            },
            {
              color: 'purple',
              badge: '🟣 Columna 2 · Compuerta Linux',
              title: 'Sprite 6: Puerta_Servidor (16×16)',
              items: [
                'Inserta un nuevo Sprite llamado "Puerta_Servidor" de 16×16 px.',
                'Pinta el fondo de acero oscuro (#1e293b) y los bordes laterales en rojo alerta (#ef4444).',
                'En el centro dibuja un pequeño cerrojo dorado (#facc15) que indica que pide la Llave_TLS.',
                'Verifica que su caja de colisión cubra todo el cuadro de 16×16.'
              ]
            },
            {
              color: 'blue',
              badge: '🔵 Columna 3 · Auditoría Final',
              title: 'Checklist de los 6 Sprites',
              items: [
                'Revisa en la barra derecha (Carpeta Tipos de Objeto) que tengas los 6 nombres exactos:',
                '1️⃣ Jugador (con Idle, Run, Jump) | 2️⃣ Malware_Bot',
                '3️⃣ Llave_TLS | 4️⃣ Cristal_Salting',
                '5️⃣ Piso_Servidor | 6️⃣ Puerta_Servidor'
              ]
            }
          ],
          terminalRadar: 'Catálogo Completo (6/6) ➔ Jugador, Malware_Bot, Llave_TLS, Cristal_Salting, Piso_Servidor, Puerta_Servidor.',
          learningResult: 'El estudiante completa los bloques modulares del escenario y valida la integridad de los 6 objetos del proyecto.',
          identification: 'Tema: Bloques Piso_Servidor y Puerta_Servidor. Evidencia: Los 6 Sprites completos en el panel de Construct 3.',
          development: 'Diseño del bloque de plataforma y la compuerta chmod 600, concluyendo el catálogo gráfico de la Semana 13.',
          closure: 'Verificación de nombres y tamaños (16×16 px) antes de exportar el respaldo .c3p.',
          faq: [
            { q: '¿Por qué es importante ponerles exactamente esos nombres a los 6 Sprites?', a: 'Porque al programar las físicas y la hoja de eventos usaremos esos mismos nombres para que nadie se confunda.' }
          ],
          sello: {
            num: 'Sello 3 (Parte 1)',
            desc: 'Dictado en libreta + Los 6 Sprites completos en el panel de Proyecto de Construct 3.'
          }
        },
        {
          id: 'H05',
          label: 'Sesión 03 (Viernes 13 Nov · Hora 2)',
          title: '🏆 Respaldo del Proyecto (.c3p) y Gran Kahoot Semana 13',
          hook: '¡Catálogo de 6 Sprites terminado! Ahora guardaremos bajo llave nuestro archivo .c3p para la próxima semana y competiremos por el podio en el Gran Kahoot de la Semana 13.',
          start: '¿Cómo respaldamos nuestro archivo fuente .c3p y quién dominará el podio de Construct 3 e IA?',
          dictationTitle: 'EMPAQUETADO DE PROYECTO NATIVO (.C3P) Y AUDITORÍA DE SPRITES',
          dictation: 'Todo avance desarrollado en la versión web de Construct 3 debe respaldarse al finalizar la sesión en un archivo con extensión .c3p (Construct 3 Project), el cual empaqueta en un solo fichero todos los sprites, animaciones, paletas y configuraciones del proyecto. Guardar una copia en Google Drive o Classroom garantiza la disponibilidad del trabajo para la siguiente fase, donde armaremos el escenario de tres pantallas y programaremos la gravedad del jugador.',
          workBlock: {
            duration: '30 minutos',
            title: 'Cierre en 3 Columnas: Descarga .c3p ➔ Kahoot ➔ Sello 3',
            steps: [
              'Descargar el archivo Sem13_Sprites_Apellido_501.c3p y subirlo a Google Drive / Classroom.',
              'Competir en el Gran Kahoot Semana 13 y registrar puntaje en libreta.',
              'Pasar a revisión para el estampado del Sello 3.'
            ]
          },
          devColumns: [
            {
              color: 'blue',
              badge: '🔵 Columna 1 · Respaldo .c3p',
              title: 'Guardar Proyecto en la Nube',
              items: [
                'En Construct 3 haz clic en Menú (☰) ➔ Proyecto ➔ Guardar como ➔ Descargar una copia.',
                'Nómbralo: Sem13_Sprites_Apellido_501.c3p.',
                'Súbelo de inmediato a tu Google Drive o a la tarea de Classroom (j6bnku3j).'
              ]
            },
            {
              color: 'purple',
              badge: '🟣 Columna 2 · Gran Kahoot',
              title: 'Batalla Gamificada (20 Reactivos)',
              items: [
                'Entra desde tu navegador a kahoot.it e ingresa el PIN proyectado.',
                'Responde las 20 preguntas sobre Prompts de IA, Sprites 16×16, Sampling Point, FPS, Origen (Teclas 2 y 5) y Hitbox.',
                'Anota tu lugar y puntaje obtenido al final de tu apunte.'
              ]
            },
            {
              color: 'green',
              badge: '🟢 Columna 3 · Firma Sello 3',
              title: 'Checklist para tu Sello Final',
              items: [
                '1. Mostrar tus 6 Sprites terminados en Construct 3.',
                '2. Mostrar tu archivo .c3p descargado.',
                '3. Mostrar tus dictados y puntaje de Kahoot en libreta para recibir el Sello 3.'
              ]
            }
          ],
          terminalRadar: 'Entrega Semana 13 ➔ Archivo Sem13_Sprites_Apellido_501.c3p + Sellos 1, 2 y 3 en libreta.',
          learningResult: 'El estudiante asegura la disponibilidad de su código fuente .c3p y acredita los conocimientos de diseño de sprites con IA.',
          identification: 'Tema: Respaldo .c3p y Evaluación Kahoot Semana 13. Evidencia: Archivo .c3p, puntaje de Kahoot y Sello 3.',
          development: 'Descarga verificada de archivos .c3p, ejecución del Kahoot de cierre semanal y sellado de libretas.',
          closure: 'Firma del Sello 3 y felicitación al grupo por concluir la fase gráfica del videojuego.',
          faq: [
            { q: '¿Qué haremos la próxima semana con este archivo .c3p?', a: 'Abriremos este mismo archivo para armar el nivel de 3 pantallas con capas Parallax, bloques sólidos, gravedad, doble salto y patrullas.' }
          ],
          sello: {
            num: 'Sello 3',
            desc: 'Catálogo de 6 Sprites en archivo .c3p + Dictado + Puntaje del Kahoot Semana 13 en libreta.'
          }
        }
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'Prompts de IA para Pixel-Art y Diseño del Héroe Analista (16×16 px)',
          hourIds: ['H01'],
          product: 'Dictado oficial, fórmula de Prompt de IA en libreta y Sprite Jugador de 16×16 px en Construct 3 (Sello 1).',
          unlockDate: '2026-11-11',
          unlockLabel: 'Miércoles 11 de Noviembre (18:30 hrs)',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'Animaciones (Idle, Run, Jump) y Diseño con IA de Malware_Bot, Llave_TLS y Cristal_Salting',
          hourIds: ['H02', 'H03'],
          product: 'Héroe animado + Sprites Malware_Bot, Llave_TLS y Cristal_Salting creados en Construct 3 (Sello 2).',
          unlockDate: '2026-11-12',
          unlockLabel: 'Jueves 12 de Noviembre (16:50 hrs)',
        },
        {
          id: 'S03',
          label: 'Sesión 03',
          duration: '2 horas',
          title: 'Bloques del Servidor (Piso y Puerta chmod 600), Archivo .c3p y Gran Kahoot Semana 13',
          hourIds: ['H04', 'H05'],
          product: 'Catálogo completo de 6 sprites respaldado en archivo .c3p y puntaje del Gran Kahoot Semana 13 (Sello 3).',
          unlockDate: '2026-11-13',
          unlockLabel: 'Viernes 13 de Noviembre (18:30 hrs)',
        },
      ],
    },
    {
      id: 'W14',
      label: 'Semana 14',
      dateRange: '16 - 20 Nov',
      status: 'Histórico',
      corteId: 'C3',
      raId: 'RA 3.1',
      title: 'Programación Visual en Construct 3: Hoja de Eventos, Animaciones y Nivel en 2 Capas',
      result: 'Programa paso a paso la Hoja de Eventos en Construct 3 usando condiciones, sub-eventos (Si / Si no) y acciones para controlar el reflejo y las animaciones (Idle, Run, Jump) del héroe, ampliando el nivel a 1920 px con cámara móvil y patrulla Malware_Bot en 2 capas.',
      htmlUrl: './html/Manual_Videojuegos_Construct3.html',
      identification: {
        place: 'Laboratorio de Cómputo y Aula de Clase',
        modality: 'Programación guiada en vivo paso a paso en editor.construct.net (Edición Gratuita) + Apuntes en libreta',
        product: 'Hoja de eventos (6 eventos: Espejo + Idle/Run/Jump), nivel extendido 1920 px con ScrollTo, patrulla Sine, archivo .c3p y Kahoot Sem 14',
      },
      notices: [
        'Tercer Corte (RA 3.1 · 20%): Programación visual paso a paso de CyberDefender (100% compatible con Edición Gratuita / máximo 2 capas).',
        'Miércoles 18 Nov (Sesión 01 · 1 hr): Paso a paso explícito en Hoja de Eventos 1 — Teclado (Reflejar) + Sub-eventos Si / Si no para Idle, Run y Jump (Sello 1).',
        'Jueves 19 Nov (Sesión 02 · 2 hrs): Arquitectura de 2 capas (Fondo y Juego), escenario extendido a 1920 px, plataformas escalonadas y cámara "Desplazar hasta" (Sello 2).',
        'Viernes 20 Nov (Sesión 03 · 2 hrs): Patrulla automática de Malware_Bot con comportamiento "Seno" (Sine), colisión básica, respaldo .c3p y Gran Kahoot Semana 14 (Sello 3).',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Sesión 01 (Miércoles 18 Nov · 1 Hora)',
          title: 'Hoja de Eventos 1: ¿Cómo Sabe Construct 3 Qué Animación Elegir?',
          hook: 'Ya tenemos al héroe Profe Felipe con sus animaciones Idle, Run y Jump cargadas en el editor. Hoy programaremos paso a paso la "Hoja de eventos 1" para que voltee al caminar y cambie automáticamente de animación sin trabarse.',
          start: 'Si nuestro personaje ya tiene 3 animaciones guardadas (Idle, Run, Jump), ¿cómo le ordenamos a Construct 3 exactamente cuándo reproducir cada una usando Condiciones y Acciones?',
          infographicImages: [
            { src: 'construct3_semana14_hoja_eventos_paso_a_paso.png', title: 'Guía Explícita · Paso 0 y los 6 Eventos exactos en Construct 3 (Español)' }
          ],
          dictationTitle: 'LÓGICA DE PROGRAMACIÓN EN CONSTRUCT 3 (HOJA DE EVENTOS)',
          dictation: 'En Construct 3, la Escena (Layout) es el escenario visual y la Hoja de Eventos (Event Sheet) es el cerebro lógico del videojuego. Cada regla se construye con dos piezas: una Condición (lo que el motor pregunta en todo momento, por ejemplo "¿Está el jugador tocando el suelo?" o "¿Se pulsó la flecha izquierda?") y una Acción (la orden que se ejecuta si la pregunta es verdadera, como "Establecer reflejado" o "Establecer animación a Run"). Cuando necesitamos elegir entre dos comportamientos opuestos dentro de un mismo estado, utilizamos un Sub-evento condicional SI / SI NO (If / Else): si el jugador está en el suelo Y moviéndose muestra la animación "Run"; de lo contrario ("Sino"), muestra "Idle".',
          workBlock: {
            duration: '30 minutos',
            title: 'Guía Explícita en Construct 3 (Español): Paso 0 + 5 Bloques',
            steps: [
              'PASO 0 (En "Escena 1"): Verifica que "Piso" tenga Comportamiento Sólido (Solid) y "Jugador" tenga Plataforma (Platform) + Restringido a (Bound to layout). Después da doble clic en el fondo vacío ➔ sección Entrada ➔ Inserta el objeto "Teclado" (Keyboard).',
              'BLOQUES 1 y 2 (Voltear ◀ ▶): En la pestaña "Hoja de eventos 1", clic en "Añadir evento" ➔ Teclado ➔ Al pulsar una tecla (Flecha izquierda) ➔ Acción: Jugador ➔ Establecer reflejado: Reflejado. Repite con Flecha derecha ➔ Sin reflejar.',
              'BLOQUE 3 (Suelo: Si se mueve "Run" / Sino "Idle"): Añadir evento ➔ Jugador ➔ Plataforma: "¿Está en el suelo?" (déjalo SIN acción). Clic derecho en el borde izquierdo de ese evento ➔ Añadir ➔ Añadir sub-evento (tecla S) ➔ Jugador ➔ "¿Está moviéndose?" ➔ Acción: Jugador ➔ Establecer animación: "Run" (Principio). Luego clic derecho sobre "¿Está moviéndose?" ➔ Añadir ➔ Añadir "Sino" (tecla X) ➔ Acción: Establecer animación: "Idle" (Principio).',
              'BLOQUES 4 y 5 (Aire: "Jump"): Afuera de los sub-eventos, Añadir evento ➔ Jugador ➔ "¿Está saltando?" ➔ Establecer animación: "Jump". Repite otro evento igual con Jugador ➔ "¿Está cayendo?" ➔ Establecer animación: "Jump".'
            ]
          },
          devColumns: [
            {
              color: 'amber',
              badge: '🟡 Paso 0 · Antes de Programar',
              title: 'Checklist Obligatorio en Escena 1',
              items: [
                '1. Piso y Plataformas: Propiedades ➔ Comportamientos ➔ Añadir "Sólido" (Solid).',
                '2. Sprite Jugador: Propiedades ➔ Comportamientos ➔ Añadir "Plataforma" y "Restringido a".',
                '3. Objeto Teclado: Doble clic en el lienzo vacío ➔ Entrada ➔ Insertar "Teclado" (sin esto no salen las teclas).',
                '4. Nombres exactos: En el Editor de Animaciones deben llamarse Idle, Run y Jump (primera letra mayúscula).'
              ]
            },
            {
              color: 'blue',
              badge: '🔵 Eventos 1 al 3 · Suelo y Giro',
              title: 'Clic por Clic en Hoja de Eventos 1',
              items: [
                'Evento 1: Teclado ➔ Al pulsar tecla [Flecha izquierda] ➔ Jugador ➔ Establecer reflejado: Reflejado.',
                'Evento 2: Teclado ➔ Al pulsar tecla [Flecha derecha] ➔ Jugador ➔ Establecer reflejado: Sin reflejar.',
                'Evento 3 (Padre): Jugador ➔ Plataforma ➔ ¿Está en el suelo? (sin acción).',
                'Sub-evento 3a (Tecla S): Jugador ➔ ¿Está moviéndose? ➔ Establecer animación: "Run" (Principio).',
                'Sub-evento 3b (Tecla X sobre 3a): Sino (Else) ➔ Establecer animación: "Idle" (Principio).'
              ]
            },
            {
              color: 'green',
              badge: '🟢 Eventos 4 y 5 · Salto y Prueba',
              title: 'Animación en el Aire y ▶ Play',
              items: [
                'Evento 4 (afuera del grupo 3): Jugador ➔ Plataforma ➔ ¿Está saltando? ➔ Establecer animación: "Jump".',
                'Evento 5 (afuera del grupo 3): Jugador ➔ Plataforma ➔ ¿Está cayendo? ➔ Establecer animación: "Jump".',
                'IMPORTANTE: Las palabras "Run", "Idle" y "Jump" llevan comillas dobles.',
                'Presiona el botón verde [▶ Vista previa] arriba y prueba caminar, voltear y saltar.'
              ]
            }
          ],
          visualExample: {
            title: 'Diagnóstico Rápido en Laboratorio (Si algo falla al presionar ▶ Vista previa)',
            badge: 'Guía de Depuración',
            description: 'Si a algún integrante o equipo no le responde el personaje, revisa exactamente estos 4 puntos:',
            columns: [
              {
                color: 'red',
                badge: '❌ Se cae atravesando el suelo',
                title: 'Falta Comportamiento Sólido',
                items: [
                  'Causa: El objeto Piso o Plataforma es solo un dibujo sin física.',
                  'Solución: Clic en Piso ➔ Comportamientos ➔ Añadir "Sólido" (Solid).'
                ]
              },
              {
                color: 'amber',
                badge: '⚠️ No se mueve ni brinca',
                title: 'Falta Comportamiento Plataforma',
                items: [
                  'Causa: El Jugador no tiene el motor de gravedad.',
                  'Solución: Clic en Jugador ➔ Comportamientos ➔ Añadir "Plataforma" y revisar que "Controles por defecto" esté activado.'
                ]
              },
              {
                color: 'cyan',
                badge: '🧊 Camina tieso sin cambiar animación',
                title: 'Nombre distinto al del Editor',
                items: [
                  'Causa: Escribió "run" en minúsculas o "Saltar" en lugar de "Jump".',
                  'Solución: Verifica que el texto entre comillas sea idéntico: "Idle", "Run", "Jump".'
                ]
              }
            ]
          },
          terminalRadar: 'Hoja de Eventos Lista ➔ 6 eventos activos (Reflejo ◀▶ + Suelo: Run/Idle + Aire: Jump) en Edición Gratuita.',
          learningResult: 'El estudiante comprende e implementa eventos condicionales, sub-eventos SI/SI NO y control de animaciones en tiempo real.',
          identification: 'Tema: Hoja de Eventos 1 y Lógica SI/SI NO para Animaciones. Evidencia: Dictado en libreta + Jugador animado funcionando en ▶ Vista previa.',
          development: 'Verificación de prerrequisitos en Escena 1 y programación guiada clic por clic de los 6 eventos de control.',
          closure: 'Pruebas en vivo con ▶ Vista previa, corrección de errores comunes y sellado de libretas/equipos.',
          faq: [
            { q: '¿Por qué usamos "¿Está en el suelo?" como evento padre con sub-eventos adentro?', a: 'Porque si preguntamos "¿Está moviéndose?" mientras el jugador va saltando en el aire, cambiaría a "Run" en pleno vuelo. Al meterlo dentro de "¿Está en el suelo?", solo corre o descansa cuando pisa tierra firme.' },
            { q: '¿Por qué no me aparece "Teclado" cuando doy clic en Añadir evento?', a: 'Porque primero debes volver a "Escena 1", dar doble clic en una zona vacía e insertar el objeto "Teclado" (Keyboard) en tu proyecto.' }
          ],
          sello: {
            num: 'Sello 1',
            desc: 'Dictado en libreta + Jugador caminando, volteando y cambiando entre Idle, Run y Jump en ▶ Vista previa.'
          }
        },
        {
          id: 'H02',
          label: 'Sesión 02 (Jueves 19 Nov · Hora 1)',
          title: 'Escenario en 2 Capas (Edición Gratuita) y Nivel Extendido a 1920 px',
          hook: 'Tu héroe ya cobra vida en una pantalla fija. Hoy descubriremos cómo hacer un nivel largo de aventura respetando el límite de 2 capas de la Edición Gratuita de Construct 3.',
          start: '¿Cómo damos sensación de profundidad y ampliamos el escenario más allá de la pantalla sin rebasar el límite de 2 capas?',
          infographicImages: [
            { src: 'construct3_semana14_nivel_camara_patrulla.png', title: 'Nivel Extendido 1920×720 en 2 Capas + Cámara Scroll To + Patrulla Malware_Bot' }
          ],
          dictationTitle: 'CAPAS (LAYERS), PARALLAX Y LÍMITE DE EDICIÓN GRATUITA',
          dictation: 'En Construct 3, las Capas (Layers) apilan los elementos visuales del escenario desde el fondo hacia el frente. La Edición Gratuita permite un máximo de 2 capas por escena: la Capa 0 ("Fondo") para el cielo nocturno con desplazamiento Parallax reducido (50% × 50% para generar profundidad), y la Capa 1 ("Juego") con Parallax al 100% × 100% donde conviven el Piso, las Plataformas, el Jugador y los objetos interactivos. Al aumentar el ancho de la Escena (Layout Size) de 1280 a 1920 píxeles, el nivel pasa a medir el equivalente a una pantalla y media de recorrido horizontal.',
          workBlock: {
            duration: '30 minutos',
            title: 'Armado en 3 Columnas: Capas ➔ Lienzo 1920 px ➔ Plataformas',
            steps: [
              'Verifica en el panel derecho "Capas" que solo existan exactamente 2 capas: "Fondo" (abajo) y "Juego" (arriba).',
              'En "Escena 1", haz clic en el espacio gris exterior para abrir Propiedades de la Escena y cambia Tamaño (Size) a: 1920, 720.',
              'Estira el objeto Cielo (en capa Fondo) y el objeto Piso (en capa Juego) de X=0 hasta cubrir los 1920 px de ancho.'
            ]
          },
          devColumns: [
            {
              color: 'green',
              badge: '🟢 Columna 1 · Regla de 2 Capas',
              title: 'Control de Capas en el Panel Derecho',
              items: [
                'Capa 0 "Fondo": Propiedad Paralaje (Parallax) en 50% x 50% y bloqueada con el candado 🔒.',
                'Capa 1 "Juego": Propiedad Paralaje en 100% x 100% (activa para editar).',
                'Evita crear una tercera capa "UI/HUD" en la versión gratuita para que no te bloquee el guardado.'
              ]
            },
            {
              color: 'blue',
              badge: '🔵 Columna 2 · Nivel 1920 × 720',
              title: 'Extender Escena, Cielo y Piso',
              items: [
                'Clic en fondo blanco/gris de Escena 1 ➔ Propiedades ➔ Tamaño: 1920, 720.',
                'Selecciona Cielo (Fondo) y arrastra su punto derecho hasta cubrir 1920 px.',
                'Desbloquea si hace falta Juego, selecciona Piso y estíralo de X=0 hasta X=1920.'
              ]
            },
            {
              color: 'purple',
              badge: '🟣 Columna 3 · Escalera de Plataformas',
              title: 'Multiplicar Plataformas con Ctrl',
              items: [
                'Mantén presionada la tecla Ctrl y arrastra tu Sprite Plataforma para clonarlo rápidamente.',
                'Coloca 4 o 5 plataformas escalonadas a lo largo de los 1920 px dejando espacio saltable entre ellas.',
                'Verifica que cada copia conserve el comportamiento Sólido.'
              ]
            }
          ],
          terminalRadar: 'Escena 1: 1920×720 px · Capas: [Fondo 50% | Juego 100%] · Edición Gratuita OK.',
          learningResult: 'El estudiante organiza objetos en capas con efecto Parallax respetando las restricciones de memoria/licencia del motor.',
          identification: 'Tema: Arquitectura de 2 Capas y Nivel Extendido. Evidencia: Escena de 1920×720 con plataformas escalonadas.',
          development: 'Ajuste de dimensiones de escena, configuración de Parallax en capa Fondo y clonación de plataformas sólidas.',
          closure: 'Validación visual de que ningún objeto de juego quedó por error dentro de la capa Fondo.',
          faq: [
            { q: '¿Qué pasa si intento poner 3 capas en Construct 3 Invitado/Gratis?', a: 'Construct 3 muestra un aviso de límite alcanzado y bloquea acciones de edición. Por eso todo el proyecto CyberDefender se mantiene limpio en 2 capas.' }
          ],
          sello: {
            num: 'Sello 2 (Parte 1)',
            desc: 'Dictado de Capas/Parallax en libreta + Escena 1 configurada en 1920×720 px con 2 capas.'
          }
        },
        {
          id: 'H03',
          label: 'Sesión 02 (Jueves 19 Nov · Hora 2)',
          title: 'Cámara Móvil ("Desplazar hasta" / Scroll To) y Calibración de Salto',
          hook: 'Si corremos hacia la derecha después de los 1280 píxeles, el Profe Felipe se sale de la pantalla y desaparece de nuestra vista. ¡Hoy le pondremos una cámara que lo persiga!',
          start: '¿Qué comportamiento hace que la cámara siga al héroe automáticamente sin escribir ni una línea de código?',
          dictationTitle: 'SEGUIMIENTO DE CÁMARA (SCROLL TO) Y PARÁMETROS DE SALTO',
          dictation: 'El comportamiento "Desplazar hasta" (Scroll To) convierte a un Sprite en el centro de enfoque de la cámara del juego. Al asignarlo al Jugador, Construct 3 desplaza automáticamente la vista horizontal del nivel dentro de los límites configurados en el tamaño de la escena. Si una plataforma queda demasiado alta para alcanzarla, se calibran las propiedades del comportamiento Plataforma —Fuerza de salto (Jump strength) y Velocidad máxima (Max speed)— para garantizar que todo el recorrido sea jugable.',
          workBlock: {
            duration: '30 minutos',
            title: 'Cámara y Calibración en Construct 3',
            steps: [
              'Selecciona a Jugador ➔ Propiedades ➔ Comportamientos ➔ Añadir nuevo ➔ "Desplazar hasta" (Scroll To).',
              'Ajusta en Plataforma del Jugador: Velocidad máx: 330 | Fuerza de salto: 650 | Doble salto: Opcional (Activado/Desactivado).',
              'Presiona ▶ Vista previa y recorre todo el nivel de extremo a extremo comprobando el efecto Parallax del fondo.'
            ]
          },
          devColumns: [
            {
              color: 'blue',
              badge: '🔵 Columna 1 · Activar Cámara',
              title: 'Comportamiento Desplazar hasta',
              items: [
                'Clic en Sprite Jugador en Escena 1.',
                'Panel izquierdo ➔ Comportamientos ➔ Añadir ➔ General: "Desplazar hasta" (Scroll To).',
                'No requiere eventos en la Hoja de eventos.'
              ]
            },
            {
              color: 'green',
              badge: '🟢 Columna 2 · Ajustar Físicas',
              title: 'Calibrar Altura y Velocidad',
              items: [
                'En Propiedades de Jugador (Plataforma): Velocidad máx = 330, Aceleración = 1500.',
                'Fuerza de salto = 650, Gravedad = 1500.',
                'Prueba subir hasta la plataforma más alta; si no llega, bájala unos píxeles o sube Jump strength a 700.'
              ]
            },
            {
              color: 'amber',
              badge: '🟡 Columna 3 · Prueba de Recorrido',
              title: 'Playtesting de Extremo a Extremo',
              items: [
                'Presiona ▶ Vista previa.',
                'Corre desde X=0 hasta X=1920 y regresa.',
                'Confirma que la cámara se detiene suavemente en los bordes gracias a "Restringido a".'
              ]
            }
          ],
          terminalRadar: 'Cámara Activa ➔ Jugador con [Plataforma + Restringido a + Desplazar hasta].',
          learningResult: 'El estudiante integra seguimiento automático de cámara y calibra parámetros físicos para garantizar jugabilidad.',
          identification: 'Tema: Cámara Scroll To y Calibración Física. Evidencia: Recorrido fluido de 1920 px en ▶ Vista previa.',
          development: 'Adición del comportamiento Desplazar hasta, pruebas de salto entre plataformas y registro de Sello 2.',
          closure: 'Revisión por equipo/alumno de todo el recorrido de 1920 px para firmar Sello 2.',
          faq: [
            { q: '¿Por qué la cámara no se mueve al principio cuando camino hacia la izquierda?', a: 'Porque está en el borde X=0 de la escena; la cámara empieza a moverse en cuanto el jugador pasa de la mitad de la ventana (X=640).' }
          ],
          sello: {
            num: 'Sello 2',
            desc: 'Nivel 1920×720 en 2 capas con cámara siguiendo al Jugador y salto calibrado entre plataformas.'
          }
        },
        {
          id: 'H04',
          label: 'Sesión 03 (Viernes 20 Nov · Hora 1)',
          title: 'Primera Patrulla Viva: Malware_Bot con Comportamiento "Seno" (Sine) y Colisión',
          hook: 'Un servidor cibernético sin amenazas es solo un paseo. Hoy pondremos en escena a nuestro primer enemigo patrullando de izquierda a derecha automáticamente y programaremos qué pasa si nos toca.',
          start: '¿Cómo logramos que un enemigo patrulle solo de un lado a otro usando una onda matemática llamada Seno (Sine)?',
          dictationTitle: 'MOVIMIENTO PERIÓDICO (SENO / SINE) Y EVENTO DE COLISIÓN',
          dictation: 'El comportamiento "Seno" (Sine) aplica una función trigonométrica suave para oscilar una propiedad de un objeto de manera automática, como su posición horizontal, vertical o tamaño. Al configurar Movimiento Horizontal con Periodo de 4 segundos y Magnitud de 80 píxeles en Malware_Bot, el enemigo patrulla de forma continua sobre una plataforma sin consumir eventos adicionales. Para detectar cuando amenaza al héroe, usamos la condición "Al colisionar con otro objeto" (On collision with another object), que dispara una acción exactamente en el instante en que sus cajas de colisión se tocan.',
          workBlock: {
            duration: '35 minutos',
            title: 'Patrulla Malware_Bot y Evento 7',
            steps: [
              'Inserta o arrastra tu Sprite "Malware_Bot" en la capa Juego sobre una plataforma del tramo derecho.',
              'En Propiedades de Malware_Bot ➔ Comportamientos ➔ Añadir "Seno" (Sine): Movimiento = Horizontal | Periodo = 4 | Magnitud = 80.',
              'En "Hoja de eventos 1" crea el Evento 7: Condición: Jugador ➔ "Al colisionar con otro objeto" ➔ elige Malware_Bot.',
              'Acción del Evento 7: Jugador ➔ "Establecer posición" ➔ X: 220, Y: 618 (reinicia al inicio si nos atrapa).'
            ]
          },
          devColumns: [
            {
              color: 'purple',
              badge: '🟣 Columna 1 · Comportamiento Seno',
              title: 'Patrulla Sin Gastar Eventos',
              items: [
                'Coloca Malware_Bot sobre una plataforma.',
                'Comportamientos ➔ Añadir ➔ Movimiento: "Seno" (Sine).',
                'Configura: Movimiento = Horizontal, Periodo = 4, Magnitud = 80.'
              ]
            },
            {
              color: 'red',
              badge: '🔴 Columna 2 · Evento 7 (Colisión)',
              title: 'Regla de Daño / Reinicio',
              items: [
                'En Hoja de eventos 1 ➔ Añadir evento ➔ Jugador.',
                'Colisiones ➔ "Al colisionar con otro objeto" ➔ seleccionar Malware_Bot.',
                'Añadir acción ➔ Jugador ➔ "Establecer posición" ➔ X: 220, Y: 618.'
              ]
            },
            {
              color: 'green',
              badge: '🟢 Columna 3 · Prueba de Esquive',
              title: 'Probar Salto sobre el Enemigo',
              items: [
                'Presiona ▶ Vista previa.',
                'Camina hacia la plataforma del Malware_Bot.',
                'Verifica dos casos: si lo tocas te regresa a (220, 618); si saltas encima pasas ileso.'
              ]
            }
          ],
          terminalRadar: 'Evento 7 activo ➔ Malware_Bot patrullando con Seno (4s / 80px) + Respawn en (220, 618).',
          learningResult: 'El estudiante configura movimiento autónomo con Sine e implementa detección de colisiones en la Hoja de Eventos.',
          identification: 'Tema: Patrulla con Sine y Evento de Colisión. Evidencia: Malware_Bot patrullando y reiniciando al jugador al tocarlo.',
          development: 'Configuración de Seno en Malware_Bot, programación del Evento 7 de colisión y pruebas de esquive.',
          closure: 'Verificación rápida de que el total de eventos sea 7 (muy debajo del límite de 25 en modo Invitado).',
          faq: [
            { q: '¿Por qué usamos "Establecer posición" en vez de restar vidas todavía?', a: 'Para mantener la programación clara y sencilla esta semana. En la Semana 15 agregaremos variables globales de Vidas, Puntos y Llaves TLS.' }
          ],
          sello: {
            num: 'Sello 3 (Parte 1)',
            desc: 'Dictado de Seno/Colisión + Malware_Bot patrullando y regresando al jugador al chocar.'
          }
        },
        {
          id: 'H05',
          label: 'Sesión 03 (Viernes 20 Nov · Hora 2)',
          title: '🏆 Respaldo del Proyecto (.c3p) y Gran Kahoot Semana 14',
          hook: '¡Tu videojuego ya tiene movimiento, animaciones inteligentes, cámara móvil y un enemigo patrullando! Guardemos el código fuente .c3p antes de competir en el Gran Kahoot de la Semana 14.',
          start: '¿Qué aprendimos esta semana sobre eventos, sub-eventos SI/SI NO, capas y comportamientos en Construct 3?',
          dictationTitle: 'RESPALDO DE VERSIÓN (.C3P) Y CONTROL DE AVANCE',
          dictation: 'Al concluir cada módulo funcional de un videojuego se debe generar una nueva versión respaldada en formato .c3p con nomenclatura ordenada por semana (Sem14_Nivel_Apellido_501.c3p). Esto permite conservar un punto seguro de recuperación antes de añadir variables globales, contadores de llaves criptográficas y pantallas de victoria en la siguiente semana.',
          workBlock: {
            duration: '30 minutos',
            title: 'Cierre en 3 Columnas: Descarga .c3p ➔ Kahoot ➔ Sello 3',
            steps: [
              'Exportar copia desde Menú (☰) ➔ Proyecto ➔ Guardar como ➔ Descargar una copia: Sem14_Nivel_Apellido_501.c3p.',
              'Subir el archivo .c3p a Google Drive / Classroom.',
              'Competir en el Gran Kahoot Semana 14 (20 reactivos sobre Hoja de eventos, Sub-eventos, 2 capas, Scroll To y Sine) y anotar puntaje.'
            ]
          },
          devColumns: [
            {
              color: 'blue',
              badge: '🔵 Columna 1 · Respaldo .c3p',
              title: 'Guardar Avance de Semana 14',
              items: [
                'Menú (☰) ➔ Proyecto ➔ Guardar como ➔ Descargar una copia.',
                'Nombre: Sem14_Nivel_Apellido_501.c3p.',
                'Subir a Classroom / Google Drive para no perder cambios.'
              ]
            },
            {
              color: 'purple',
              badge: '🟣 Columna 2 · Gran Kahoot',
              title: 'Evaluación Semanal (20 Reactivos)',
              items: [
                'Ingresa a kahoot.it con el PIN proyectado.',
                'Preguntas clave: Condición vs Acción, Sub-evento Sino (Else), comillas en "Run", límite de 2 capas, Desplazar hasta y Seno.',
                'Anota tu posición y puntaje en tu libreta.'
              ]
            },
            {
              color: 'green',
              badge: '🟢 Columna 3 · Revisión Sello 3',
              title: 'Checklist Final de Semana 14',
              items: [
                '1. Los 7 eventos visibles en Hoja de eventos 1.',
                '2. Juego funcionando en ▶ Vista previa (animaciones + cámara + Malware_Bot).',
                '3. Archivo .c3p descargado y puntaje de Kahoot en libreta.'
              ]
            }
          ],
          terminalRadar: 'Entrega Semana 14 ➔ Sem14_Nivel_Apellido_501.c3p + Sellos 1, 2 y 3 en libreta.',
          learningResult: 'El estudiante resguarda su versión funcional .c3p y consolida los conceptos de programación visual mediante evaluación gamificada.',
          identification: 'Tema: Respaldo Sem14 .c3p y Gran Kahoot Semana 14. Evidencia: Archivo .c3p, puntaje y Sello 3.',
          development: 'Descarga verificada de archivos .c3p, ejecución del Kahoot semanal y sellado final de libretas.',
          closure: 'Firma del Sello 3 y adelanto de Semana 15: Llaves TLS, variables de Vidas/Puntos y Puerta chmod 600.',
          faq: [
            { q: '¿Qué sigue la próxima semana (Semana 15)?', a: 'Programaremos las variables globales (Vidas y Puntos), recolección de 3 Llaves_TLS, el escudo Cristal_Salting y la Puerta_Servidor.' }
          ],
          sello: {
            num: 'Sello 3',
            desc: 'Proyecto .c3p guardado (7 eventos + cámara + Malware_Bot) + Dictados + Puntaje Kahoot Semana 14.'
          }
        }
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'Hoja de Eventos 1 Paso a Paso: Volteo y Animaciones (Idle, Run, Jump)',
          hourIds: ['H01'],
          product: 'Dictado en libreta + Jugador volteando y cambiando entre Idle, Run y Jump con los 6 eventos en ▶ Vista previa (Sello 1).',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'Nivel en 2 Capas (1920 px), Plataformas Sólidas y Cámara "Desplazar hasta"',
          hourIds: ['H02', 'H03'],
          product: 'Escena de 1920×720 en 2 capas (Fondo Parallax 50% + Juego) con cámara siguiendo al Jugador y salto calibrado (Sello 2).',
          unlockDate: '2026-11-19',
          unlockLabel: 'Jueves 19 de Noviembre (15:00 hrs)',
        },
        {
          id: 'S03',
          label: 'Sesión 03',
          duration: '2 horas',
          title: 'Patrulla Malware_Bot (Seno + Colisión), Archivo .c3p y Gran Kahoot Semana 14',
          hourIds: ['H04', 'H05'],
          product: 'Malware_Bot patrullando con Seno + Evento 7 de colisión + Sem14_Nivel_Apellido_501.c3p + Kahoot (Sello 3).',
          unlockDate: '2026-11-20',
          unlockLabel: 'Viernes 20 de Noviembre (15:00 hrs)',
        },
      ],
    },
    {
      id: 'W15',
      label: 'Semana 15',
      dateRange: '23 - 27 Nov',
      status: 'En curso',
      defaultWeek: true,
      corteId: 'C3',
      raId: 'RA 3.2',
      title: 'Ciberseguridad en la Vida Cotidiana + Nivel 1920 px, Malware_Bot y Variables en Construct 3',
      result: 'Aplica hábitos prácticos de ciberseguridad diaria mientras expande su nivel en Construct 3 con plataformas, cámara móvil, llaves coleccionables, enemigos patrullando y marcador en 2 capas.',
      htmlUrl: './html/Manual_Videojuegos_Construct3.html',
      pdfUrl: './pdf/Practica_Construct3_Nivel_Llaves_Enemigos_MTCS.pdf',
      identification: {
        place: 'Laboratorio de Cómputo y Aula de Clase',
        modality: 'Dictado práctico para la vida diaria en libreta + Programación guiada en editor.construct.net (Edición Gratuita · 2 capas)',
        product: '4 Dictados de Ciberseguridad Cotidiana + Videojuego con Nivel 1920 px, ScrollTo, Malware_Bot, Variables (Vidas/Puntos), Llave_TLS, .c3p y Kahoot Sem 15',
      },
      notices: [
        'Tercer Corte (RA 3.2 · 15%): Semana enfocada en CIBERSEGURIDAD ÚTIL EN TU DÍA A DÍA + avance jugable en Construct 3 (2 capas).',
        'Miércoles 25 Nov (Sesión 01 · 1 hr): Dictado "Wi-Fi Público, HTTPS y Datos" + Paso 1 (Crear Capa Fondo y Cielo), Paso 2 (Nivel 1920 px + Ctrl Plataformas) y Paso 3 (Cámara Desplazar hasta) (Sello 1).',
        'Jueves 26 Nov (Sesión 02 · 2 hrs): Dictados "Fraudes SMS/WhatsApp + 2FA" y "Frases-Contraseña vs Claves Repetidas" + Malware_Bot (Seno) + Variables Vidas/Puntos y Daño (Sello 2).',
        'Viernes 27 Nov (Sesión 03 · 2 hrs): Dictado "Permisos de Apps, Privacidad y Respaldos" + Coleccionables Llave_TLS + Sem15_Juego_Apellido_501.c3p + Gran Kahoot Semana 15 (Sello 3).',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Sesión 01 (Miércoles 25 Nov · 1 Hora)',
          title: 'Red Abierta vs Ruta Segura: Candado en Capa "Fondo" (Cielo) y Cámara en "Juego"',
          hook: '¿Qué tiene que ver tu celular con este nivel? En la calle, el Wi-Fi público es un entorno abierto que cualquiera puede mover o espiar si no pones candado (HTTPS) y usas tu ruta segura (Datos Móviles). Hoy construimos esa misma regla en Construct 3: separaremos la Capa "Fondo" (bloqueada con Candado 🔒) de tu Capa "Juego" (la ruta segura de plataformas con cámara vigilante).',
          start: 'Si un Wi-Fi abierto es como un fondo público sin protección, ¿cómo blindas tus datos en la vida diaria y cómo proteges el Fondo de tu juego para no alterarlo por error?',
          dictationTitle: 'SEPARA LO PÚBLICO DE TU RUTA SEGURA (WI-FI PÚBLICO VS DATOS Y CANDADO HTTPS)',
          dictation: 'Conectarse al Wi-Fi gratis de una plaza, café o camión es como caminar en un entorno abierto donde desconocidos pueden espiar lo que envías. Para protegerte cada día: 1) Desactiva en tu celular "Conectar automáticamente a redes Wi-Fi"; 2) Revisa siempre el candado HTTPS antes de escribir contraseñas; y 3) Para entrar al banco o cuentas importantes, sal del Wi-Fi público y usa tus datos móviles, que viajan cifrados por tu propio camino. Igual que en tu celular separas lo abierto de tu canal seguro con candado, hoy en Construct 3 separaremos la capa "Fondo" (protegida con Candado 🔒) de la capa "Juego" (el camino seguro donde viaja tu personaje).',
          workBlock: {
            duration: '30 minutos',
            title: '3 Pasos Ilustrados con Verificación (Marca cada paso ✔ al terminarlo)',
            steps: [
              'PASO 1 · Capa Fondo + Cielo (🔒): Crea la capa "Fondo" abajo (Paralaje 50%×50%) y pon un Fondo en mosaico llamado "Cielo" con Candado 🔒.',
              'PASO 2 · Ruta de 1920 px: Cambia Tamaño de Escena a 1920, 720, estira Cielo y Piso, y clona 3 o 4 plataformas con Ctrl + arrastrar.',
              'PASO 3 · Cámara Vigilante: Añade "Desplazar hasta" (Scroll To) a Jugador, prueba en ▶ Vista previa y anota 2 ejemplos cotidianos en libreta.'
            ]
          },
          devColumns: [
            {
              color: 'green',
              badge: '🟢 Paso 1 · Capa "Fondo" y "Cielo"',
              title: 'Separar Fondo (🔒) de Juego',
              image: 'w15_s01_paso1_capas_fondo.png',
              items: [
                '1. Panel Capas (derecha): clic derecho ➔ Añadir capa abajo. Nombra abajo "Fondo" (Paralaje 50%×50%) y arriba "Juego".',
                '2. Selecciona "Fondo" ➔ doble clic en la escena ➔ elige "Fondo en mosaico" ➔ nómbralo "Cielo".',
                '3. Píntalo azul noche (#090d16) con estrellas, cubre la pantalla y activa el Candado 🔒 en "Fondo" (como tu candado HTTPS).'
              ],
              verify: 'En Capas ves 2 capas ("Fondo" con 🔒 abajo y "Juego" arriba) y tu escena ya tiene cielo nocturno.'
            },
            {
              color: 'blue',
              badge: '🔵 Paso 2 · Ruta Segura 1920 px',
              title: 'Ampliar Nivel y Clonar Plataformas',
              image: 'w15_s01_paso2_nivel_plataformas.png',
              items: [
                '1. Clic en zona gris exterior ➔ Propiedades ➔ Tamaño: 1920, 720.',
                '2. Quita 🔒 a "Fondo" un segundo, estira "Cielo" a 1920 px y vuelve a poner 🔒.',
                '3. En "Juego", estira "Piso" a 1920 px y clona 3 plataformas hacia la derecha con Ctrl + arrastrar.'
              ],
              verify: 'Tu nivel mide 1920 px de ancho con Piso continuo y 3 o 4 escalones saltables a la derecha.'
            },
            {
              color: 'purple',
              badge: '🟣 Paso 3 · Cámara + 2 Ejemplos',
              title: 'Cámara Scroll To y Cierre Diario',
              image: 'w15_s01_paso3_camara_prueba.png',
              items: [
                '1. Clic en "Jugador" ➔ Comportamientos ➔ Añadir "Desplazar hasta" (Scroll To).',
                '2. Pulsa [▶ Vista previa] y camina hasta X=1920 viendo el cielo deslizarse lento.',
                '3. En tu libreta, escribe debajo del dictado 2 ejemplos reales donde debes apagar el Wi-Fi y usar datos.'
              ],
              verify: 'La cámara sigue al héroe hasta el final en ▶ Play y tienes el dictado + 2 ejemplos en libreta.'
            }
          ],
          terminalRadar: 'Capas: [Fondo 🔒 (Cielo 50%) + Juego (100%)] · Tamaño: 1920×720 · Jugador: Desplazar hasta activo.',
          learningResult: 'El estudiante relaciona la separación entre redes abiertas y canales cifrados con una arquitectura de 2 capas protegida en Construct 3.',
          identification: 'Tema: Wi-Fi Público/HTTPS ↔ Capas Fondo (🔒), Cielo, Nivel 1920 px y Cámara. Evidencia: Dictado + 3 pasos verificados (Sello 1).',
          development: 'Puente conceptual entre seguridad en redes cotidianas y diseño de niveles por capas con verificación paso a paso.',
          closure: 'Comprobación visual de los 3 pasos en ▶ Vista previa y firma de Sello 1.',
          faq: [
            { q: '¿Por qué usamos "Fondo en mosaico" para el Cielo en vez de un Sprite?', a: 'Porque al estirarlo a 1920 px repite las estrellas como azulejo sin estirar ni deformar el dibujo.' },
            { q: '¿Para qué sirve el Candado 🔒 en la capa Fondo?', a: 'Igual que el candado HTTPS protege tu conexión contra cambios o intrusos, aquí evita que muevas el Cielo por accidente al editar plataformas.' }
          ],
          sello: {
            num: 'Sello 1',
            desc: 'Dictado + 2 ejemplos reales de Wi-Fi/Datos + 3 pasos verificados en Construct 3 (Capa Fondo con Cielo 🔒, 1920 px y Cámara).'
          }
        },
        {
          id: 'H02',
          label: 'Sesión 02 (Jueves 26 Nov · Hora 1)',
          title: 'Vida Cotidiana: Fraudes SMS/WhatsApp y 2FA + Patrulla Malware_Bot (Seno)',
          hook: '"Tu paquete está detenido", "Cargo sospechoso de $4,500", "Hola, me llegó un código a tu número, ¿me lo pasas?". Así roban cuentas todos los días. Hoy aprendemos a detectarlos en segundos y ponemos a patrullar al primer enemigo en nuestro juego.',
          start: '¿Cómo identificas en 5 segundos un mensaje falso (Phishing / Smishing) y cómo programamos que Malware_Bot patrulle sin gastar eventos?',
          infographicImages: [
            { src: 'construct3_semana15_bot_variables_llaves.png', title: 'Guía Explícita · Malware_Bot (Seno), Variables Globales, Marcador y Llave_TLS' }
          ],
          dictationTitle: 'CIBERSEGURIDAD DIARIA 2: FRAUDES POR SMS/WHATSAPP Y VERIFICACIÓN EN 2 PASOS (2FA)',
          dictation: 'El Phishing (por correo o enlace) y el Smishing (por SMS o WhatsApp) son engaños diseñados para que entregues tus datos por miedo o prisa, usando mensajes como "tu cuenta será suspendida", "ganaste un premio" o "paquete retenido en aduana". Antes de tocar cualquier enlace revisa siempre la dirección web real (por ejemplo, un banco o dependencia oficial jamás usa dominios raros como .xyz o .top) y nunca respondas ni des clic desde el mensaje: abre mejor la app oficial directamente. Además, activa la Verificación en Dos Pasos (2FA) en WhatsApp, Instagram, TikTok y tu correo, y recuerda la regla absoluta: jamás le compartas a nadie un código de 6 dígitos que llegue a tu teléfono, ni siquiera si parece escribirte un amigo o familiar.',
          workBlock: {
            duration: '30 minutos',
            title: 'Libreta (Detectar Fraudes + Activar 2FA) y Patrulla Malware_Bot',
            steps: [
              'LIBRETA: Copia el Dictado y anota 3 señales de alerta de un SMS o mensaje fraudulento real.',
              'CONSTRUCT 3: En "Escena 1" (capa Juego), inserta o coloca el Sprite "Malware_Bot" sobre una plataforma elevada.',
              'PATRULLA AUTOMÁTICA: Selecciona Malware_Bot ➔ Comportamientos ➔ Añadir "Seno" (Sine) ➔ Movimiento: Horizontal | Periodo: 4 | Magnitud: 80.',
              'PRUEBA EN ▶ VISTA PREVIA: Comprueba que el bot se desliza solo sobre su plataforma de izquierda a derecha.'
            ]
          },
          devColumns: [
            {
              color: 'amber',
              badge: '🟡 Columna 1 · En tu Celular',
              title: 'Regla Anti-Robo en WhatsApp/SMS',
              items: [
                'Si llega "cargo en tarjeta" o "paquete", NO des clic: abre tú mismo la app del banco/paquetería.',
                'Revisa los Ajustes de WhatsApp ➔ Cuenta ➔ Verificación en dos pasos (PIN de 6 dígitos).',
                'Si un amigo te pide dinero o un código por mensaje, llámale por voz primero.'
              ]
            },
            {
              color: 'red',
              badge: '🔴 Columna 2 · Patrulla Malware_Bot',
              title: 'Comportamiento Seno (Sine)',
              items: [
                'Coloca a Malware_Bot arriba de una plataforma en el tramo medio/derecho.',
                'Comportamientos ➔ Añadir ➔ Movimiento: "Seno" (Sine).',
                'Configura: Movimiento = Horizontal, Periodo = 4, Magnitud = 80.'
              ]
            },
            {
              color: 'blue',
              badge: '🔵 Columna 3 · Ventaja Técnica',
              title: 'Ahorro de Eventos (Edición Gratis)',
              items: [
                'El comportamiento Seno mueve al enemigo automáticamente en cada fotograma.',
                'Consume CERO eventos de tu límite de 25 eventos en modo Invitado.',
                'Deja espacio libre arriba de la plataforma para poder saltarlo.'
              ]
            }
          ],
          terminalRadar: 'Escudo Diario #2 (Anti-Phishing + 2FA) + Malware_Bot patrullando con Seno (4s / 80px).',
          learningResult: 'El estudiante identifica técnicas de ingeniería social cotidiana (phishing/smishing), comprende el 2FA e implementa movimiento periódico con Sine.',
          identification: 'Tema: Phishing/Smishing/2FA y Patrulla Sine. Evidencia: Dictado + Malware_Bot patrullando en pantalla.',
          development: 'Análisis de estafas reales frecuentes en jóvenes y configuración autónoma de patrulla enemiga.',
          closure: 'Verificación de que Malware_Bot no se sale del borde de su plataforma al oscilar.',
          faq: [
            { q: '¿Por qué me pueden robar mi WhatsApp si les doy el código de 6 dígitos?', a: 'Ese SMS de 6 dígitos es la llave para registrar tu número en otro teléfono. Si lo reenvías, cierran tu sesión en segundos y usan tu cuenta para pedir dinero a tus contactos.' }
          ],
          sello: {
            num: 'Sello 2 (Parte 1)',
            desc: 'Dictado de Phishing/2FA en libreta + Malware_Bot patrullando con Seno.'
          }
        },
        {
          id: 'H03',
          label: 'Sesión 02 (Jueves 26 Nov · Hora 2)',
          title: 'Vida Cotidiana: Contraseñas Fuertes vs Claves Repetidas + Variables Vidas y Puntos',
          hook: 'Si usas la misma contraseña en un juego gratis, en Instagram y en tu correo, el día que hackean el juego gratis tienen la llave de toda tu vida. Hoy aprendemos a crear frases-contraseña imposibles de adivinar y creamos las variables de Vidas y Puntos.',
          start: '¿Por qué repetir la misma contraseña en todas tus apps es un peligro gigante y cómo guardamos en Construct 3 cuántas Vidas y Puntos lleva el jugador?',
          dictationTitle: 'CIBERSEGURIDAD DIARIA 3: FRASES-CONTRASEÑA ÚNICAS Y GESTORES SEGUROS',
          dictation: 'El error más común en la vida diaria es usar contraseñas cortas (como 123456 o tu fecha de nacimiento) o repetir exactamente la misma clave en todas tus aplicaciones. Cuando una página secundaria sufre una filtración de datos, los atacantes prueban ese mismo correo y contraseña automáticamente en tu Gmail, redes sociales y bancos (ataque llamado Credential Stuffing). La solución práctica es usar Frases-Contraseña de al menos 12 a 16 caracteres mezclando palabras cotidianas, mayúsculas, números y un símbolo (por ejemplo: TacosDeCanasta!Pachuca26), variando un detalle distinto por cada cuenta importante y apoyándote en el gestor integrado de tu navegador o teléfono protegido con tu huella o PIN.',
          workBlock: {
            duration: '30 minutos',
            title: 'Libreta (Crea tu Fórmula de Clave) + Variables Vidas/Puntos y Daño en C3',
            steps: [
              'LIBRETA: Copia el Dictado y diseña en tu cuaderno tu propia fórmula de Frase-Contraseña (sin escribir tu clave real personal).',
              'VARIABLES GLOBALES (Hoja de eventos 1): Clic derecho en zona vacía ➔ Añadir variable global: crea "Vidas" (Número, valor inicial 3) y "Puntos" (Número, valor inicial 0).',
              'TEXTO MARCADOR (Escena 1 · capa Juego): Doble clic ➔ Texto ➔ "TextoMarcador" arriba a la izquierda (sin crear 3ra capa).',
              'EVENTOS 6, 7 y 8: Cada tick ➔ TextoMarcador: "Vidas: " & Vidas & " | Puntos: " & Puntos. Al colisionar Jugador con Malware_Bot ➔ Restar 1 a Vidas e ir a (220, 618). Si Vidas <= 0 ➔ Reiniciar escena y Restablecer variables globales.'
            ]
          },
          devColumns: [
            {
              color: 'purple',
              badge: '🟣 Columna 1 · Tu Clave Cotidiana',
              title: 'Regla de Oro para Contraseñas',
              items: [
                'Larga (12+ caracteres) vale más que rara y corta.',
                'Ejemplo fácil de recordar: 3 palabras + símbolo + número.',
                'Jamás repitas la clave de tu correo principal en páginas desconocidas.'
              ]
            },
            {
              color: 'green',
              badge: '🟢 Columna 2 · Variables + Texto',
              title: 'Memoria del Juego (En Capa Juego)',
              items: [
                'Hoja de eventos 1 ➔ clic derecho vacío ➔ Añadir variable global: Vidas = 3 y Puntos = 0.',
                'Escena 1 ➔ insertar Texto llamado TextoMarcador arriba a la izquierda.',
                'Evento 6: Sistema: Cada tick ➔ TextoMarcador: "Vidas: " & Vidas & " | Puntos: " & Puntos.'
              ]
            },
            {
              color: 'red',
              badge: '🔴 Columna 3 · Eventos 7 y 8 (Daño)',
              title: 'Restar Vidas y Reiniciar',
              items: [
                'Evento 7: Jugador ➔ Al colisionar con Malware_Bot ➔ Sistema: Restar 1 de Vidas + Jugador: Establecer posición (220, 618).',
                'Evento 8: Sistema ➔ Comparar variable Vidas <= 0 ➔ Sistema: Reiniciar escena + Restablecer variables globales.'
              ]
            }
          ],
          terminalRadar: 'Escudo Diario #3 (Frase-Contraseña) + Variables [Vidas=3, Puntos=0] + Choque funcional.',
          learningResult: 'El estudiante comprende el riesgo de reutilizar contraseñas y programa variables globales, concatenación de texto dinámico y lógica de derrota/reinicio.',
          identification: 'Tema: Contraseñas Seguras y Variables Globales (Vidas/Puntos). Evidencia: Marcador vivo y descuento de vidas al chocar (Sello 2).',
          development: 'Construcción de variables globales en memoria, actualización dinámica con Cada tick y prueba de colisión con Malware_Bot.',
          closure: 'Prueba real en ▶ Vista previa tocando 3 veces al Malware_Bot para comprobar que reinicia Vidas = 3.',
          faq: [
            { q: '¿Por qué se usa el símbolo & dentro de "Vidas: " & Vidas?', a: 'En Construct 3 el símbolo & (ampersand) pega texto fijo con el número que está guardado dentro de la variable en tiempo real.' }
          ],
          sello: {
            num: 'Sello 2',
            desc: 'Dictado de Contraseñas + Marcador de Vidas bajando de 3 a 0 al tocar Malware_Bot y reiniciando escena.'
          }
        },
        {
          id: 'H04',
          label: 'Hora 4 de 5 (Viernes 27 Nov · Hora 1)',
          title: 'Práctica 1: Expandir tu Nivel + Crear Llaves y Enemigo (Malware_Bot)',
          hook: 'Ya tienes a tu personaje caminando sobre el piso. En esta hora alargamos tu mapa con más plataformas y metemos los dos objetos que hacen divertido el juego: llaves coleccionables y un enemigo que patrulle solo.',
          start: '¿Cómo alargamos el nivel sin romper lo que ya funciona y qué comportamiento hace que un enemigo patrulle sin escribir código?',
          dictationTitle: 'PERMISOS DE APPS Y RESPALDO EN LA NUBE (LO QUE HACES HOY CON TU PROYECTO)',
          dictation: 'Así como cuidas qué permisos pide cada app en tu celular (negando acceso innecesario a contactos, micrófono o ubicación exacta), todo avance importante en tu computadora debe respaldarse en la nube (Google Drive o Classroom) antes de modificarlo. Hoy respaldamos nuestro archivo .c3p antes de expandir el nivel y agregar coleccionables y enemigos.',
          workBlock: {
            duration: '35 minutos',
            title: '3 Pasos Sencillos en Escena 1 (Marca cada paso ✔ al verlo en pantalla)',
            steps: [
              '1. Expandir Nivel: Cambia Tamaño a 1920, 720 (o 3840, 720), estira Cielo/Piso, copia plataformas con Ctrl y pon Desplazar hasta al Jugador.',
              '2. Crear Llave_TLS: Doble clic ➔ Sprite ➔ "Llave_TLS", dibuja o carga llave/moneda y colócala sobre plataformas (opcional: Seno Vertical).',
              '3. Crear Malware_Bot: Doble clic ➔ Sprite ➔ "Malware_Bot", ponlo en piso/plataforma y añádele Seno Horizontal (Periodo 4, Magnitud 80).'
            ]
          },
          devColumns: [
            {
              color: 'blue',
              badge: '🔵 Paso 1 · Expandir Nivel',
              title: 'Alargar Escena + Cámara Móvil',
              image: 'w15_h04_expandir_objetos.png',
              items: [
                '1. Clic en zona gris externa ➔ Propiedades: cambia Tamaño a 1920, 720 (o 3840, 720).',
                '2. Estira tu Cielo y tu Piso hacia la derecha y clona 3 plataformas con Ctrl + arrastrar.',
                '3. Clic en Jugador ➔ Comportamientos ➔ Añadir "Desplazar hasta" (Scroll To).'
              ],
              verify: 'Tu nivel ya es más ancho y en ▶ Vista previa la cámara sigue a tu personaje.'
            },
            {
              color: 'amber',
              badge: '🟡 Paso 2 · Crear Llave_TLS',
              title: 'Tu Objeto Coleccionable',
              items: [
                '1. En la capa Juego: doble clic libre ➔ Sprite ➔ nómbralo Llave_TLS.',
                '2. Dibuja una llave o moneda (o sube un PNG) y ponla encima de una plataforma.',
                '3. Clona 3 o 4 llaves por el mapa usando Ctrl + arrastrar (opcional: Seno Vertical para que flote).'
              ],
              verify: 'Ves 3 o 4 llaves doradas acomodadas encima de distintas plataformas.'
            },
            {
              color: 'red',
              badge: '🔴 Paso 3 · Crear Malware_Bot',
              title: 'Enemigo Patrullando con Seno',
              items: [
                '1. Doble clic libre ➔ Sprite ➔ nómbralo Malware_Bot y dibuja o sube tu enemigo.',
                '2. Ponlo sobre un tramo plano de Piso o Plataforma con espacio para saltarlo.',
                '3. Comportamientos ➔ Añadir "Seno" (Sine): Movimiento Horizontal | Periodo 4 | Magnitud 80.'
              ],
              verify: 'Al presionar ▶ Vista previa, el Malware_Bot camina solo de izquierda a derecha.'
            }
          ],
          terminalRadar: 'Escena larga + Cámara siguiendo al Jugador + 3 Llave_TLS + Malware_Bot patrullando con Seno.',
          learningResult: 'El estudiante amplía la arquitectura de nivel e integra sprites coleccionables y enemigos con movimiento periódico autónomo.',
          identification: 'Tema: Hora 4 de 5 — Expandir nivel, Llave_TLS y Malware_Bot. Evidencia: Escena armada y bot patrullando en ▶ Play.',
          development: 'Ampliación física del mapa en 2 capas, creación de coleccionables y configuración del comportamiento Seno.',
          closure: 'Comprobación visual en cada equipo de que la llave y el enemigo están listos para programarse en la Hora 5.',
          faq: [
            { q: '¿Puedo dibujar mi propia llave o enemigo diferente?', a: 'Sí, solo ponles exactamente los nombres Llave_TLS y Malware_Bot para que no te confundas en la Hora 5 al programarlos.' }
          ],
          sello: {
            num: 'Sello 3 (Hora 4 de 5)',
            desc: 'Nivel expandido con cámara + Llave_TLS y Malware_Bot patrullando con Seno en ▶ Vista previa.'
          }
        },
        {
          id: 'H05',
          label: 'Hora 5 de 5 (Viernes 27 Nov · Hora 2)',
          title: 'Práctica 2: Programar Llaves (+100 pts), Enemigo, Marcador y Guardar .c3p',
          hook: 'Ya están las llaves y el enemigo en escena, pero todavía los traspasas sin que pase nada. En esta hora programamos en 4 reglas fáciles que sumen puntos, resten vidas y muestren el marcador arriba.',
          start: '¿Cómo guardamos las Vidas y los Puntos en memoria y qué eventos hacen que las llaves desaparezcan al tocarlas?',
          dictationTitle: 'REGLA DE CONTROL EN VIDEOJUEGOS (VARIABLES + EVENTOS DE COLISIÓN)',
          dictation: 'Una Variable Global guarda un dato que cambia mientras juegas, como tus Vidas (empiezan en 3) o tus Puntos (empiezan en 0). Para hacer que el juego reaccione cuando el jugador toca otro objeto usamos el evento "Al colisionar con otro objeto": al chocar con Llave_TLS destruye la llave y suma 100 a Puntos; al chocar con Malware_Bot resta 1 a Vidas y regresa al inicio.',
          workBlock: {
            duration: '35 minutos',
            title: '3 Pasos en Hoja de Eventos 1 (Incluye Ficha PDF Sencilla)',
            steps: [
              '1. Crear Variables y Texto: En Hoja de eventos 1 clic derecho vacío ➔ Añadir variable global "Vidas = 3" y "Puntos = 0". En Escena 1 inserta Texto "TextoMarcador".',
              '2. Programar Llave y Enemigo: Al chocar con Llave_TLS ➔ Destruir + Sumar 100 a Puntos. Al chocar con Malware_Bot ➔ Restar 1 a Vidas + Ir al inicio.',
              '3. Marcador y Respaldo: Cada tick ➔ TextoMarcador: "Vidas: " & Vidas & " | Puntos: " & Puntos. Si Vidas <= 0 ➔ Reiniciar escena. Guardar .c3p.'
            ]
          },
          devColumns: [
            {
              color: 'green',
              badge: '🟢 Paso 1 · Variables y Texto',
              title: 'Crear Memoria + TextoMarcador',
              image: 'w15_h05_programar_llaves_bot.png',
              items: [
                '1. En Hoja de eventos 1: clic derecho en zona vacía ➔ Añadir variable global: Vidas = 3 y otra Puntos = 0.',
                '2. En Escena 1 (capa Juego): doble clic ➔ Texto ➔ nómbralo TextoMarcador.',
                '3. Ponlo arriba a la izquierda con letra clara (tamaño 18).'
              ],
              verify: 'Arriba de tu Hoja de eventos aparecen Vidas = 3 y Puntos = 0 y ves el texto en pantalla.'
            },
            {
              color: 'amber',
              badge: '🟡 Paso 2 · Llaves y Enemigo',
              title: 'Eventos de Colisión Fáciles',
              items: [
                '1. Evento Llave: Jugador ➔ Al colisionar con [Llave_TLS] ➔ Acciones: Llave_TLS: Destruir + Sistema: Añadir 100 a Puntos.',
                '2. Evento Enemigo: Jugador ➔ Al colisionar con [Malware_Bot] ➔ Acciones: Sistema: Restar 1 a Vidas + Jugador: Establecer posición (150, 580).'
              ],
              verify: 'Al tocar una llave desaparece y al tocar al enemigo regresas al inicio.'
            },
            {
              color: 'purple',
              badge: '🟣 Paso 3 · Marcador + .c3p',
              title: 'Actualizar Texto y Guardar',
              items: [
                '1. Evento Marcador: Sistema ➔ Cada tick ➔ TextoMarcador: Establecer texto = "Vidas: " & Vidas & " | Puntos: " & Puntos.',
                '2. Evento Reinicio: Sistema ➔ Comparar variable (Vidas <= 0) ➔ Reiniciar escena y volver Vidas=3, Puntos=0.',
                '3. Menú ➔ Proyecto ➔ Guardar como ➔ Descargar copia (Sem15_Apellido_501.c3p).'
              ],
              verify: 'Al recoger llaves sube el puntaje (+100) arriba en tiempo real y guardaste tu archivo .c3p.'
            }
          ],
          terminalRadar: 'Vidas = 3 · Puntos = 0 · Llave_TLS (+100 y destruir) · Malware_Bot (-1 vida) · Sem15_Apellido_501.c3p.',
          learningResult: 'El estudiante programa variables globales, concatenación de texto dinámico y detección de colisiones en Construct 3.',
          identification: 'Tema: Hora 5 de 5 — Programar llaves, enemigo, marcador y entrega .c3p.',
          development: 'Declaración de variables globales, eventos de colisión de premio y daño, marcador en vivo y exportación de respaldo.',
          closure: 'Prueba en ▶ Vista previa de las 3 metas y firma del Sello 3 de Semana 15.',
          faq: [
            { q: '¿Si quieren aprender el efecto de caer al vacío donde la cámara no lo siga?', a: 'Quitar Restringido a en Jugador, actualizar cámara solo si EstaMuerto=0, hacer salto Vector Y = -560 y parpadear antes de reaparecer (ya listo en CyberDefender_Escuela_3840.c3p).' }
          ],
          sello: {
            num: 'Sello 3 (Hora 5 de 5)',
            desc: 'Llaves sumando +100 pts + Malware_Bot restando vidas + Marcador en vivo + archivo Sem15_Apellido_501.c3p.'
          }
        }
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'Red Abierta vs Ruta Segura (Wi-Fi/HTTPS) + Capa Fondo, Nivel 1920 px y Cámara',
          hourIds: ['H01'],
          product: 'Dictado de Wi-Fi Público + Capa Fondo (Cielo 🔒), Nivel 1920 px y Cámara Scroll To (Sello 1).',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'Vida Cotidiana (Phishing/2FA y Contraseñas) + Patrulla y Variables',
          hourIds: ['H02', 'H03'],
          product: 'Dictados de fraudes y frases-contraseña + avance en nivel y variables (Sello 2).',
        },
        {
          id: 'S03',
          label: 'Sesión 03 (Hoy Viernes)',
          duration: '2 horas (Horas 4 y 5 de 5)',
          title: 'Hora 4: Expandir Nivel + Llaves y Enemigo | Hora 5: Programar Colisiones y Marcador',
          hourIds: ['H04', 'H05'],
          product: 'Nivel expandido con cámara, Llave_TLS (+100 pts), Malware_Bot (-1 vida), TextoMarcador y Sem15_Apellido_501.c3p (Sello 3).',
        },
      ],
    },
    {
      id: 'W16',
      label: 'Semana 16',
      dateRange: '30 Nov - 04 Dic',
      status: 'En curso',
      defaultWeek: true,
      corteId: 'C3',
      raId: 'RA 3.2',
      title: 'Cierre de CyberDefender: Abismos, Parpadeo Flash, Puerta chmod 600 y Victoria',
      result: 'Completa el videojuego CyberDefender implementando fosos de caída al vacío, inmunidad temporal con Parpadeo (Flash), compuerta condicional Puerta_Servidor (3 Llaves TLS), mensaje de victoria y pruebas cruzadas (Playtesting) antes del cierre del 3er Corte.',
      htmlUrl: './html/Manual_Videojuegos_Construct3.html',
      pdfUrl: './pdf/Practica_Construct3_Nivel_Llaves_Enemigos_MTCS.pdf',
      identification: {
        place: 'Laboratorio de Cómputo y Aula de Clase',
        modality: 'Dictado de ciberseguridad cotidiana en libreta + Programación final en editor.construct.net (Edición Gratuita · 2 capas)',
        product: 'Abismos con caída (Y > 750), Parpadeo Flash, Puerta_Servidor (Llaves >= 3), Victoria, Sem16_Final_Apellido_501.c3p y Kahoot Sem 16',
      },
      notices: [
        'Cierre del Proyecto Integrador (RA 3.2 · 15%): Última semana para dejar CyberDefender 100% jugable antes de la captura SIGA (10-11 Dic).',
        'Miércoles 02 Dic (Sesión 01 · 1 hr): Regla 3-2-1 de Respaldos + Abismos en el Piso, Caída al Vacío (Y > 750) y Parpadeo Flash (Sello 1).',
        'Jueves 03 Dic (Sesión 02 · 2 hrs): Control de Acceso (chmod 600) + Contador Llaves = 0, Puerta_Servidor Sólida y Mensaje de Victoria (Sello 2).',
        'Viernes 04 Dic (Sesión 03 · 2 hrs): Playtesting Cruzado entre pares, entrega Sem16_Final_Apellido_501.c3p y Gran Kahoot Semana 16 (Sello 3).',
      ],
      hours: [
        {
          id: 'H01',
          label: 'Sesión 01 (Miércoles 02 Dic · 1 Hora)',
          title: 'Respaldo 3-2-1 + Abismos en el Piso (Y > 750) y Parpadeo de Inmunidad (Flash)',
          hook: 'Si tu juego tiene un piso continuo sin huecos, nadie puede perder por un mal salto; y si el Malware_Bot te quita vidas sin darte un segundo para escapar, es injusto. Hoy abrimos abismos reales en el mapa y le damos al héroe 1.5 segundos de parpadeo (Flash) tras un golpe.',
          start: '¿Cómo prevenimos la pérdida total de archivos con la Regla 3-2-1 y cómo detectamos en Construct 3 cuando el jugador cae al vacío o recibe un golpe?',
          dictationTitle: 'RESPALDO DE EMERGENCIA (REGLA 3-2-1) Y DETECCIÓN DE FALLOS CRÍTICOS',
          dictation: 'En ciberseguridad, ningún sistema está libre de fallos o accidentes; por ello se aplica la Regla 3-2-1 de respaldos: conservar 3 copias de tu información importante, en 2 medios distintos (por ejemplo, computadora y memoria o nube), con al menos 1 copia fuera de casa en la nube (Google Drive o Classroom). Así, si tu equipo falla, recuperas todo en minutos. En nuestro videojuego aplicamos esa misma lógica de recuperación: cuando el héroe cae en un abismo (coordenada Y mayor a 750) o toca al Malware_Bot, el sistema descuenta 1 vida, activa un parpadeo temporal (Flash) de 1.5 segundos para evitar daño repetido y lo devuelve sano a un punto seguro.',
          workBlock: {
            duration: '30 minutos',
            title: '3 Pasos en Construct 3: Abismos ➔ Caída (Y > 750) ➔ Parpadeo Flash',
            steps: [
              '1. Abrir Abismos: En Escena 1 divide tu Piso en 3 o 4 tramos dejando 2 huecos (fosos) saltables entre ellos.',
              '2. Detectar Caída al Vacío: En Hoja de eventos 1, Jugador ➔ Comparar Y > 750 ➔ Restar 1 a Vidas + Establecer posición (150, 580).',
              '3. Comportamiento Parpadeo (Flash): Añade "Parpadeo" al Jugador y actívalo (0.1s / 0.1s por 1.5s) cuando choque con Malware_Bot.'
            ]
          },
          devColumns: [
            {
              color: 'amber',
              badge: '🟡 Paso 1 · Abrir Abismos',
              title: 'Crear 2 Fosos en el Piso',
              items: [
                '1. En Escena 1 (capa Juego), encoge tu Piso para que termine antes de la mitad del mapa.',
                '2. Clona otro tramo de Piso con Ctrl + arrastrar dejando un hueco de 90 a 120 px (que se pueda saltar).',
                '3. Repite para dejar 2 abismos reales en tu recorrido y verifica que "Restringido a" no bloquee abajo (o usa Y > 750).'
              ],
              verify: 'Ves 2 huecos claros en el suelo por donde el jugador puede caer si no salta a tiempo.'
            },
            {
              color: 'red',
              badge: '🔴 Paso 2 · Caída al Vacío',
              title: 'Evento: Comparar Y > 750',
              items: [
                '1. En Hoja de eventos 1 ➔ Añadir evento ➔ Jugador ➔ Tamaño y posición ➔ "Comparar Y".',
                '2. Configura: Mayor que (>) 750.',
                '3. Acciones: Sistema: Restar 1 a Vidas + Jugador: Establecer posición (150, 580).'
              ],
              verify: 'Si te tiras a propósito al hueco, pierdes 1 vida y reapareces al inicio.'
            },
            {
              color: 'blue',
              badge: '🔵 Paso 3 · Parpadeo Flash',
              title: 'Inmunidad Visual al Golpe',
              items: [
                '1. En Escena 1: clic en Jugador ➔ Comportamientos ➔ Añadir "Parpadeo" (Flash).',
                '2. En tu evento de colisión con Malware_Bot, añade la acción: Jugador ➔ Parpadear (Encendido 0.1, Apagado 0.1, Duración 1.5).',
                '3. Anota en tu libreta un ejemplo donde aplicarías la Regla 3-2-1.'
              ],
              verify: 'Al tocar al Malware_Bot tu personaje parpadea 1.5 segundos mientras regresa al inicio.'
            }
          ],
          terminalRadar: 'Abismos activos · Evento Comparar Y > 750 (-1 Vida + Respawn) · Jugador con Parpadeo (Flash 1.5s).',
          learningResult: 'El estudiante aplica la regla de respaldos 3-2-1 y programa detección de límites verticales (Y > 750) junto con retroalimentación visual (Flash).',
          identification: 'Tema: Regla 3-2-1, Abismos (Y > 750) y Parpadeo Flash. Evidencia: Dictado + Juego con abismos y parpadeo en ▶ Vista previa (Sello 1).',
          development: 'Segmentación del piso para crear fosos, programación de caída por coordenada Y y adición del comportamiento Flash.',
          closure: 'Prueba en ▶ Vista previa cayendo al abismo y tocando al enemigo; firma de Sello 1.',
          faq: [
            { q: '¿Qué pasa si mi jugador no cae por el hueco porque se queda flotando abajo?', a: 'Quita el comportamiento "Restringido a la escena" (Bound to layout) del Jugador, o asegúrate de que la pantalla mida 720 px de alto y el evento sea Y > 730.' }
          ],
          sello: {
            num: 'Sello 1',
            desc: 'Dictado Regla 3-2-1 en libreta + 2 Abismos funcionando (Y > 750) + Parpadeo Flash al tocar Malware_Bot.'
          }
        },
        {
          id: 'H02',
          label: 'Sesión 02 (Jueves 03 Dic · Hora 1)',
          title: 'Control de Acceso (chmod 600): Puerta_Servidor Sólida y Contador de Llaves',
          hook: 'Ya juntas llaves y esquivas enemigos, pero el nivel todavía no tiene un objetivo final. Hoy pondremos la compuerta blindada "Puerta_Servidor" al final del mapa: igual que el permiso chmod 600 en Linux, nadie pasa si no junta primero las 3 Llaves TLS.',
          start: '¿Cómo bloqueamos el final del servidor con una puerta sólida y cómo contamos en memoria cuántas Llaves TLS lleva el jugador?',
          dictationTitle: 'CONTROL DE ACCESO Y MÍNIMO PRIVILEGIO (CHMOD 600 EN EL VIDEOJUEGO)',
          dictation: 'En sistemas Linux y servidores reales, el principio de Mínimo Privilegio establece que nadie debe entrar a una zona crítica sin demostrar autorización previa, tal como ocurre con el permiso chmod 600 (solo el propietario autorizado tiene acceso). Para programar esta regla en Construct 3 necesitamos dos piezas: 1) Una variable global llamada "Llaves" que inicia en 0 y suma 1 cada vez que recolectamos una Llave_TLS; y 2) Un objeto sólido llamado "Puerta_Servidor" que bloquea físicamente la meta hasta comprobar que se cumple la condición Llaves >= 3.',
          workBlock: {
            duration: '30 minutos',
            title: '3 Pasos: Variable Llaves = 0 ➔ Contar Llaves ➔ Colocar Puerta_Servidor',
            steps: [
              '1. Variable Llaves: En Hoja de eventos 1 añade variable global "Llaves = 0" y suma 1 a Llaves al recoger Llave_TLS.',
              '2. Actualizar TextoMarcador: Cambia la fórmula a "Vidas: " & Vidas & " | Puntos: " & Puntos & " | Llaves: " & Llaves & "/3".',
              '3. Puerta_Servidor Sólida: Crea o coloca Puerta_Servidor al final del mapa con Comportamiento "Sólido" (Solid).'
            ]
          },
          devColumns: [
            {
              color: 'amber',
              badge: '🟡 Paso 1 · Variable Llaves',
              title: 'Contar Llaves TLS (0 a 3)',
              items: [
                '1. En Hoja de eventos 1: clic derecho vacío ➔ Añadir variable global: Llaves = 0 (Número).',
                '2. Busca tu evento de colisión Jugador ➔ Llave_TLS.',
                '3. Añade la acción: Sistema ➔ Añadir 1 a Llaves (además de Destruir y +100 Puntos).'
              ],
              verify: 'Asegúrate de tener exactamente 3 objetos Llave_TLS repartidos en todo tu mapa.'
            },
            {
              color: 'green',
              badge: '🟢 Paso 2 · Marcador Completo',
              title: 'Mostrar Llaves en Pantalla',
              items: [
                '1. En el evento Sistema: Cada tick, edita la acción de TextoMarcador.',
                '2. Escribe: "Vidas: " & Vidas & " | Puntos: " & Puntos & " | Llaves: " & Llaves & "/3".',
                '3. En el evento de Reinicio (Vidas <= 0), recuerda que "Restablecer variables globales" también vuelve Llaves a 0.'
              ],
              verify: 'Al recoger cada llave ves subir el contador: Llaves: 1/3, 2/3, 3/3.'
            },
            {
              color: 'purple',
              badge: '🟣 Paso 3 · Puerta Blindada',
              title: 'Colocar Puerta_Servidor Sólida',
              items: [
                '1. En Escena 1 (capa Juego), ve al extremo derecho del nivel (cerca de X=1800).',
                '2. Inserta o coloca tu Sprite "Puerta_Servidor" cerrando el paso hacia la meta.',
                '3. Propiedades ➔ Comportamientos ➔ Añadir "Sólido" (Solid) para que no puedas atravesarla.'
              ],
              verify: 'Si caminas hacia la Puerta_Servidor en ▶ Vista previa, chocas con ella como un muro.'
            }
          ],
          terminalRadar: 'Global Llaves = 0 · TextoMarcador muestra Vidas | Puntos | Llaves: X/3 · Puerta_Servidor con Solid.',
          learningResult: 'El estudiante relaciona el principio de mínimo privilegio (chmod 600) con variables contadoras y colisiones sólidas.',
          identification: 'Tema: Variable Llaves y Puerta_Servidor Sólida. Evidencia: Dictado + Contador Llaves 0/3 a 3/3 + Puerta bloqueando paso.',
          development: 'Creación de variable global Llaves, actualización de la cadena del HUD y colocación de la compuerta sólida.',
          closure: 'Comprobación en ▶ Vista previa de que el marcador cuenta las 3 llaves y la puerta detiene al héroe.',
          faq: [
            { q: '¿Qué pasa si solo puse 2 llaves en el mapa y pido 3 para abrir?', a: 'El jugador nunca podrá abrir la puerta. Verifica que haya al menos 3 copias de Llave_TLS en lugares alcanzables.' }
          ],
          sello: {
            num: 'Sello 2 (Parte 1)',
            desc: 'Dictado de Control de Acceso + Contador Llaves: X/3 en pantalla + Puerta_Servidor Sólida.'
          }
        },
        {
          id: 'H03',
          label: 'Sesión 02 (Jueves 03 Dic · Hora 2)',
          title: 'Condición Compuesta de Apertura y Pantalla de Victoria ("¡SERVIDOR BLINDADO!")',
          hook: '¡Momento de la verdad! Si llegas a la puerta sin las 3 llaves, el sistema te dice "Acceso Denegado". Pero si llegas con las 3 Llaves TLS en tu poder, la puerta se destruye y ganas el juego.',
          start: '¿Cómo programamos una condición doble (Y / AND) en Construct 3 para validar al mismo tiempo la colisión y el número de llaves?',
          dictationTitle: 'VALIDACIÓN DE DOS CONDICIONES (OPERADOR LÓGICO AND) Y ESTADO DE VICTORIA',
          dictation: 'En programación, un evento puede exigir que se cumplan dos o más condiciones al mismo tiempo (operador lógico AND) antes de ejecutar una acción. En CyberDefender, al chocar el Jugador contra Puerta_Servidor evaluamos el valor de la variable Llaves: si Llaves < 3, se deniega el acceso; si Llaves >= 3, se destruye la puerta, se suman 250 puntos extra y se muestra el mensaje de "¡MISIÓN CUMPLIDA! SERVIDOR BLINDADO".',
          workBlock: {
            duration: '30 minutos',
            title: 'Programar Apertura de Puerta y Mensaje de Victoria',
            steps: [
              '1. Evento Acceso Concedido (AND): Jugador al colisionar con Puerta_Servidor + Sistema: Llaves >= 3 ➔ Destruir Puerta_Servidor + +250 Puntos.',
              '2. Texto de Victoria: Inserta Texto "TextoVictoria" (o usa TextoMarcador) oculto al inicio y muéstralo al ganar.',
              '3. Evento Acceso Denegado: Si toca Puerta_Servidor con Llaves < 3 ➔ Mostrar aviso "Faltan Llaves TLS".'
            ]
          },
          devColumns: [
            {
              color: 'green',
              badge: '🟢 Paso 1 · Abrir Puerta (AND)',
              title: 'Evento Compuesto: Llaves >= 3',
              items: [
                '1. Añadir evento: Jugador ➔ Al colisionar con [Puerta_Servidor].',
                '2. Clic derecho en ese mismo evento ➔ Añadir otra condición (tecla C) ➔ Sistema ➔ Comparar variable: Llaves >= 3.',
                '3. Acciones: Puerta_Servidor: Destruir + Sistema: Añadir 250 a Puntos.'
              ],
              verify: 'Solo al tener 3/3 llaves la puerta desaparece al tocarla y sumas +250 pts.'
            },
            {
              color: 'blue',
              badge: '🔵 Paso 2 · Cartel de Victoria',
              title: 'Mensaje "¡SERVIDOR BLINDADO!"',
              items: [
                '1. En Escena 1 (capa Juego), inserta un Texto grande al final del nivel llamado "TextoVictoria" que diga: "🏆 ¡SERVIDOR BLINDADO! GANASTE".',
                '2. En sus propiedades a la izquierda desmarca "Inicialmente visible" (o déjalo invisible al empezar).',
                '3. En el evento de abrir la puerta añade la acción: TextoVictoria ➔ Establecer visible: Visible.'
              ],
              verify: 'Al abrir la puerta con 3 llaves aparece tu letrero de Victoria en pantalla.'
            },
            {
              color: 'red',
              badge: '🔴 Paso 3 · Acceso Denegado',
              title: 'Aviso si Faltan Llaves (< 3)',
              items: [
                '1. Añade otro evento: Jugador ➔ Al colisionar con [Puerta_Servidor] + Sistema: Comparar variable Llaves < 3.',
                '2. Acción: TextoMarcador ➔ Establecer texto: "🔒 ACCESO DENEGADO: Junta 3 Llaves TLS (" & Llaves & "/3)".',
                '3. (El evento Cada tick lo actualizará de nuevo en cuanto te muevas o puedes usar Esperar 1.5s).'
              ],
              verify: 'Prueba llegar sin llaves (bloquea) y luego con 3 llaves (abre y ganas).'
            }
          ],
          terminalRadar: 'Evento AND [Colisión Puerta + Llaves >= 3] ➔ Destruir Puerta + +250 pts + TextoVictoria Visible.',
          learningResult: 'El estudiante implementa condiciones compuestas (AND) y estados finales de victoria/acceso denegado en su videojuego.',
          identification: 'Tema: Condición Compuesta (AND) y Victoria. Evidencia: Juego completable de principio a fin (Sello 2).',
          development: 'Programación de los eventos de acceso concedido/denegado, letrero de victoria y prueba de ambos escenarios.',
          closure: 'Verificación en ▶ Vista previa de la partida completa para firmar el Sello 2.',
          faq: [
            { q: '¿Cómo agrego una segunda condición dentro del mismo evento en Construct 3?', a: 'Haz clic derecho sobre el borde izquierdo del evento (no en la acción) y elige "Añadir otra condición" (o presiona la tecla C).' }
          ],
          sello: {
            num: 'Sello 2',
            desc: 'Puerta_Servidor bloqueando con <3 llaves, abriendo con 3/3 llaves y mostrando "¡SERVIDOR BLINDADO!".'
          }
        },
        {
          id: 'H04',
          label: 'Sesión 03 (Viernes 04 Dic · Hora 1)',
          title: 'Playtesting Cruzado (Feria de Pruebas) y Entrega Final .c3p',
          hook: '¡Tu juego ya se puede ganar y perder! Pero los mejores programadores nunca confían solo en sus propias pruebas: hoy el compañero de al lado va a jugar tu nivel para cazar errores ocultos antes de la entrega final.',
          start: '¿Qué errores detecta un jugador externo (Playtester) que el creador del videojuego suele pasar por alto?',
          dictationTitle: 'AUDITORÍA DE CALIDAD (PLAYTESTING) Y ENTREGA DE PRODUCTO FINAL',
          dictation: 'En la industria del software y los videojuegos, el Playtesting Cruzado consiste en que una persona distinta al programador pruebe el sistema sin recibir pistas previas, para comprobar si los saltos son alcanzables, si las colisiones son justas y si las reglas se entienden solas. Una vez corregidos los detalles encontrados, se exporta la versión final definitiva en formato .c3p y se resguarda en Google Classroom como evidencia integradora del Tercer Corte.',
          workBlock: {
            duration: '35 minutos',
            title: '3 Pasos: Auditoría entre Pares ➔ Corrección ➔ Respaldo Sem16_Final.c3p',
            steps: [
              '1. Intercambio de lugar (10 min): Juega el nivel de tu compañero de principio a fin sin darle instrucciones.',
              '2. Corregir fallos: Ajusta cualquier salto imposible, llave oculta o Malware_Bot mal colocado que haya reportado tu compañero.',
              '3. Descargar Entrega Final: Menú ➔ Proyecto ➔ Guardar como ➔ Descargar copia (Sem16_Final_Apellido_501.c3p) y subir a Classroom.'
            ]
          },
          devColumns: [
            {
              color: 'blue',
              badge: '🔵 Paso 1 · Playtesting Cruzado',
              title: 'Checklist del Compañero',
              items: [
                '1. ¿El jugador camina, voltea y cambia entre Idle, Run y Jump?',
                '2. ¿Se pueden saltar los 2 abismos sin quedar atrapado?',
                '3. ¿El Malware_Bot quita 1 vida y parpadea?'
              ],
              verify: 'Tu compañero logró llegar hasta el final y abrir la puerta con las 3 llaves.'
            },
            {
              color: 'amber',
              badge: '🟡 Paso 2 · Pulir Detalles',
              title: 'Ajustes Rápidos en Escena',
              items: [
                '1. Si una plataforma quedó muy alta, bájala 20 px o sube Fuerza de salto.',
                '2. Verifica que el evento de Reinicio (Vidas <= 0) reinicie también TextoVictoria a invisible.',
                '3. Asegúrate de no pasar de 2 capas ni de 25 eventos.'
              ],
              verify: 'Partida limpia de inicio a fin sin errores ni bloqueos.'
            },
            {
              color: 'green',
              badge: '🟢 Paso 3 · Entrega Final .c3p',
              title: 'Respaldo Oficial en Classroom',
              items: [
                '1. Menú (☰) ➔ Proyecto ➔ Guardar como ➔ Descargar una copia.',
                '2. Nómbralo: Sem16_Final_Apellido_501.c3p.',
                '3. Súbelo hoy mismo a la tarea de Semana 16 en Classroom (j6bnku3j).'
              ],
              verify: 'Archivo .c3p descargado y subido a Google Classroom.'
            }
          ],
          terminalRadar: 'Playtesting Aprobado · Sem16_Final_Apellido_501.c3p listo en Classroom (2 capas, <25 eventos).',
          learningResult: 'El estudiante ejecuta pruebas funcionales entre pares, depura errores de diseño/lógica y empaqueta su proyecto final .c3p.',
          identification: 'Tema: Playtesting Cruzado y Entrega Final .c3p. Evidencia: Juego probado por un par y archivo Sem16_Final_Apellido_501.c3p.',
          development: 'Intercambio de estaciones para pruebas cruzadas, depuración guiada y exportación final del proyecto.',
          closure: 'Confirmación de entrega en Classroom antes del Kahoot de cierre.',
          faq: [
            { q: '¿Puedo exportar también mi juego a HTML5 para jugarlo en el celular?', a: 'En la edición gratuita la exportación web completa está limitada, pero con tu archivo .c3p cualquiera puede abrirlo y jugarlo directo en editor.construct.net.' }
          ],
          sello: {
            num: 'Sello 3 (Parte 1)',
            desc: 'Playtesting cruzado aprobado + Archivo Sem16_Final_Apellido_501.c3p subido a Classroom.'
          }
        },
        {
          id: 'H05',
          label: 'Sesión 03 (Viernes 04 Dic · Hora 2)',
          title: '🏆 Gran Kahoot de Cierre CyberDefender (Semana 16) y Sellado Final',
          hook: '¡Misión cumplida, Grupo 501! Cerramos la construcción de CyberDefender compitiendo en el Gran Kahoot de la Semana 16 y revisando sellos rumbo a la evaluación del Tercer Corte.',
          start: '¿Quién dominará el podio final demostrando todo lo aprendido en Construct 3 y Ciberseguridad?',
          dictationTitle: 'SÍNTESIS INTEGRADORA DEL PROYECTO CYBERDEFENDER (RA 3.1 Y RA 3.2)',
          dictation: 'Al finalizar el desarrollo de CyberDefender, integramos las estructuras de control de la programación visual (variables globales, condiciones simples, sub-eventos SI/SI NO, operadores compuestos AND y bucles de animación) con principios reales de ciberseguridad: navegación segura en Wi-Fi, verificación en 2 pasos (2FA), frases-contraseña, regla de respaldos 3-2-1 y control de acceso chmod 600.',
          workBlock: {
            duration: '30 minutos',
            title: 'Gran Kahoot Semana 16 y Revisión de Libretas',
            steps: [
              '1. Entrar a kahoot.it con el PIN proyectado en pantalla.',
              '2. Competir en los 20 reactivos de cierre (Regla 3-2-1, Y > 750, Flash, Llaves, Puerta chmod 600, Operador AND y Playtesting).',
              '3. Anotar puntaje en libreta y pasar por el Sello 3 definitivo.'
            ]
          },
          devColumns: [
            {
              color: 'purple',
              badge: '🟣 Columna 1 · Gran Kahoot',
              title: 'Batalla Final (20 Reactivos)',
              items: [
                'Entra a kahoot.it desde tu equipo o celular.',
                'Temas: Regla 3-2-1, Abismos (Y > 750), Parpadeo Flash, Variable Llaves, Puerta Sólida (chmod 600), Condición AND y Playtesting.',
                'Registra tu posición y puntaje al final del apunte.'
              ]
            },
            {
              color: 'green',
              badge: '🟢 Columna 2 · Checklist Sello 3',
              title: 'Revisión Completa de Semana 16',
              items: [
                '1. Dictados de la semana en libreta.',
                '2. Juego completo en ▶ Vista previa (abismos + parpadeo + puerta con 3 llaves + victoria).',
                '3. Archivo Sem16_Final_Apellido_501.c3p y puntaje de Kahoot.'
              ]
            },
            {
              color: 'blue',
              badge: '🔵 Columna 3 · Rumbo a SIGA',
              title: 'Cierre del Tercer Corte',
              items: [
                'Recuerda que la captura de calificaciones del 3er Corte es el 10 y 11 de Diciembre.',
                'Sube tus fotos de sellos y el archivo .c3p a Classroom (j6bnku3j) hoy mismo.'
              ]
            }
          ],
          terminalRadar: 'Cierre Semana 16 Completo ➔ Proyecto CyberDefender terminado + Sellos 1, 2 y 3 + Kahoot.',
          learningResult: 'El estudiante consolida las estructuras de control y conceptos de ciberseguridad en una evaluación sumativa gamificada.',
          identification: 'Tema: Gran Kahoot Semana 16 y Cierre de Proyecto. Evidencia: Puntaje Kahoot y Sellos completos en libreta.',
          development: 'Competencia en vivo en Kahoot, retroalimentación de reactivos y registro final de sellos de la Semana 16.',
          closure: 'Felicitación al grupo por concluir CyberDefender y recordatorio de fechas de cierre SIGA.',
          faq: [
            { q: '¿La próxima semana qué haremos antes de la captura del 10-11 de diciembre?', a: 'Realizaremos el repaso general del Tercer Corte y la evaluación oficial del RA 3.2.' }
          ],
          sello: {
            num: 'Sello 3',
            desc: 'Dictados + Juego CyberDefender completo (.c3p) + Puntaje del Gran Kahoot Semana 16.'
          }
        }
      ],
      sessions: [
        {
          id: 'S01',
          label: 'Sesión 01',
          duration: '1 hora',
          title: 'Regla 3-2-1 + Abismos en el Piso (Y > 750) y Parpadeo Flash',
          hourIds: ['H01'],
          product: 'Dictado Regla 3-2-1 + 2 Abismos funcionando (Comparar Y > 750) + Parpadeo Flash al tocar Malware_Bot (Sello 1).',
          unlockDate: '2026-12-02',
          unlockLabel: 'Miércoles 02 de Diciembre (18:30 hrs)',
        },
        {
          id: 'S02',
          label: 'Sesión 02',
          duration: '2 horas',
          title: 'Puerta_Servidor (chmod 600), Contador Llaves (0/3) y Mensaje de Victoria',
          hourIds: ['H02', 'H03'],
          product: 'Variable Llaves = 0, Puerta_Servidor Sólida, condición AND (Llaves >= 3) y cartel "¡SERVIDOR BLINDADO!" (Sello 2).',
          unlockDate: '2026-12-03',
          unlockLabel: 'Jueves 03 de Diciembre (16:50 hrs)',
        },
        {
          id: 'S03',
          label: 'Sesión 03',
          duration: '2 horas',
          title: 'Playtesting Cruzado, Entrega Final .c3p y Gran Kahoot Semana 16',
          hourIds: ['H04', 'H05'],
          product: 'Juego probado entre pares, archivo Sem16_Final_Apellido_501.c3p en Classroom y Gran Kahoot Semana 16 (Sello 3).',
          unlockDate: '2026-12-04',
          unlockLabel: 'Viernes 04 de Diciembre (18:30 hrs)',
        },
      ],
    },
  ],
};
