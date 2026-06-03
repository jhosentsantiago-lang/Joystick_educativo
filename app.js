// CONTROL EDUCATIVO - SOFTWARE DE AUTORÍA
// Compatible con mando y teclado
// 🐍 AHORA CON CONTROL EN PYTHON 🐍

console.log('🐍 Cargando app.js con control en Python...');

const STATE = {
    HOME: 'HOME',
    CATEGORY: 'CATEGORY',
    TOPIC: 'TOPIC',
    GENERAL_GAME: 'GENERAL_GAME',
    SPECIFIC_GAME: 'SPECIFIC_GAME'
};

const categories = [
    {
        key: 'trilogia_funcional',
        nombre: 'Trilogía Funcional',
        icono: '📚',
        descripcion: 'Explora cómo estructurar software educativo con cuatro arquitecturas clave.',
        contenido: 'Una selección de temas para entender la base de la autoría interactiva.'
    },
    {
        key: 'navegacion',
        nombre: 'Navegación',
        icono: '🧭',
        descripcion: 'Descubre los caminos y protocolos que guían al usuario.',
        contenido: 'Aprende a diseñar recorridos claros, accesibles y útiles.'
    },
    {
        key: 'administracion_medios',
        nombre: 'Administración de Medios',
        icono: '📁',
        descripcion: 'Gestiona recursos multimedia para proyectos educativos atractivos.',
        contenido: 'Organización, búsqueda y control de archivos en proyectos digitales.'
    },
    {
        key: 'interactividad',
        nombre: 'Interactividad',
        icono: '⚡',
        descripcion: 'Diseña experiencias donde el estudiante participa activamente.',
        contenido: 'Aprende protocolos, tipos y beneficios de la interacción en el aula digital.'
    }
];

const topics = {
    a: 'Características',
    b: 'Definiciones',
    x: 'Tipos',
    y: 'Protocolos'
};

const categoryContent = {
    trilogia_funcional: {
        a: {
            titulo: 'Características de la Trilogía Funcional',
            subtitulo: 'Fundamentos de una arquitectura educativa eficiente',
            contenido: `
                <h3>Definición</h3>
                <p>La trilogía funcional es una propuesta de diseño que organiza el software educativo en tres pilares esenciales: información, interacción y control. Su valor no está solo en dividir el contenido, sino en hacer que cada capa cumpla una función clara y coherente para el estudiante.</p>
                <h3>Características principales</h3>
                <ul>
                    <li><strong>Modularidad:</strong> cada parte del sistema puede desarrollarse, corregirse o actualizarse por separado sin afectar todo el recurso.</li>
                    <li><strong>Estructura clara:</strong> el estudiante avanza con lógica, porque el contenido, la navegación y la práctica están organizados en secuencias comprensibles.</li>
                    <li><strong>Adaptabilidad:</strong> el diseño puede usarse en actividades guiadas, ejercicios autónomos, simulaciones o cursos multimedia.</li>
                    <li><strong>Escalabilidad:</strong> una buena arquitectura permite crecer el recurso con nuevas actividades o temas sin volver a empezar desde cero.</li>
                </ul>
                <h3>Por qué son importantes</h3>
                <p>Estas características hacen que el software educativo sea más fácil de mantener, más cómodo de usar y más eficaz para aprender. Cuando una plataforma está bien organizada, el usuario dedica menos energía a buscar información y más a comprenderla.</p>
                <h3>Ejemplo argumentado</h3>
                <p>Imagina un curso de biología. Primero se presenta el contenido teórico (información), después el estudiante responde preguntas y observa animaciones (interacción), y al final el sistema evalúa su progreso y le da retroalimentación (control). Esta estructura evita confusiones y mejora la experiencia de aprendizaje.</p>
                <h3>Aplicaciones reales</h3>
                <p>Se emplea en secuencias didácticas, simuladores, plataformas de evaluación, laboratorios virtuales y recursos interactivos donde la organización del contenido influye directamente en la comprensión.</p>
            `
        },
        b: {
            titulo: 'Definiciones de la Trilogía Funcional',
            subtitulo: 'Conceptos esenciales para estructurar software educativo',
            contenido: `<h3>¿Qué es la trilogía funcional?</h3>
<ul>
<li>Es una idea de diseño que divide el contenido en capas con funciones claras: información, interacción y control.</li>
<li>Busca organizar los recursos de manera útil y comprensible para el usuario.</li>
</ul>
<p><strong>Ejemplo:</strong> en una plataforma educativa, primero se presenta el tema, luego el estudiante realiza una actividad y finalmente el docente revisa o actualiza el contenido.</p>
<h3>Componentes</h3>
<ul>
<li><strong>Arquitectura:</strong> La forma en que se organiza y presenta el contenido para facilitar su comprensión.</li>
</ul>
<p><strong>Ejemplo:</strong> ordenar una unidad por temas, subtemas y actividades.</p>
<ul>
<li><strong>Interacción:</strong> Cómo el usuario participa o responde frente a la información.</li>
</ul>
<p><strong>Ejemplo:</strong> responder cuestionarios, hacer clic en actividades o participar en foros.</p>
<ul>
<li><strong>Gestión:</strong> Cómo se accede, administra y controla el recurso.</li>
</ul>
<p><strong>Ejemplo:</strong> guardar avances, editar contenidos o asignar permisos de acceso.</p>
<h3>Importancia</h3>
<ul>
<li>Ayuda a construir experiencias atractivas, coherentes y fáciles de mantener.</li>
<li>Mejora la organización del contenido y facilita el aprendizaje.</li>
</ul>
<p><strong>Ejemplo:</strong> una plataforma bien organizada permite que el estudiante encuentre rápido los materiales y realice las actividades sin dificultad.</p>`
        },
        x: {
            titulo: 'Tipos de Trilogía Funcional',
            subtitulo: 'Lineal, jerárquico, reticular y mixto',
            contenido: `
                <h3>1. Trilogía funcional lineal</h3>
                <p>Secuencia de pantallas en un orden estricto. Cada etapa depende de la anterior.</p>
                <ul>
                    <li><strong>Características:</strong> flujo dirigido y paso a paso.</li>
                    <li><strong>Ventajas:</strong> ideal para tutoriales y guías.</li>
                    <li><strong>Aplicaciones:</strong> cursos básicos, presentaciones lineales.</li>
                    <li><strong>Ejemplo:</strong> un recorrido paso a paso por un editor de contenido.</li>
                </ul>
                <h3>2. Trilogía funcional jerárquica</h3>
                <p>Organiza la información en niveles y ramas. El usuario elige su camino desde un menú principal.</p>
                <ul>
                    <li><strong>Características:</strong> navegación estructurada y por categorías.</li>
                    <li><strong>Ventajas:</strong> facilita el acceso a temas amplios.</li>
                    <li><strong>Aplicaciones:</strong> bibliotecas de recursos, portales educativos.</li>
                    <li><strong>Ejemplo:</strong> un índice de secciones con subtemas.</li>
                </ul>
                <h3>3. Trilogía funcional reticular</h3>
                <p>El contenido se conecta en red. El usuario puede saltar entre nodos relacionados.</p>
                <ul>
                    <li><strong>Características:</strong> exploración libre y conexiones múltiples.</li>
                    <li><strong>Ventajas:</strong> permite aprendizaje no lineal.</li>
                    <li><strong>Aplicaciones:</strong> mapas de conocimiento, simulaciones.</li>
                    <li><strong>Ejemplo:</strong> un tablero interactivo con enlaces cruzados.</li>
                </ul>
                <h3>4. Trilogía funcional mixta</h3>
                <p>Combina elementos lineales, jerárquicos y reticulares según la necesidad educativa.</p>
                <ul>
                    <li><strong>Características:</strong> estructura flexible y adaptable.</li>
                    <li><strong>Ventajas:</strong> responde a distintos estilos de aprendizaje.</li>
                    <li><strong>Aplicaciones:</strong> proyectos complejos, cursos híbridos.</li>
                    <li><strong>Ejemplo:</strong> un recorrido general lineal con módulos opcionales reticulares.</li>
                </ul>
            `
        },
        y: {
            titulo: 'Protocolos de la Trilogía Funcional',
            subtitulo: 'Organización, navegación, interacción y gestión',
            contenido: `
                <h3>Protocolos de organización</h3>
                <p>Define cómo agrupar y etiquetar los elementos del contenido.</p>
                <ul>
                    <li><strong>Concepto:</strong> estructura clara y consistente.</li>
                    <li><strong>Objetivo:</strong> facilitar la localización y mantenimiento.</li>
                    <li><strong>Importancia:</strong> reduce la complejidad para los creadores y usuarios.</li>
                    <li><strong>Ejemplo:</strong> carpetas de recursos por tema y formato.</li>
                </ul>
                <h3>Protocolos de navegación</h3>
                <p>Reglas para moverse entre las secciones del software.</p>
                <ul>
                    <li><strong>Concepto:</strong> rutas lógicas y accesibles.</li>
                    <li><strong>Objetivo:</strong> evitar pérdidas y confusión.</li>
                    <li><strong>Importancia:</strong> mejora la experiencia de aprendizaje.</li>
                    <li><strong>Ejemplo:</strong> menús con retorno y botones de avance.</li>
                </ul>
                <h3>Protocolos de interacción</h3>
                <p>Estándares para responder a las acciones del usuario.</p>
                <ul>
                    <li><strong>Concepto:</strong> retroalimentación inmediata y consistente.</li>
                    <li><strong>Objetivo:</strong> reforzar la comprensión y mantener el interés.</li>
                    <li><strong>Importancia:</strong> evita comportamientos inesperados.</li>
                    <li><strong>Ejemplo:</strong> animaciones y mensajes tras cada acción.</li>
                </ul>
                <h3>Protocolos de recursos</h3>
                <p>Requisitos para cargar, mostrar y actualizar archivos multimedia.</p>
                <ul>
                    <li><strong>Concepto:</strong> gestión segura y eficiente de datos.</li>
                    <li><strong>Objetivo:</strong> optimizar rendimiento y accesibilidad.</li>
                    <li><strong>Importancia:</strong> asegura una experiencia estable.</li>
                    <li><strong>Ejemplo:</strong> previsualizaciones y categorías de medios.</li>
                </ul>
            `
        }
    },
    navegacion: {
        a: {
            titulo: 'Características de la Navegación',
            subtitulo: 'Navegación',
            contenido: `
                <h3>Orientación del usuario</h3>
                <p>El estudiante puede ubicarse fácilmente dentro del recurso y reconocer en qué parte se encuentra.</p>
                <p><strong>Ejemplo educativo:</strong> Entrar a una plataforma y ver la ruta "Inicio > Ciencias > Ecosistemas".</p>
                <p><strong>Definición:</strong> Capacidad del entorno digital para mostrar al usuario su ubicación y guiarlo durante el recorrido.</p>
                <h3>Acceso rápido a la información</h3>
                <p>La navegación permite encontrar contenidos y recursos sin necesidad de recorrer todo el sistema.</p>
                <p><strong>Ejemplo educativo:</strong> Acceder directamente al apartado de tareas desde el menú principal.</p>
                <p><strong>Definición:</strong> Facilidad para llegar a la información necesaria mediante rutas claras y accesibles.</p>
                <h3>Organización del contenido</h3>
                <p>Los contenidos se presentan de forma estructurada y conectada para facilitar su comprensión.</p>
                <p><strong>Ejemplo educativo:</strong> Una materia organizada por unidades, temas y actividades.</p>
                <p><strong>Definición:</strong> Distribución ordenada de los contenidos para que el usuario avance de manera lógica.</p>
                <h3>Desplazamiento entre secciones</h3>
                <p>Permite avanzar, regresar o cambiar de una parte a otra según la necesidad del usuario.</p>
                <p><strong>Ejemplo educativo:</strong> Usar botones de "Siguiente" y "Anterior" durante una lección interactiva.</p>
                <p><strong>Definición:</strong> Movimiento del usuario entre diferentes secciones del recurso digital.</p>
                <h3>Flexibilidad de recorrido</h3>
                <p>El usuario puede seguir una ruta establecida o explorar libremente según sus intereses.</p>
                <p><strong>Ejemplo educativo:</strong> Elegir revisar videos de apoyo antes de presentar una evaluación.</p>
                <p><strong>Definición:</strong> Posibilidad de adaptar el recorrido dentro del recurso según las necesidades del estudiante.</p>
            `
        },
        b: {
            titulo: 'Definiciones de Navegación',
            subtitulo: 'Navegación',
            contenido: `
                <h3>¿Qué es la navegación?</h3>
                <p>Es el conjunto de rutas, enlaces y herramientas que permiten al usuario desplazarse dentro de un recurso digital de forma ordenada y sencilla.</p>
                <h3>Importancia en software educativo</h3>
                <p>Facilita el acceso a los contenidos, mantiene al estudiante orientado y permite avanzar por las actividades de manera clara y organizada.</p>
                <h3>Beneficios para el aprendizaje</h3>
                <ul>
                    <li>Mayor autonomía: El estudiante encuentra recursos y actividades con facilidad.</li>
                    <li>Mejor organización: El contenido se presenta de forma estructurada y comprensible.</li>
                    <li>Aprendizaje continuo: Permite avanzar entre temas sin interrupciones ni confusión.</li>
                </ul>
                <h3>Relación con el pensamiento computacional</h3>
                <p>Favorece la organización de ideas, el seguimiento de pasos y la identificación de rutas para resolver problemas, aspectos clave del pensamiento computacional.</p>
                <h3>Tipos</h3>
                <ul>
                    <li>➡️ Lineal: Sigue una secuencia paso a paso.</li>
                    <li>🌳 Jerárquica: Organiza de lo general a lo específico.</li>
                    <li>🔗 Libre o en red: Permite elegir el recorrido según la necesidad del usuario.</li>
                    <li>⚙️ Mixta: Combina una estructura organizada con libertad de exploración.</li>
                </ul>
                <h3>Ejemplo</h3>
                <p>En una plataforma educativa el estudiante entra desde "Inicio", selecciona la materia de Matemáticas, abre el tema de Álgebra y luego accede a una actividad interactiva mediante un enlace directo. Esto le permite seguir una ruta organizada y encontrar fácilmente cada recurso.</p>
            `
        },
        x: {
            titulo: 'Tipos de Navegación',
            subtitulo: 'Navegación',
            contenido: `
                <h3>Lineal</h3>
                <p>El usuario avanza siguiendo un orden definido, pasando de una sección a otra paso a paso, sin saltarse el recorrido.</p>
                <p><strong>Ejemplo:</strong> en un curso virtual donde primero se estudia la lección 1, luego la 2 y después la 3.</p>
                <h3>No lineal</h3>
                <p>El usuario puede entrar directamente a cualquier sección o contenido, según lo que necesite, sin seguir un orden.</p>
                <p><strong>Ejemplo:</strong> en una página web donde se puede ir primero a "Contacto", luego a "Servicios" y después a "Inicio".</p>
                <h3>Mixta</h3>
                <p>Combina la navegación lineal y no lineal: hay un orden sugerido, pero también libertad para elegir otras secciones.</p>
                <p><strong>Ejemplo:</strong> en una plataforma educativa donde el estudiante sigue las clases en orden, pero puede entrar en cualquier momento al foro o a materiales de apoyo.</p>
                <h3>Jerárquica</h3>
                <p>La información se organiza por niveles: primero aparecen temas generales y dentro de ellos otros más específicos.</p>
                <p><strong>Ejemplo:</strong> en una biblioteca virtual donde se entra a "Ciencias", luego a "Biología" y después a "Ecología".</p>
                <h3>En red</h3>
                <p>Las secciones están conectadas entre sí mediante enlaces, permitiendo moverse de una a otra de diferentes maneras.</p>
                <p><strong>Ejemplo:</strong> en una enciclopedia digital donde al leer sobre animales aparecen enlaces hacia hábitat, alimentación y clasificación.</p>
                <h3>Global</h3>
                <p>Permite acceder a las secciones principales desde cualquier parte del sitio o plataforma.</p>
                <p><strong>Ejemplo:</strong> en una página institucional donde desde cualquier sección se puede volver a "Inicio", "Nosotros" o "Contacto".</p>
                <h3>Local</h3>
                <p>Ayuda a moverse dentro de una misma sección o contenido específico.</p>
                <p><strong>Ejemplo:</strong> dentro de una lección larga, usar enlaces para ir directamente a "Introducción", "Desarrollo" o "Conclusión".</p>
                <h3>Nota</h3>
                <p>Aunque existen varios tipos de navegación, los principales son lineal, no lineal y mixta. Los demás suelen ser formas derivadas o combinaciones que se utilizan según la estructura y la necesidad del sitio o plataforma.</p>
            `
        },
        y: {
            titulo: 'Protocolos de Navegación',
            subtitulo: 'Navegación',
            contenido: `
                <h3>Etiquetas claras</h3>
                <p>Los botones, enlaces y secciones deben tener nombres fáciles de entender, para que el usuario sepa a dónde irá antes de hacer clic.</p>
                <p><strong>Ejemplo:</strong> usar "Contacto" en lugar de un nombre confuso o poco relacionado con el contenido.</p>
                <h3>Retroceso fácil</h3>
                <p>El usuario siempre debe tener una forma sencilla de volver a la página anterior o regresar al inicio.</p>
                <p><strong>Ejemplo:</strong> incluir un botón de "Atrás" o un enlace visible de "Volver al inicio".</p>
                <h3>Indicador de ubicación</h3>
                <p>Debe mostrarse claramente en qué parte del sitio o plataforma se encuentra el usuario.</p>
                <p><strong>Ejemplo:</strong> resaltar en el menú la sección actual o mostrar una ruta como Inicio > Cursos > Matemáticas.</p>
                <h3>Mapas del sitio</h3>
                <p>Ofrecen una vista general de todas las secciones y contenidos disponibles, especialmente cuando el proyecto tiene mucha información.</p>
                <p><strong>Ejemplo:</strong> una página que muestre todas las categorías principales y sus apartados para facilitar la búsqueda.</p>
                <h3>Ejemplo general</h3>
                <p>En una plataforma educativa, el estudiante puede identificar rápidamente el tema en el que está gracias al indicador de ubicación, volver fácilmente con el botón de retroceso, entender cada sección por las etiquetas claras y usar el mapa del sitio para encontrar cualquier contenido.</p>
                <h3>Nota</h3>
                <p><strong>Nota:</strong> Estos protocolos ayudan a que la navegación sea más sencilla y organizada, mejorando la experiencia del usuario y evitando confusiones al recorrer el sitio o la plataforma.</p>
            `
        }
    },
    administracion_medios: {
        a: {
            titulo: 'Características de la Administración de Medios',
            subtitulo: 'Qué hace eficiente el manejo de recursos digitales',
            contenido: `
                <h3>Organización clara y jerárquica</h3>
                <p>La administración de medios funciona mejor cuando los archivos se agrupan por propósito, curso o formato. Esto evita que el docente o estudiante pierda tiempo buscando un recurso entre decenas de carpetas desordenadas.</p>
                <p><strong>Ejemplo:</strong> un profesor puede separar imágenes, audios y videos por unidad didáctica, como “Historia”, “Ciencias” o “Lenguaje”.</p>
                <h3>Previsualización y acceso rápido</h3>
                <p>Visualizar miniaturas, nombres descriptivos o fragmentos de contenido reduce la fricción al momento de seleccionar un recurso. Esto es especialmente útil cuando el material se usa en clases en tiempo real.</p>
                <p><strong>Ejemplo:</strong> al abrir una biblioteca de medios, el docente puede ver de inmediato qué imagen corresponde a la explicación de la fotosíntesis sin abrir cada archivo.</p>
                <h3>Búsqueda filtrada por metadatos</h3>
                <p>Buscar por fecha, autor, tema o formato mejora la productividad y permite encontrar recursos de forma precisa. En entornos educativos, esto ayuda a reutilizar materiales ya preparados y evitar duplicaciones innecesarias.</p>
                <p><strong>Ejemplo:</strong> si se necesita una infografía sobre el sistema solar, se puede filtrar por “imagen”, “grado 5” y “ciencia”.</p>
                <h3>Control de permisos y seguridad</h3>
                <p>Definir quién puede ver, editar o publicar un medio es clave para proteger el trabajo del equipo y mantener el contenido coherente. Esto también evita cambios accidentales en materiales que ya están listos para usar.</p>
                <p><strong>Ejemplo:</strong> un estudiante puede ver un video de tarea, pero solo el profesor puede subir una versión corregida o reemplazar el archivo original.</p>
            `
        },
        b: {
            titulo: 'Definiciones de Administración de Medios',
            subtitulo: 'Conceptos necesarios para gestionar archivos',
            contenido: `
                <h3>Biblioteca de medios</h3>
                <p>Es el espacio central donde se almacenan, clasifican y recuperan todos los recursos digitales de una institución o proyecto. Su valor radica en que convierte un conjunto disperso de archivos en un sistema ordenado y reutilizable.</p>
                <p><strong>Ejemplo:</strong> una escuela puede tener una biblioteca con videos, audios, imágenes y documentos para todas las asignaturas.</p>
                <h3>Metadatos</h3>
                <p>Son los datos descriptivos que ayudan a identificar y contextualizar un recurso: autor, fecha, tema, formato, palabras clave o nivel educativo. Sin ellos, un archivo puede ser difícil de encontrar o entender.</p>
                <p><strong>Ejemplo:</strong> una imagen puede etiquetarse como “biología”, “grado 6”, “PNG”, “profesor López” y “recurso de apoyo”.</p>
                <h3>Transformación</h3>
                <p>Consiste en adaptar un medio a un uso determinado, como cambiar su tamaño, duración, calidad o formato. Esta etapa es importante porque no todos los recursos sirven igual para una presentación, una plataforma o un dispositivo móvil.</p>
                <p><strong>Ejemplo:</strong> un video largo puede recortarse y comprimirarse para publicarse en una clase virtual sin perder claridad.</p>
                <h3>Distribución</h3>
                <p>Es la fase en la que el contenido llega al usuario final en el formato y canal adecuados. Una buena distribución garantiza que el recurso sea accesible, útil y compatible con el entorno donde se va a utilizar.</p>
                <p><strong>Ejemplo:</strong> un PDF puede compartirse por plataforma educativa, mientras un audio puede enviarse por una app de mensajería para repasar en casa.</p>
            `
        },
        x: {
            titulo: 'Tipos de Medios Digitales',
            subtitulo: 'Cuáles son los formatos más comunes en educación',
            contenido: `
                <h3>Imágenes</h3>
                <p>Las imágenes son útiles para ilustrar conceptos, mostrar procesos o captar la atención del estudiante. Su ventaja es que comunican información visual rápida, aunque deben usarse con claridad y buena resolución.</p>
                <p><strong>Ejemplo:</strong> una foto del sistema solar o un diagrama del cuerpo humano puede acompañar una explicación en clase.</p>
                <h3>Videos</h3>
                <p>Los videos combinan imagen, movimiento y sonido, lo que los hace ideales para explicar fenómenos complejos o demostrar procedimientos paso a paso. Además, permiten reforzar la comprensión a través de ejemplos visuales.</p>
                <p><strong>Ejemplo:</strong> un video de un experimento de química puede mostrar el proceso completo en pocos minutos.</p>
                <h3>Audio</h3>
                <p>El audio es muy valioso cuando el contenido necesita narración, explicación oral o ejercicios de escucha. También sirve para estudiantes que aprenden mejor con voz y ritmo, o para quienes requieren acceso flexible desde un móvil.</p>
                <p><strong>Ejemplo:</strong> un podcast corto sobre la historia de la independencia puede usarse como lectura complementaria.</p>
                <h3>Documentos y presentaciones</h3>
                <p>Los documentos, PDFs y presentaciones organizan información más extensa y estructurada. Son ideales para guías, resúmenes, tareas, rúbricas y esquemas de apoyo al aprendizaje.</p>
                <p><strong>Ejemplo:</strong> una presentación de 8 diapositivas sobre el ciclo del agua ayuda a repasar el tema antes de una evaluación.</p>
            `
        },
        y: {
            titulo: 'Protocolos de Gestión de Medios',
            subtitulo: 'Normas para mantener recursos ordenados y seguros',
            contenido: `
                <h3>Nomenclatura consistente</h3>
                <p>Asignar nombres descriptivos y uniformes a cada archivo evita confusiones y facilita la búsqueda. Un buen sistema de denominación debe incluir tema, curso y fecha cuando sea pertinente.</p>
                <p><strong>Ejemplo:</strong> en lugar de “foto1.jpg”, usar “biologia_grado6_celula_2026.jpg”.</p>
                <h3>Respaldos y versionado</h3>
                <p>Guardar copias de seguridad y mantener versiones controladas protege el trabajo frente a errores, borrados accidentales o cambios no deseados. Esto es fundamental en proyectos que se actualizan con frecuencia.</p>
                <p><strong>Ejemplo:</strong> una presentación puede guardarse como “versión1”, “versión2” y “versión_final” para comparar cambios.</p>
                <h3>Compresión y optimización</h3>
                <p>La compresión reduce el peso de los archivos sin afectar demasiado la calidad útil para la tarea. Esto mejora el tiempo de carga, el almacenamiento y la compatibilidad en distintas plataformas.</p>
                <p><strong>Ejemplo:</strong> un video educativo puede comprimirse para subirlo a una plataforma virtual sin que se demore demasiado en abrirse.</p>
                <h3>Licencias, créditos y uso responsable</h3>
                <p>Respetar permisos de uso, citar autores y verificar la licencia de cada recurso es una práctica ética y legal. También ayuda a construir un banco de medios confiable y sostenible.</p>
                <p><strong>Ejemplo:</strong> si se usa una imagen de un sitio externo, se debe indicar la fuente y comprobar que permita su reproducción en el contexto educativo.</p>
            `
        }
    },
    interactividad: {
        a: {
            titulo: 'Características de la Interactividad',
            subtitulo: 'Cinco rasgos que hacen significativo el aprendizaje activo',
            contenido: `
                <h3>Participación activa del usuario</h3>
                <p>El estudiante no solo recibe información, sino que interactúa con actividades, respuestas y decisiones.</p>
                <p><strong>Ejemplo educativo:</strong> Resolver un problema en una simulación de física donde se ajustan parámetros y se observa el resultado.</p>
                <p><strong>Definición:</strong> Implicación directa del usuario en el aprendizaje mediante acciones concretas.</p>

                <h3>Retroalimentación inmediata</h3>
                <p>El sistema responde al instante a cada acción para confirmar, corregir o guiar.</p>
                <p><strong>Ejemplo educativo:</strong> Mostrar "Correcto" o "Intenta de nuevo" tras responder una pregunta.</p>
                <p><strong>Definición:</strong> Información entregada sin demora tras una interacción.</p>

                <h3>Control del aprendizaje</h3>
                <p>El usuario decide cuándo avanzar, repetir o profundizar en un tema.</p>
                <p><strong>Ejemplo educativo:</strong> Elegir repetir una lección antes de pasar a la siguiente unidad.</p>
                <p><strong>Definición:</strong> Capacidad del alumno para gestionar su ritmo y ruta de estudio.</p>

                <h3>Toma de decisiones</h3>
                <p>Se presentan opciones que afectan el desarrollo de la actividad o el resultado final.</p>
                <p><strong>Ejemplo educativo:</strong> Seleccionar la estrategia correcta en un juego de lógica para avanzar.</p>
                <p><strong>Definición:</strong> Elegir entre alternativas que llevan a diferentes consecuencias.</p>

                <h3>Personalización de la experiencia</h3>
                <p>El software adapta contenido, dificultad o ayudas según el usuario.</p>
                <p><strong>Ejemplo educativo:</strong> Ajustar ejercicios de matemáticas al nivel de aciertos del alumno.</p>
                <p><strong>Definición:</strong> Adaptación del entorno de aprendizaje a necesidades individuales.</p>
            `
        },
        b: {
            titulo: 'Definiciones de Interactividad',
            subtitulo: 'Conceptos clave para comprender su impacto educativo',
            contenido: `
                <h3>¿Qué es la interactividad?</h3>
                <p>Es la capacidad de un sistema para responder a las acciones del usuario con resultados visibles y significativos.</p>

                <h3>Importancia en software educativo</h3>
                <p>Convierte el aprendizaje en una experiencia activa, mantiene la atención y facilita comprender mediante práctica directa.</p>

                <h3>Beneficios para el aprendizaje</h3>
                <ul>
                    <li><strong>Mayor motivación:</strong> El usuario se siente protagonista.</li>
                    <li><strong>Mejor retención:</strong> La interacción refuerza la memoria.</li>
                    <li><strong>Aprendizaje significativo:</strong> Se conectan conceptos con acciones reales.</li>
                </ul>

                <h3>Relación con el pensamiento computacional</h3>
                <p>Fomenta el análisis, la resolución de problemas y la creación de soluciones, que son pilares del pensamiento computacional.</p>

                <h3>Tipos</h3>
                <ul>
                    <li><strong>Selectiva:</strong> Elegir opciones de un conjunto.</li>
                    <li><strong>Transformativa:</strong> Cambiar datos o resultados.</li>
                    <li><strong>Constructiva:</strong> Crear contenido o soluciones propias.</li>
                    <li><strong>Adaptativa:</strong> Ajustar el contenido según el progreso.</li>
                </ul>
            `
        },
        x: {
            titulo: 'Tipos de Interactividad',
            subtitulo: 'Cuatro maneras de conectar al estudiante con el contenido',
            contenido: `
                <h3>Interactividad selectiva</h3>
                <p>El usuario elige entre opciones predefinidas para avanzar.</p>
                <p><strong>Ejemplo:</strong> Seleccionar la categoría correcta en un cuestionario.</p>
                <p><strong>Aplicación educativa:</strong> Menús de rutas de aprendizaje y ejercicios de respuesta múltiple.</p>

                <h3>Interactividad transformativa</h3>
                <p>Las acciones del usuario modifican el contenido o el estado del sistema.</p>
                <p><strong>Ejemplo:</strong> Ajustar la velocidad en una simulación y ver el nuevo comportamiento.</p>
                <p><strong>Aplicación educativa:</strong> Simuladores científicos y laboratorios virtuales.</p>

                <h3>Interactividad constructiva</h3>
                <p>El usuario construye objetos, ideas o soluciones con herramientas del sistema.</p>
                <p><strong>Ejemplo:</strong> Armar un algoritmo paso a paso.</p>
                <p><strong>Aplicación educativa:</strong> Actividades de programación y proyectos creativos.</p>

                <h3>Interactividad adaptativa</h3>
                <p>El entorno se ajusta según el progreso, ritmo y resultados del usuario.</p>
                <p><strong>Ejemplo:</strong> Ofrecer ejercicios más sencillos tras varios errores.</p>
                <p><strong>Aplicación educativa:</strong> Plataformas personalizadas de aprendizaje.</p>
            `
        },
        y: {
            titulo: 'Protocolos de Interactividad',
            subtitulo: 'Cómo debe funcionar la interacción para ser efectiva',
            contenido: `
                <h3>Protocolo de respuesta inmediata</h3>
                <p><strong>Objetivo:</strong> Mantener la atención y confirmar que la acción fue recibida.</p>
                <p><strong>Funcionamiento:</strong> Cada acción genera una respuesta instantánea, como un mensaje o animación.</p>
                <p><strong>Ejemplo:</strong> Un botón que muestra "¡Correcto!" al seleccionar la respuesta adecuada.</p>

                <h3>Protocolo de retroalimentación</h3>
                <p><strong>Objetivo:</strong> Informar al usuario sobre su desempeño y cómo mejorar.</p>
                <p><strong>Funcionamiento:</strong> El sistema explica resultados y sugiere acciones siguientes.</p>
                <p><strong>Ejemplo:</strong> Una notificación que describe por qué una respuesta fue incorrecta.</p>

                <h3>Protocolo de validación de actividades</h3>
                <p><strong>Objetivo:</strong> Confirmar que una actividad cumple los criterios antes de avanzar.</p>
                <p><strong>Funcionamiento:</strong> Verifica respuestas, formatos y condiciones antes de permitir la siguiente etapa.</p>
                <p><strong>Ejemplo:</strong> Validar que una ecuación esté completa y bien escrita antes de continuar.</p>

                <h3>Protocolo de seguimiento del progreso</h3>
                <p><strong>Objetivo:</strong> Registrar y mostrar el avance del estudiante.</p>
                <p><strong>Funcionamiento:</strong> El software guarda resultados, lecciones completadas y estadísticas.</p>
                <p><strong>Ejemplo:</strong> Una barra de progreso que indica cuántas lecciones quedan por completar.</p>
            `
        }
    }
};

// Sistema de Sopa de Letras Global
const sopaGame = {
    PALABRAS: ["TRILOGIA", "FUNCIONAL", "NAVEGACION", "INTERACTIVIDAD", "ADMINISTRACION", "MEDIOS", "COMPONENTES", "CARACTERISTICA", "INTERFAZ", "CONTENIDOS"],
    TAMAÑO: 14,
    tablero: [],
    palabrasEncontradas: [],
    seleccion: [],
    arrastrando: false,
    celdaInicio: null,
    
    inicializar: function() {
        this.tablero = Array(this.TAMAÑO).fill(null).map(() => Array(this.TAMAÑO).fill(''));
        this.palabrasEncontradas = [];
        this.seleccion = [];
        const msgEl = document.getElementById('sopaMessage');
        if(msgEl) msgEl.textContent = '';
        
        const direcciones = [[0,1], [1,0], [1,1], [1,-1], [0,-1], [-1,0], [-1,-1], [-1,1]];
        
        this.PALABRAS.forEach(palabra => {
            let colocada = false;
            let intentos = 0;
            
            while (!colocada && intentos < 500) {
                const fila = Math.floor(Math.random() * this.TAMAÑO);
                const col = Math.floor(Math.random() * this.TAMAÑO);
                const dir = direcciones[Math.floor(Math.random() * 8)];
                
                if (this.puedeColocar(palabra, fila, col, dir)) {
                    this.colocarPalabra(palabra, fila, col, dir);
                    colocada = true;
                }
                intentos++;
            }
        });
        
        // Llenar celdas vacías
        for(let i = 0; i < this.TAMAÑO; i++) {
            for(let j = 0; j < this.TAMAÑO; j++) {
                if(!this.tablero[i][j]) {
                    this.tablero[i][j] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
                }
            }
        }
        
        this.renderizarTablero();
        this.renderizarPalabras();
    },
    
    puedeColocar: function(palabra, fila, col, dir) {
        for(let i = 0; i < palabra.length; i++) {
            const f = fila + i * dir[0];
            const c = col + i * dir[1];
            if(f < 0 || f >= this.TAMAÑO || c < 0 || c >= this.TAMAÑO) return false;
            if(this.tablero[f][c] && this.tablero[f][c] !== palabra[i]) return false;
        }
        return true;
    },
    
    colocarPalabra: function(palabra, fila, col, dir) {
        for(let i = 0; i < palabra.length; i++) {
            this.tablero[fila + i * dir[0]][col + i * dir[1]] = palabra[i];
        }
    },
    
    renderizarTablero: function() {
        const board = document.getElementById('sopaBoard');
        if (!board) return;
        board.innerHTML = '';
        
        for(let i = 0; i < this.TAMAÑO; i++) {
            for(let j = 0; j < this.TAMAÑO; j++) {
                const celda = document.createElement('div');
                celda.className = 'sopa-cell';
                celda.textContent = this.tablero[i][j];
                celda.dataset.fila = i;
                celda.dataset.col = j;
                
                celda.addEventListener('mousedown', (e) => this.iniciarSeleccion(e));
                celda.addEventListener('mouseenter', (e) => this.extenderSeleccion(e));
                celda.addEventListener('touchstart', (e) => this.iniciarToque(e), {passive: false});
                celda.addEventListener('touchmove', (e) => this.moverToque(e), {passive: false});
                
                board.appendChild(celda);
            }
        }
        
        document.addEventListener('mouseup', () => this.finalizarSeleccion());
        document.addEventListener('touchend', () => this.finalizarSeleccion());
    },
    
    renderizarPalabras: function() {
        const lista = document.getElementById('sopaWordList');
        if (!lista) return;
        lista.innerHTML = '';
        
        this.PALABRAS.forEach(palabra => {
            const li = document.createElement('li');
            li.id = 'palabra-' + palabra;
            li.textContent = palabra;
            lista.appendChild(li);
        });
    },
    
    iniciarSeleccion: function(e) {
        if(e.button !== 0) return;
        this.arrastrando = true;
        const fila = parseInt(e.target.dataset.fila);
        const col = parseInt(e.target.dataset.col);
        this.celdaInicio = {fila, col};
        this.limpiarSeleccion();
        this.seleccionarCelda(fila, col);
    },
    
    extenderSeleccion: function(e) {
        if(!this.arrastrando || !this.celdaInicio) return;
        const fila = parseInt(e.target.dataset.fila);
        const col = parseInt(e.target.dataset.col);
        this.calcularCamino(this.celdaInicio, {fila, col});
    },
    
    iniciarToque: function(e) {
        e.preventDefault();
        const toque = e.touches[0];
        const celda = document.elementFromPoint(toque.clientX, toque.clientY);
        if(celda?.classList.contains('sopa-cell')) {
            this.arrastrando = true;
            const fila = parseInt(celda.dataset.fila);
            const col = parseInt(celda.dataset.col);
            this.celdaInicio = {fila, col};
            this.limpiarSeleccion();
            this.seleccionarCelda(fila, col);
        }
    },
    
    moverToque: function(e) {
        e.preventDefault();
        if(!this.arrastrando) return;
        const toque = e.touches[0];
        const celda = document.elementFromPoint(toque.clientX, toque.clientY);
        if(celda?.classList.contains('sopa-cell')) {
            const fila = parseInt(celda.dataset.fila);
            const col = parseInt(celda.dataset.col);
            this.calcularCamino(this.celdaInicio, {fila, col});
        }
    },
    
    finalizarSeleccion: function() {
        if(!this.arrastrando) return;
        this.arrastrando = false;
        this.verificarPalabra();
    },
    
    calcularCamino: function(inicio, fin) {
        this.limpiarSeleccion();
        this.seleccion = [];
        
        const dFila = fin.fila - inicio.fila;
        const dCol = fin.col - inicio.col;
        const pasos = Math.max(Math.abs(dFila), Math.abs(dCol));
        
        if(pasos === 0) {
            this.seleccionarCelda(inicio.fila, inicio.col);
            return;
        }
        
        if(Math.abs(dFila) !== Math.abs(dCol) && dFila !== 0 && dCol !== 0) return;
        
        const stepFila = dFila / pasos;
        const stepCol = dCol / pasos;
        
        for(let i = 0; i <= pasos; i++) {
            const f = Math.round(inicio.fila + i * stepFila);
            const c = Math.round(inicio.col + i * stepCol);
            this.seleccionarCelda(f, c);
        }
    },
    
    seleccionarCelda: function(fila, col) {
        const celda = document.querySelector(`.sopa-cell[data-fila="${fila}"][data-col="${col}"]`);
        if(celda && !celda.classList.contains('selected')) {
            celda.classList.add('selected');
            this.seleccion.push({fila, col, letra: this.tablero[fila][col]});
        }
    },
    
    limpiarSeleccion: function() {
        document.querySelectorAll('.sopa-cell.selected').forEach(c => c.classList.remove('selected'));
        this.seleccion = [];
    },
    
    verificarPalabra: function() {
        if(this.seleccion.length < 2) {
            this.limpiarSeleccion();
            return;
        }
        
        const palabra = this.seleccion.map(c => c.letra).join('');
        const palabraInvertida = palabra.split('').reverse().join('');
        const encontrada = this.PALABRAS.find(p => p === palabra || p === palabraInvertida);
        
        if(encontrada && !this.palabrasEncontradas.includes(encontrada)) {
            this.palabrasEncontradas.push(encontrada);
            const wordEl = document.getElementById('palabra-' + encontrada);
            if(wordEl) wordEl.classList.add('found');
            
            this.seleccion.forEach(({fila, col}) => {
                const celda = document.querySelector(`.sopa-cell[data-fila="${fila}"][data-col="${col}"]`);
                if(celda) {
                    celda.classList.remove('selected');
                    celda.classList.add('found');
                }
            });
            
            if(this.palabrasEncontradas.length === this.PALABRAS.length) {
                const msgEl = document.getElementById('sopaMessage');
                if(msgEl) msgEl.textContent = '¡🎉 ¡Ganaste! Dominas la Trilogía Funcional 🎉';
            }
        } else {
            this.limpiarSeleccion();
        }
    }
};

const generalGames = {
    trilogia_funcional: {
        title: 'Sopa de Letras: Trilogía Funcional',
        description: 'Encuentra los 10 conceptos clave',
        type: 'sopa-letras',
        htmlContent: `
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                
                .sopa-game {
                    width: 100%;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 12px;
                    padding: 12px;
                    font-family: 'Inter', 'Arial', sans-serif;
                }
                
                .sopa-header {
                    text-align: center;
                    color: #00d4ff;
                }
                
                .sopa-header h2 {
                    font-size: 1.1em;
                    margin: 0 0 4px 0;
                }
                
                .sopa-header p {
                    font-size: 0.85em;
                    color: #a0d8e8;
                    margin: 0;
                }
                
                .sopa-content {
                    display: flex;
                    gap: 15px;
                    justify-content: center;
                    width: 100%;
                    flex-wrap: wrap;
                }
                
                .sopa-board {
                    display: grid;
                    grid-template-columns: repeat(14, 1fr);
                    grid-gap: 2px;
                    padding: 8px;
                    background: linear-gradient(135deg, #071a2d 0%, #0d2742 100%);
                    border: 2px solid #00d4ff;
                    border-radius: 6px;
                    box-shadow: 0 0 15px rgba(0, 212, 255, 0.3);
                    width: fit-content;
                    justify-self: center;
                }
                
                .sopa-cell {
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    font-size: 12px;
                    color: #00d4ff;
                    background: #0a1420;
                    border: 1px solid #1a3a4a;
                    cursor: pointer;
                    user-select: none;
                    transition: all 0.15s ease;
                }
                
                .sopa-cell:hover {
                    background: #1a3a4a;
                    box-shadow: inset 0 0 4px rgba(0, 212, 255, 0.4);
                }
                
                .sopa-cell.selected {
                    background: #00b4e3;
                    color: #0a1420;
                    border-color: #00d4ff;
                }
                
                .sopa-cell.found {
                    background: linear-gradient(135deg, #00d4ff, #00b4e3);
                    color: #0a1420;
                    border-color: #00e1ff;
                    box-shadow: 0 0 8px rgba(0, 212, 255, 0.6);
                }
                
                .sopa-sidebar {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    min-width: 160px;
                }
                
                .sopa-words {
                    background: rgba(0, 212, 255, 0.08);
                    border: 1px solid rgba(0, 212, 255, 0.3);
                    border-radius: 6px;
                    padding: 10px;
                }
                
                .sopa-words h3 {
                    font-size: 0.9em;
                    color: #00d4ff;
                    margin: 0 0 8px 0;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }
                
                .sopa-words ul {
                    list-style: none;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }
                
                .sopa-words li {
                    font-size: 11px;
                    color: #d9f7ff;
                    padding: 4px 6px;
                    border-radius: 3px;
                    transition: all 0.3s ease;
                    background: rgba(13, 39, 66, 0.5);
                }
                
                .sopa-words li.found {
                    text-decoration: line-through;
                    color: #00e1ff;
                    background: rgba(0, 212, 255, 0.15);
                }
                
                .sopa-controls {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    width: 100%;
                }
                
                .sopa-restart {
                    padding: 8px 16px;
                    font-size: 12px;
                    background: linear-gradient(135deg, #00d4ff, #00b4e3);
                    color: #0a1420;
                    border: none;
                    border-radius: 4px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }
                
                .sopa-restart:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(0, 212, 255, 0.4);
                }
                
                .sopa-restart:active {
                    transform: translateY(0);
                }
                
                .sopa-message {
                    font-size: 0.9em;
                    color: #00e1ff;
                    font-weight: bold;
                    text-align: center;
                    min-height: 20px;
                    animation: fadeIn 0.5s ease;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                @media (max-width: 600px) {
                    .sopa-content {
                        flex-direction: column;
                    }
                    
                    .sopa-cell {
                        width: 20px;
                        height: 20px;
                        font-size: 10px;
                    }
                }
            </style>
            
            <div class="sopa-game">
                <div class="sopa-header">
                    <h2>🎮 Sopa de Letras</h2>
                    <p>Trilogía Funcional del Software Educativo</p>
                </div>
                
                <div class="sopa-content">
                    <div class="sopa-board" id="sopaBoard"></div>
                    
                    <div class="sopa-sidebar">
                        <div class="sopa-words">
                            <h3>Palabras</h3>
                            <ul id="sopaWordList"></ul>
                        </div>
                        
                        <div class="sopa-controls">
                            <button class="sopa-restart" onclick="sopaGame.inicializar()">↻ Reiniciar</button>
                            <div class="sopa-message" id="sopaMessage"></div>
                        </div>
                    </div>
                </div>
            </div>
            
            <script>
                window.sopaGame = {
                    PALABRAS: ["TRILOGIA", "FUNCIONAL", "NAVEGACION", "INTERACTIVIDAD", "ADMINISTRACION", "MEDIOS", "COMPONENTES", "CARACTERISTICA", "INTERFAZ", "CONTENIDOS"],
                    TAMAÑO: 14,
                    tablero: [],
                    palabrasEncontradas: [],
                    seleccion: [],
                    arrastrando: false,
                    celdaInicio: null,
                    
                    inicializar() {
                        this.tablero = Array(this.TAMAÑO).fill(null).map(() => Array(this.TAMAÑO).fill(''));
                        this.palabrasEncontradas = [];
                        this.seleccion = [];
                        document.getElementById('sopaMessage').textContent = '';
                        
                        const direcciones = [[0,1], [1,0], [1,1], [1,-1], [0,-1], [-1,0], [-1,-1], [-1,1]];
                        
                        this.PALABRAS.forEach(palabra => {
                            let colocada = false;
                            let intentos = 0;
                            
                            while (!colocada && intentos < 500) {
                                const fila = Math.floor(Math.random() * this.TAMAÑO);
                                const col = Math.floor(Math.random() * this.TAMAÑO);
                                const dir = direcciones[Math.floor(Math.random() * 8)];
                                
                                if (this.puedeColocar(palabra, fila, col, dir)) {
                                    this.colocarPalabra(palabra, fila, col, dir);
                                    colocada = true;
                                }
                                intentos++;
                            }
                        });
                        
                        // Llenar celdas vacías
                        for(let i = 0; i < this.TAMAÑO; i++) {
                            for(let j = 0; j < this.TAMAÑO; j++) {
                                if(!this.tablero[i][j]) {
                                    this.tablero[i][j] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
                                }
                            }
                        }
                        
                        this.renderizarTablero();
                        this.renderizarPalabras();
                    },
                    
                    puedeColocar(palabra, fila, col, [dFila, dCol]) {
                        for(let i = 0; i < palabra.length; i++) {
                            const f = fila + i * dFila;
                            const c = col + i * dCol;
                            if(f < 0 || f >= this.TAMAÑO || c < 0 || c >= this.TAMAÑO) return false;
                            if(this.tablero[f][c] && this.tablero[f][c] !== palabra[i]) return false;
                        }
                        return true;
                    },
                    
                    colocarPalabra(palabra, fila, col, [dFila, dCol]) {
                        for(let i = 0; i < palabra.length; i++) {
                            this.tablero[fila + i * dFila][col + i * dCol] = palabra[i];
                        }
                    },
                    
                    renderizarTablero() {
                        const board = document.getElementById('sopaBoard');
                        board.innerHTML = '';
                        
                        for(let i = 0; i < this.TAMAÑO; i++) {
                            for(let j = 0; j < this.TAMAÑO; j++) {
                                const celda = document.createElement('div');
                                celda.className = 'sopa-cell';
                                celda.textContent = this.tablero[i][j];
                                celda.dataset.fila = i;
                                celda.dataset.col = j;
                                
                                celda.addEventListener('mousedown', (e) => this.iniciarSeleccion(e));
                                celda.addEventListener('mouseenter', (e) => this.extenderSeleccion(e));
                                celda.addEventListener('touchstart', (e) => this.iniciarToque(e), {passive: false});
                                celda.addEventListener('touchmove', (e) => this.moverToque(e), {passive: false});
                                
                                board.appendChild(celda);
                            }
                        }
                        
                        document.addEventListener('mouseup', () => this.finalizarSeleccion());
                        document.addEventListener('touchend', () => this.finalizarSeleccion());
                    },
                    
                    renderizarPalabras() {
                        const lista = document.getElementById('sopaWordList');
                        lista.innerHTML = '';
                        
                        this.PALABRAS.forEach(palabra => {
                            const li = document.createElement('li');
                            li.id = 'palabra-' + palabra;
                            li.textContent = palabra;
                            lista.appendChild(li);
                        });
                    },
                    
                    iniciarSeleccion(e) {
                        if(e.button !== 0) return;
                        this.arrastrando = true;
                        const fila = parseInt(e.target.dataset.fila);
                        const col = parseInt(e.target.dataset.col);
                        this.celdaInicio = {fila, col};
                        this.limpiarSeleccion();
                        this.seleccionarCelda(fila, col);
                    },
                    
                    extenderSeleccion(e) {
                        if(!this.arrastrando || !this.celdaInicio) return;
                        const fila = parseInt(e.target.dataset.fila);
                        const col = parseInt(e.target.dataset.col);
                        this.calcularCamino(this.celdaInicio, {fila, col});
                    },
                    
                    iniciarToque(e) {
                        e.preventDefault();
                        const toque = e.touches[0];
                        const celda = document.elementFromPoint(toque.clientX, toque.clientY);
                        if(celda?.classList.contains('sopa-cell')) {
                            this.arrastrando = true;
                            const fila = parseInt(celda.dataset.fila);
                            const col = parseInt(celda.dataset.col);
                            this.celdaInicio = {fila, col};
                            this.limpiarSeleccion();
                            this.seleccionarCelda(fila, col);
                        }
                    },
                    
                    moverToque(e) {
                        e.preventDefault();
                        if(!this.arrastrando) return;
                        const toque = e.touches[0];
                        const celda = document.elementFromPoint(toque.clientX, toque.clientY);
                        if(celda?.classList.contains('sopa-cell')) {
                            const fila = parseInt(celda.dataset.fila);
                            const col = parseInt(celda.dataset.col);
                            this.calcularCamino(this.celdaInicio, {fila, col});
                        }
                    },
                    
                    finalizarSeleccion() {
                        if(!this.arrastrando) return;
                        this.arrastrando = false;
                        this.verificarPalabra();
                    },
                    
                    calcularCamino(inicio, fin) {
                        this.limpiarSeleccion();
                        this.seleccion = [];
                        
                        const dFila = fin.fila - inicio.fila;
                        const dCol = fin.col - inicio.col;
                        const pasos = Math.max(Math.abs(dFila), Math.abs(dCol));
                        
                        if(pasos === 0) {
                            this.seleccionarCelda(inicio.fila, inicio.col);
                            return;
                        }
                        
                        if(Math.abs(dFila) !== Math.abs(dCol) && dFila !== 0 && dCol !== 0) return;
                        
                        const stepFila = dFila / pasos;
                        const stepCol = dCol / pasos;
                        
                        for(let i = 0; i <= pasos; i++) {
                            const f = Math.round(inicio.fila + i * stepFila);
                            const c = Math.round(inicio.col + i * stepCol);
                            this.seleccionarCelda(f, c);
                        }
                    },
                    
                    seleccionarCelda(fila, col) {
                        const celda = document.querySelector(\`.sopa-cell[data-fila="\${fila}"][data-col="\${col}"]\`);
                        if(celda && !celda.classList.contains('selected')) {
                            celda.classList.add('selected');
                            this.seleccion.push({fila, col, letra: this.tablero[fila][col]});
                        }
                    },
                    
                    limpiarSeleccion() {
                        document.querySelectorAll('.sopa-cell.selected').forEach(c => c.classList.remove('selected'));
                        this.seleccion = [];
                    },
                    
                    verificarPalabra() {
                        if(this.seleccion.length < 2) {
                            this.limpiarSeleccion();
                            return;
                        }
                        
                        const palabra = this.seleccion.map(c => c.letra).join('');
                        const palabraInvertida = palabra.split('').reverse().join('');
                        const encontrada = this.PALABRAS.find(p => p === palabra || p === palabraInvertida);
                        
                        if(encontrada && !this.palabrasEncontradas.includes(encontrada)) {
                            this.palabrasEncontradas.push(encontrada);
                            document.getElementById('palabra-' + encontrada).classList.add('found');
                            
                            this.seleccion.forEach(({fila, col}) => {
                                const celda = document.querySelector(\`.sopa-cell[data-fila="\${fila}"][data-col="\${col}"]\`);
                                if(celda) {
                                    celda.classList.remove('selected');
                                    celda.classList.add('found');
                                }
                            });
                            
                            if(this.palabrasEncontradas.length === this.PALABRAS.length) {
                                document.getElementById('sopaMessage').textContent = '¡🎉 ¡Ganaste! Dominas la Trilogía Funcional 🎉';
                            }
                        } else {
                            this.limpiarSeleccion();
                        }
                    }
                };
                
                document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', () => window.sopaGame.inicializar()) : window.sopaGame.inicializar();
            </script>
        `
    },
    navegacion: {
        title: 'Ruta del Navegador',
        description: 'Controla el navegador y reúne fragmentos de ruta respondiendo preguntas.',
        type: 'culebrita-navegador',
        htmlContent: `
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                
                .nav-game-wrapper {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    min-height: 500px;
                    display: flex;
                    flex-direction: column;
                    z-index: 50;
                }
                
                #navGameCanvas {
                    flex: 1;
                    width: 100%;
                    min-height: 400px;
                    cursor: crosshair;
                    background: linear-gradient(135deg, rgba(2, 18, 37, 0.95), rgba(4, 41, 73, 0.95));
                    display: block;
                }
                
                .nav-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(7, 26, 45, 0.98);
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    z-index: 100;
                    text-align: center;
                    padding: 40px;
                    box-sizing: border-box;
                    border-radius: 12px;
                }
                
                .nav-overlay h2 {
                    color: #00d4ff;
                    font-size: 1.8em;
                    margin-bottom: 15px;
                    text-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
                }
                
                .nav-overlay p {
                    color: #c0dbff;
                    font-size: 0.95em;
                    max-width: 500px;
                    margin-bottom: 20px;
                    line-height: 1.6;
                    text-align: left;
                }
                
                .nav-btn {
                    background: linear-gradient(135deg, #00acc1 0%, #00838f 100%);
                    color: #fff;
                    border: none;
                    padding: 12px 28px;
                    font-size: 0.95em;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-weight: 600;
                    margin: 6px;
                    z-index: 105;
                    position: relative;
                }
                
                .nav-btn:hover {
                    background: linear-gradient(135deg, #00838f 0%, #005f6b 100%);
                    transform: translateY(-2px);
                }
                
                .nav-modal-backdrop {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.7);
                    z-index: 98;
                    display: none;
                }
                
                .nav-modal-backdrop.show {
                    display: block;
                }
                
                .nav-modal {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: linear-gradient(135deg, #071a2d 0%, #0d2742 100%);
                    padding: 40px;
                    border-radius: 16px;
                    border: 2px solid rgba(0, 200, 255, 0.3);
                    max-width: 90%;
                    width: 400px;
                    z-index: 99;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
                    display: none;
                    max-height: 80vh;
                    overflow-y: auto;
                }
                
                .nav-modal.show {
                    display: block;
                    animation: popIn 0.3s ease-out;
                }
                
                .nav-modal h3 {
                    color: #00d4ff;
                    margin-bottom: 15px;
                    font-size: 1.3em;
                }
                
                .nav-modal p {
                    color: #d9f7ff;
                    margin-bottom: 20px;
                    line-height: 1.6;
                }
                
                @keyframes popIn {
                    0% { 
                        transform: translate(-50%, -50%) scale(0.8);
                        opacity: 0;
                    }
                    100% { 
                        transform: translate(-50%, -50%) scale(1);
                        opacity: 1;
                    }
                }
                
                .nav-hud {
                    position: absolute;
                    top: 15px;
                    left: 15px;
                    font-size: 0.9em;
                    font-weight: bold;
                    color: #00d4ff;
                    background: rgba(7, 26, 45, 0.9);
                    padding: 8px 16px;
                    border-radius: 8px;
                    border: 1px solid rgba(0, 200, 255, 0.3);
                    z-index: 50;
                    display: none;
                }
                
                .nav-hud.show {
                    display: block;
                }
                
                .nav-hud span {
                    color: #00e1ff;
                    font-size: 1.2em;
                    font-weight: bold;
                }
                
                .hidden { display: none !important; }
            </style>
            
            <div class="nav-game-wrapper">
                <canvas id="navGameCanvas"></canvas>
                <div class="nav-hud" id="navHud">Fragmentos: <span id="navScore">0/10</span></div>
                
                <div class="nav-overlay" id="navStartOverlay">
                    <h2>🧭 Ruta del Navegador</h2>
                    <p><strong>Objetivo:</strong> Mueve el mouse para controlar el navegador. Recolecta fragmentos de ruta respondiendo correctamente 10 preguntas sobre navegación digital.</p>
                    <p><strong>💡 Cómo jugar:</strong> Mueve el mouse • Colecciona fragmentos • Responde Verdadero o Falso • Acierta 10 para completar</p>
                    <button class="nav-btn" onclick="navGame.startGame()">▶️ Comenzar Ruta</button>
                </div>
                
                <div class="nav-modal-backdrop" id="navQuestionBackdrop"></div>
                <div class="nav-modal" id="navQuestionModal">
                    <h3>❓ Pregunta</h3>
                    <p id="navQuestionText"></p>
                    <button class="nav-btn" onclick="navGame.checkAnswer(true)" style="background: linear-gradient(135deg, #00d4ff 0%, #00a0b0 100%); color: #071a2d;">✓ Verdadero</button>
                    <button class="nav-btn" onclick="navGame.checkAnswer(false)" style="background: linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%);">✗ Falso</button>
                </div>
                
                <div class="nav-overlay" id="navEndOverlay">
                    <h2 id="navEndTitle"></h2>
                    <p id="navEndMessage"></p>
                    <button class="nav-btn" onclick="navGame.resetGame()">🔄 Jugar de Nuevo</button>
                </div>
            </div>
            
            <script>
                window.navGame = {
                    canvas: null,
                    ctx: null,
                    isPlaying: false,
                    score: 0,
                    currentQuestionIndex: 0,
                    animationId: null,
                    headX: 0,
                    headY: 0,
                    mouseX: 0,
                    mouseY: 0,
                    history: [],
                    spacing: 8,
                    segmentsCount: 4,
                    speed: 3,
                    foodX: 0,
                    foodY: 0,
                    foodRadius: 10,
                    lastCollisionTime: 0,
                    
                    questions: [
                        { q: "La navegación lineal permite avanzar paso a paso siguiendo un orden específico.", a: true },
                        { q: "La navegación no lineal obliga a seguir siempre una secuencia predefinida.", a: false },
                        { q: "La navegación mixta combina orden lineal con libertad de recorrido no lineal.", a: true },
                        { q: "La navegación jerárquica organiza la información en diferentes niveles o categorías.", a: true },
                        { q: "Las etiquetas claras y descriptivas siempre confunden al usuario.", a: false },
                        { q: "El indicador de ubicación ayuda al usuario a saber dónde está dentro del sitio.", a: true },
                        { q: "La navegación en red permite conectar varias secciones mediante múltiples enlaces.", a: true },
                        { q: "El botón de retroceso no es necesario en un recurso digital moderno.", a: false },
                        { q: "El mapa del sitio muestra la estructura general y jerarquía del contenido.", a: true },
                        { q: "Una buena navegación facilita encontrar información y mejora la experiencia del usuario.", a: true }
                    ],
                    
                    init: function() {
                        try {
                            console.log('🎮 Iniciando Navegador Game...');
                            this.canvas = document.getElementById('navGameCanvas');
                            console.log('Canvas encontrado:', !!this.canvas, this.canvas);
                            if (!this.canvas) {
                                console.error('❌ Canvas no encontrado!');
                                return;
                            }
                            this.ctx = this.canvas.getContext('2d');
                            console.log('Context obteni do:', !!this.ctx);
                            this.resizeCanvas();
                            console.log('Canvas dimensions:', this.canvas.width, 'x', this.canvas.height);
                            window.addEventListener('resize', () => this.resizeCanvas());
                            this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
                            console.log('✅ Navegador Game inicializado correctamente');
                        } catch (e) {
                            console.error('❌ Error en init():', e);
                        }
                    },
                    
                    resizeCanvas: function() {
                        if (!this.canvas) return;
                        const wrapper = this.canvas.parentElement;
                        const width = wrapper.offsetWidth || window.innerWidth;
                        const height = wrapper.offsetHeight || 400;
                        this.canvas.width = Math.max(width, 200);
                        this.canvas.height = Math.max(height, 200);
                        this.headX = this.canvas.width / 2;
                        this.headY = this.canvas.height / 2;
                    },
                    
                    handleMouseMove: function(e) {
                        if (!this.canvas || !this.isPlaying) return;
                        const rect = this.canvas.getBoundingClientRect();
                        this.mouseX = e.clientX - rect.left;
                        this.mouseY = e.clientY - rect.top;
                    },
                    
                    spawnFood: function() {
                        if (!this.canvas) return;
                        this.foodX = Math.random() * (this.canvas.width - 80) + 40;
                        this.foodY = Math.random() * (this.canvas.height - 80) + 40;
                    },
                    
                    initGame: function() {
                        if (!this.canvas) return;
                        this.headX = this.canvas.width / 2;
                        this.headY = this.canvas.height / 2;
                        this.history = [];
                        for (let i = 0; i < 100; i++) this.history.push({ x: this.headX, y: this.headY });
                        this.segmentsCount = 4;
                        this.score = 0;
                        this.currentQuestionIndex = 0;
                        this.lastCollisionTime = 0;
                        document.getElementById('navScore').innerText = '0/10';
                        this.spawnFood();
                    },
                    
                    startGame: function() {
                        document.getElementById('navStartOverlay').style.display = 'none';
                        document.getElementById('navHud').classList.add('show');
                        this.initGame();
                        this.isPlaying = true;
                        this.gameLoop();
                    },
                    
                    resetGame: function() {
                        document.getElementById('navEndOverlay').style.display = 'none';
                        if (this.animationId) cancelAnimationFrame(this.animationId);
                        setTimeout(() => this.startGame(), 100);
                    },
                    
                    gameOver: function(win) {
                        this.isPlaying = false;
                        if (this.animationId) cancelAnimationFrame(this.animationId);
                        
                        document.getElementById('navHud').classList.remove('show');
                        document.getElementById('navEndOverlay').style.display = 'flex';
                        
                        const title = document.getElementById('navEndTitle');
                        const msg = document.getElementById('navEndMessage');
                        
                        if (win) {
                            title.innerText = '🎉 ¡Ganaste!';
                            title.style.color = '#00d4ff';
                            msg.innerText = 'Has completado la Ruta del Navegador. ¡Dominas la navegación digital!';
                        } else {
                            title.innerText = '❌ Respuesta Incorrecta';
                            title.style.color = '#ff6b6b';
                            msg.innerText = 'Hiciste un desvío en la ruta. Estudia más y vuelve a intentarlo.';
                        }
                    },
                    
                    triggerQuestion: function() {
                        const now = Date.now();
                        if (now - this.lastCollisionTime < 500) return;
                        this.lastCollisionTime = now;
                        
                        this.isPlaying = false;
                        if (this.animationId) cancelAnimationFrame(this.animationId);
                        
                        const backdrop = document.getElementById('navQuestionBackdrop');
                        const modal = document.getElementById('navQuestionModal');
                        const text = document.getElementById('navQuestionText');
                        
                        if (backdrop) backdrop.classList.add('show');
                        if (modal) modal.classList.add('show');
                        if (text) text.innerText = this.questions[this.currentQuestionIndex].q;
                    },
                    
                    checkAnswer: function(answer) {
                        const backdrop = document.getElementById('navQuestionBackdrop');
                        const modal = document.getElementById('navQuestionModal');
                        
                        if (backdrop) backdrop.classList.remove('show');
                        if (modal) modal.classList.remove('show');
                        
                        const correctAnswer = this.questions[this.currentQuestionIndex].a;
                        
                        if (answer === correctAnswer) {
                            this.score++;
                            this.currentQuestionIndex++;
                            this.segmentsCount += 2;
                            document.getElementById('navScore').innerText = this.score + '/10';
                            
                            if (this.score >= 10) {
                                this.gameOver(true);
                            } else {
                                this.spawnFood();
                                this.isPlaying = true;
                                this.gameLoop();
                            }
                        } else {
                            this.gameOver(false);
                        }
                    },
                    
                    drawFood: function() {
                        if (!this.ctx) return;
                        const g = this.ctx.createRadialGradient(this.foodX, this.foodY, 0, this.foodX, this.foodY, 25);
                        g.addColorStop(0, 'rgba(0, 212, 255, 0.3)');
                        g.addColorStop(0.5, 'rgba(0, 212, 255, 0.1)');
                        g.addColorStop(1, 'rgba(0, 212, 255, 0)');
                        this.ctx.fillStyle = g;
                        this.ctx.fillRect(this.foodX - 25, this.foodY - 25, 50, 50);
                        
                        this.ctx.fillStyle = '#00d4ff';
                        this.ctx.strokeStyle = '#00e1ff';
                        this.ctx.lineWidth = 2;
                        this.ctx.beginPath();
                        for (let i = 0; i < 6; i++) {
                            const angle = (i * Math.PI) / 3;
                            const x = this.foodX + this.foodRadius * Math.cos(angle);
                            const y = this.foodY + this.foodRadius * Math.sin(angle);
                            if (i === 0) this.ctx.moveTo(x, y);
                            else this.ctx.lineTo(x, y);
                        }
                        this.ctx.closePath();
                        this.ctx.fill();
                        this.ctx.stroke();
                        
                        this.ctx.fillStyle = '#ffffff';
                        this.ctx.beginPath();
                        this.ctx.arc(this.foodX, this.foodY, 3, 0, Math.PI * 2);
                        this.ctx.fill();
                    },
                    
                    drawNavigator: function() {
                        if (!this.ctx) return;
                        this.ctx.lineCap = 'round';
                        this.ctx.lineJoin = 'round';
                        this.ctx.lineWidth = 16;
                        const grad = this.ctx.createLinearGradient(this.headX, this.headY, this.headX - 50, this.headY - 50);
                        grad.addColorStop(0, '#00d4ff');
                        grad.addColorStop(1, '#00a0b0');
                        this.ctx.strokeStyle = grad;
                        this.ctx.beginPath();
                        this.ctx.moveTo(this.headX, this.headY);
                        for (let i = 1; i <= this.segmentsCount; i++) {
                            let pos = this.history[i * this.spacing];
                            if (pos) this.ctx.lineTo(pos.x, pos.y);
                        }
                        this.ctx.stroke();
                        
                        this.ctx.beginPath();
                        this.ctx.arc(this.headX, this.headY, 11, 0, Math.PI * 2);
                        this.ctx.fillStyle = '#00e1ff';
                        this.ctx.fill();
                        this.ctx.strokeStyle = '#ffffff';
                        this.ctx.lineWidth = 2;
                        this.ctx.stroke();
                        
                        let angle = Math.atan2(this.mouseY - this.headY, this.mouseX - this.headX);
                        let eyeOffset = 6;
                        let eyeX1 = this.headX + Math.cos(angle - 0.4) * eyeOffset;
                        let eyeY1 = this.headY + Math.sin(angle - 0.4) * eyeOffset;
                        let eyeX2 = this.headX + Math.cos(angle + 0.4) * eyeOffset;
                        let eyeY2 = this.headY + Math.sin(angle + 0.4) * eyeOffset;
                        
                        this.ctx.fillStyle = 'white';
                        this.ctx.beginPath();
                        this.ctx.arc(eyeX1, eyeY1, 3, 0, Math.PI * 2);
                        this.ctx.fill();
                        this.ctx.beginPath();
                        this.ctx.arc(eyeX2, eyeY2, 3, 0, Math.PI * 2);
                        this.ctx.fill();
                    },
                    
                    update: function() {
                        if (!this.isPlaying || !this.canvas) return;
                        let dx = this.mouseX - this.headX;
                        let dy = this.mouseY - this.headY;
                        let dist = Math.hypot(dx, dy);
                        if (dist > this.speed) {
                            this.headX += (dx / dist) * this.speed;
                            this.headY += (dy / dist) * this.speed;
                        }
                        this.history.unshift({ x: this.headX, y: this.headY });
                        if (this.history.length > (this.segmentsCount + 2) * this.spacing) {
                            this.history.pop();
                        }
                        
                        let distToFood = Math.hypot(this.headX - this.foodX, this.headY - this.foodY);
                        if (distToFood < (11 + this.foodRadius)) {
                            this.triggerQuestion();
                        }
                    },
                    
                    gameLoop: function() {
                        if (!this.isPlaying || !this.ctx || !this.canvas) return;
                        
                        const bg = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
                        bg.addColorStop(0, 'rgba(2, 18, 37, 0.95)');
                        bg.addColorStop(1, 'rgba(4, 41, 73, 0.95)');
                        this.ctx.fillStyle = bg;
                        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
                        
                        this.update();
                        this.drawFood();
                        this.drawNavigator();
                        
                        this.animationId = requestAnimationFrame(() => this.gameLoop());
                    }
                };
                
                setTimeout(() => navGame.init(), 500);
            </script>
        `
    },
    administracion_medios: {
        title: 'Misión de Rescate Digital',
        description: 'Supera 6 escenarios de gestión de medios con decisiones precisas. Cada error consume energía y sube la dificultad.',
        type: 'hybrid-raid',
        lives: 4,
        rounds: [
            {
                prompt: 'Un profesor debe subir un video a la plataforma para 30 alumnos. ¿Qué decisión es más efectiva?',
                options: ['Optimizar el video y mantener el audio claro', 'Subirlo sin compresión a 4K', 'Duplicarlo en todos los formatos posibles', 'Eliminar subtítulos para ahorrar tiempo'],
                correct: 0,
                tip: 'La eficiencia y la compatibilidad importan más que el tamaño brutal.'
            },
            {
                prompt: 'Hay tres imágenes de una misma clase y ninguna tiene etiqueta clara. ¿Qué problema se genera?',
                options: ['Dificultad para encontrar el recurso correcto', 'Mejor accesibilidad inmediata', 'Menor tiempo de carga', 'Mayor calidad visual automática'],
                correct: 0,
                tip: 'Las etiquetas ayudan a localizar y reutilizar material eficazmente.'
            },
            {
                prompt: 'Una institución quiere reutilizar un recurso de otro autor. ¿Qué debe revisar primero?',
                options: ['La licencia y los créditos', 'Solo el nombre del archivo', 'El color del fondo', 'La cantidad de carpetas'],
                correct: 0,
                tip: 'Usar recursos sin revisar permisos puede ser una mala práctica legal y ética.'
            },
            {
                prompt: 'Durante una clase, se detecta que un audio pesa demasiado y tarda en abrirse. ¿Qué acción conviene?',
                options: ['Comprimirlo con criterio y conservar la voz clara', 'Duplicarlo sin revisar nada', 'Cambiar el tema de la lección', 'Eliminar toda la narración'],
                correct: 0,
                tip: 'La compresión inteligente reduce peso sin perder lo esencial.'
            },
            {
                prompt: 'Un estudiante necesita un recurso rápido para repasar. ¿Qué hace más fácil su acceso?',
                options: ['Metadatos, categorías y previsualización', 'Archivos sin nombre y desordenados', 'Más fondos animados', 'Más carpetas sin estructura'],
                correct: 0,
                tip: 'La organización reduce el tiempo de búsqueda y mejora el aprendizaje.'
            },
            {
                prompt: 'El equipo quiere guardar cambios importantes del recurso. ¿Qué práctica es más segura?',
                options: ['Usar respaldo y versionado controlado', 'Sobrescribir siempre el archivo original', 'Eliminar copias antiguas sin revisar', 'Cambiar el formato de forma aleatoria'],
                correct: 0,
                tip: 'Los respaldos y versiones evitan pérdidas y errores costosos.'
            }
        ]
    },
    interactividad: {
        title: 'Isla de la Interactividad',
        description: '¿Qué elementos construyen una experiencia interactiva real? Elige solo las opciones que permiten que el usuario actúe y reciba respuesta.',
        type: 'energy-quest',
        zones: [
            { key: 'Caracteristicas', label: 'Características dinámicas', reward: 'Batería Azul', hint: 'Permiten que el usuario reciba respuesta inmediata.', required: true },
            { key: 'Definiciones', label: 'Definiciones interactivas', reward: 'Núcleo Verde', hint: 'Muestran qué hace que el sistema responda.', required: true },
            { key: 'Tipos', label: 'Tipos de interacción', reward: 'Módulo Amarillo', hint: 'Identifica cómo el usuario puede participar en el flujo.', required: true },
            { key: 'Protocolos', label: 'Protocolos de respuesta', reward: 'Circuito Morado', hint: 'Son las reglas que guían cada acción del usuario.', required: true },
            { key: 'Entrada', label: 'Entrada táctil', reward: 'Pulso Verde', hint: 'Permite que el usuario controle y reciba feedback.', required: true },
            { key: 'Fondo', label: 'Fondo animado', reward: 'Destello Gris', hint: 'Se mueve, pero no responde a la acción del usuario.', required: false },
            { key: 'Texto', label: 'Texto estático', reward: 'Luz Gris', hint: 'Solo muestra información, no interactúa.', required: false },
            { key: 'Banner', label: 'Banner estático', reward: 'Niebla Gris', hint: 'No responde a las acciones del usuario.', required: false },
            { key: 'Icono', label: 'Icono decorativo', reward: 'Bruma Gris', hint: 'Añade estilo, pero no es interactivo.', required: false }
        ]
    }
};

const specificGames = {
    trilogia_funcional: {
        a: {
            title: 'Crisis del Módulo',
            description: 'Resuelve 6 decisiones críticas para reconstruir la lógica del sistema. Cada elección cambia el reto y exige pensar.',
            type: 'logic-raid',
            lives: 5,
            scenarios: [
                {
                    prompt: 'El sistema muestra información, pero el usuario no sabe qué hacer. ¿Qué prioridad corriges primero?',
                    options: ['Claridad en la interfaz y guía visual', 'Ocultar el contenido', 'Cambiar el color de fondo', 'Añadir más publicidad'],
                    correct: 0,
                    tip: 'La información debe orientarse al usuario, no confundirlo.'
                },
                {
                    prompt: 'Un recurso educativo funciona, pero no responde cuando el usuario interactúa. ¿Qué falla?',
                    options: ['La retroalimentación y la reacción del sistema', 'La cantidad de texto', 'El tamaño de la ventana', 'El tipo de letra del título'],
                    correct: 0,
                    tip: 'La interactividad real requiere respuesta inmediata y lógica.'
                },
                {
                    prompt: 'El contenido está completo, pero parece desordenado para el estudiante. ¿Qué mejora la estructura?',
                    options: ['Organizar por bloques y rutas claras', 'Poner todo en una sola página', 'Eliminar los subtítulos', 'Reducir la cantidad de imágenes'],
                    correct: 0,
                    tip: 'La arquitectura de la información debe facilitar la comprensión.'
                },
                {
                    prompt: 'El estudiante sigue el material, pero no sabe si va bien. ¿Qué debe ofrecer el sistema?',
                    options: ['Indicadores de progreso y retroalimentación', 'Solo un botón de salida', 'Más animaciones sin propósito', 'Menos opciones de navegación'],
                    correct: 0,
                    tip: 'La evaluación del avance hace más visible el aprendizaje.'
                },
                {
                    prompt: 'Necesitas adaptar un recurso para distintos niveles. ¿Qué característica es clave?',
                    options: ['Flexibilidad y escalabilidad del diseño', 'Una sola versión fija', 'Menos categorías', 'Más elementos decorativos'],
                    correct: 0,
                    tip: 'Un buen sistema debe adaptarse sin perder coherencia.'
                },
                {
                    prompt: 'El recurso se usa en clase y en casa. ¿Qué debe garantizarse?',
                    options: ['Acceso claro, consistente y reutilizable', 'Que solo funcione en un dispositivo', 'Que no tenga instrucciones', 'Que no permita volver atrás'],
                    correct: 0,
                    tip: 'La utilidad real se mide por su accesibilidad y continuidad.'
                }
            ]
        },
        b: {
            title: 'Biblioteca Funcional',
            description: 'Relaciona cada concepto con su definición para activar la biblioteca.',
            type: 'memorama'
        },
        x: {
            title: 'Explorador de Arquitecturas',
            description: 'Construye la ciudad funcional agrupando los diagramas correctos con sus rutas.',
            type: 'drag-category',
            items: [
                { id: 'lineal', label: 'Ciudad lineal con recorrido único', target: 'Lineal' },
                { id: 'jerarquico', label: 'Ciudad jerárquica con niveles', target: 'Jerárquico' },
                { id: 'reticular', label: 'Ciudad en red con conexiones múltiples', target: 'Reticular' },
                { id: 'mixto', label: 'Ciudad mixta con rutas combinadas', target: 'Mixto' }
            ],
            zones: [
                { key: 'Lineal', label: 'Ruta Lineal' },
                { key: 'Jerárquico', label: 'Nodo Jerárquico' },
                { key: 'Reticular', label: 'Red Reticular' },
                { key: 'Mixto', label: 'Nexo Mixto' }
            ]
        },
        y: {
            title: 'Circuito de Protocolos',
            description: 'Activa la secuencia de protocolo para que la ciudad funcione sin fallos.',
            type: 'sequence',
            items: [
                { id: 'organizar', label: 'Organizar elementos clave', order: 1 },
                { id: 'navegar', label: 'Navegar flujos de información', order: 2 },
                { id: 'interactuar', label: 'Interaccionar con el usuario', order: 3 },
                { id: 'verificar', label: 'Verificar respuestas y ajustes', order: 4 }
            ]
        }
    },
    navegacion: {
        a: {
            title: 'Ordena la Navegación',
            description: 'Arrastra cada concepto a su categoría correspondiente.',
            type: 'drag-category',
            items: [
                { id: 'ruta', label: 'Ruta: Inicio > Ciencias', target: 'Orientación' },
                { id: 'buscador', label: 'Buscador interno', target: 'Acceso' },
                { id: 'carpetas', label: 'Carpetas por unidades', target: 'Organización' },
                { id: 'siguiente', label: 'Botón "Siguiente"', target: 'Desplazamiento' },
                { id: 'saltar', label: 'Saltar de unidad', target: 'Flexibilidad' }
            ],
            zones: [
                { key: 'Orientación', label: 'Orientación' },
                { key: 'Acceso', label: 'Acceso Rápido' },
                { key: 'Organización', label: 'Organización' },
                { key: 'Desplazamiento', label: 'Desplazamiento' },
                { key: 'Flexibilidad', label: 'Flexibilidad' }
            ]
        },
        b: {
            title: 'Elige el camino de navegación',
            description: 'Lee la pregunta y elige la ruta correcta para avanzar. 8 niveles sobre navegación en recursos digitales.',
            type: 'external-game',
            src: 'temas/navegacion/rutas.html'
        },
        x: {
            title: 'Tipos de Navegación',
            description: 'Identifica el tipo de navegación según el ejemplo.',
            type: 'quiz-types',
            challenges: [
                { example: '📚 Primero estudia la lección 1, luego la 2 y después la 3', correct: 'Lineal' },
                { example: '🌐 Ir de Contacto a Servicios y luego Inicio sin orden específico', correct: 'No lineal' },
                { example: '📖 Seguir las clases en orden y entrar al foro cuando quiera', correct: 'Mixta' },
                { example: '🔍 Entrar a Ciencias, luego Biología y después Ecología', correct: 'Jerárquica' },
                { example: '🔗 Usar enlaces relacionados entre distintos temas', correct: 'En red' },
                { example: '🏠 Desde cualquier página volver a Inicio o Contacto', correct: 'Global' },
                { example: '⬆️ Ir directo a Introducción o Conclusión dentro de una misma lección', correct: 'Local' }
            ],
            types: ['Lineal', 'No lineal', 'Mixta', 'Jerárquica', 'En red', 'Global', 'Local']
        },
        y: {
            title: 'Protocolos de Navegación',
            description: 'Responde correctamente las preguntas sobre protocolos. Tienes 5 vidas.',
            type: 'quiz-protocols',
            questions: [
                { q: '¿Qué ayuda a saber a dónde ir antes de hacer clic?', a: 'Etiquetas claras' },
                { q: '¿Qué opción permite volver a la página anterior?', a: 'Retroceso fácil' },
                { q: '¿Qué muestra en qué parte de la plataforma estás?', a: 'Indicador de ubicación' },
                { q: '¿Qué ayuda a ver todas las secciones disponibles?', a: 'Mapa del sitio' },
                { q: '¿Qué protocolo permite "deshacer" una navegación errónea?', a: 'Retroceso fácil' },
                { q: '¿Qué es fundamental para identificar el destino de un botón?', a: 'Etiquetas claras' },
                { q: '¿Qué evita que el usuario se sienta perdido?', a: 'Indicador de ubicación' },
                { q: '¿Cuál es la mejor ayuda para una visión global del contenido?', a: 'Mapa del sitio' },
                { q: 'Las "migas de pan" son un tipo de:', a: 'Indicador de ubicación' },
                { q: '¿Qué garantiza una navegación predecible?', a: 'Etiquetas claras' }
            ],
            options: ['Etiquetas claras', 'Retroceso fácil', 'Indicador de ubicación', 'Mapa del sitio']
        }
    },
    administracion_medios: {
        a: {
            title: 'Clasificador de Eficiencia',
            description: 'Arrastra cada elemento al grupo correcto: útil para la gestión o distractor que entorpece el sistema.',
            type: 'drag-category',
            items: [
                { id: 'metadatos', label: 'Metadatos descriptivos', target: 'Útiles' },
                { id: 'permisos', label: 'Permisos por rol', target: 'Útiles' },
                { id: 'previsual', label: 'Previsualización rápida', target: 'Útiles' },
                { id: 'copias', label: 'Respaldo automático', target: 'Útiles' },
                { id: 'duplicados', label: 'Archivos duplicados', target: 'Distractores' },
                { id: 'nomenclatura', label: 'Nombres aleatorios', target: 'Distractores' },
                { id: 'fondo', label: 'Fondo decorativo', target: 'Distractores' },
                { id: 'desorden', label: 'Carpetas sin norma', target: 'Distractores' }
            ],
            zones: [
                { key: 'Útiles', label: 'Estrategias útiles' },
                { key: 'Distractores', label: 'Distractores del sistema' }
            ]
        },
        b: {
            title: 'Mapeo de Definiciones',
            description: 'Relaciona cada concepto con su definición precisa. Este reto exige criterio, no intuición rápida.',
            type: 'match',
            instructions: 'Une cada término con la definición más exacta. Algunas opciones parecen correctas, pero solo una corresponde a la gestión de medios.',
            pairs: [
                { left: 'Biblioteca de medios', right: 'Repositorio centralizado para almacenar, clasificar y recuperar recursos digitales' },
                { left: 'Metadatos', right: 'Datos descriptivos como autor, fecha, tema, formato y etiquetas' },
                { left: 'Transformación', right: 'Adaptación del medio para otro uso, tamaño o dispositivo' },
                { left: 'Distribución', right: 'Entrega del recurso al usuario final en el canal y formato apropiados' },
                { left: 'Versionado', right: 'Control de cambios entre distintas versiones del mismo archivo' },
                { left: 'Licencia', right: 'Condición legal que define cómo se puede usar y compartir el contenido' }
            ]
        },
        x: {
            title: 'Diagnóstico de Tipos',
            description: 'Identifica el tipo de medio adecuado según el ejemplo. La dificultad sube con casos más sutiles.',
            type: 'quiz-types',
            challenges: [
                { example: '📷 Una ilustración de la célula que explica el proceso paso a paso', correct: 'Imagen' },
                { example: '🎥 Un experimento de laboratorio mostrado con movimiento y sonido', correct: 'Video' },
                { example: '🎧 Una narración para repasar una lección en voz alta', correct: 'Audio' },
                { example: '📄 Una guía con instrucciones, rúbrica y ejemplos', correct: 'Documento' },
                { example: '📊 Un esquema visual con datos resumidos para una exposición', correct: 'Infografía' },
                { example: '🧭 Un panel que combina texto, iconos y rutas de navegación', correct: 'Presentación' }
            ],
            types: ['Imagen', 'Video', 'Audio', 'Documento', 'Infografía', 'Presentación']
        },
        y: {
            title: 'Secuencia de Protocolos',
            description: 'Ordena los pasos esenciales para gestionar un recurso desde la revisión hasta el uso final.',
            type: 'sequence',
            items: [
                { id: 'verificar', label: 'Revisar licencia', order: 1 },
                { id: 'etiquetar', label: 'Etiquetar recurso', order: 2 },
                { id: 'optimizar', label: 'Optimizar tamaño', order: 3 },
                { id: 'respaldar', label: 'Crear respaldo', order: 4 }
            ]
        }
    },
    interactividad: {
        a: {
            title: 'Cazador de Interacciones',
            description: 'Captura los elementos que representan una experiencia interactiva.',
            instructions: 'Selecciona los elementos que representan las características de la interactividad activa.',
            type: 'collect',
            items: [
                { id: 'participacion', label: 'Participación activa', correct: true },
                { id: 'retro', label: 'Retroalimentación inmediata', correct: true },
                { id: 'personalizacion', label: 'Personalización de la experiencia', correct: true },
                { id: 'control', label: 'Control del aprendizaje', correct: true },
                { id: 'decisiones', label: 'Toma de decisiones', correct: true },
                { id: 'texto', label: 'Texto estático', correct: false },
                { id: 'imagen', label: 'Imagen decorativa', correct: false },
                { id: 'banner', label: 'Banner fijo', correct: false },
                { id: 'documento', label: 'Documento plano', correct: false }
            ]
        },
        b: {
            title: 'Laboratorio Interactivo',
            description: 'Conecta conceptos con sus definiciones para activar las máquinas.',
            instructions: 'Une cada concepto de interactividad con su definición correspondiente antes de que se active la máquina.',
            type: 'match',
            pairs: [
                { left: 'Interactividad', right: 'Respuesta dinámica a acciones del usuario' },
                { left: 'Importancia', right: 'Motivar al estudiante y mejorar el aprendizaje' },
                { left: 'Uso', right: 'Aplicar en simulaciones y actividades prácticas' },
                { left: 'Beneficios', right: 'Mayor retención y participación' }
            ]
        },
        x: {
            title: 'Portal de las Interacciones',
            description: 'Abre los portales interactivos organizando cada tipo en su zona correcta.',
            type: 'drag-category',
            items: [
                { id: 'selectiva', label: 'Selección activa', target: 'Selectiva' },
                { id: 'transformativa', label: 'Cambio significativo', target: 'Transformativa' },
                { id: 'constructiva', label: 'Construcción colaborativa', target: 'Constructiva' },
                { id: 'adaptativa', label: 'Respuesta personal', target: 'Adaptativa' }
            ],
            zones: [
                { key: 'Selectiva', label: 'Portal Selectiva' },
                { key: 'Transformativa', label: 'Portal Transformativa' },
                { key: 'Constructiva', label: 'Portal Constructiva' },
                { key: 'Adaptativa', label: 'Portal Adaptativa' }
            ]
        },
        y: {
            title: 'Consola de Protocolos',
            description: 'Activa los circuitos correctos y evita los módulos equivocados para que el sistema funcione.',
            type: 'repair',
            modules: [
                { id: 'retro', label: 'Retroalimentación clara', hint: 'Asegura que el sistema responda visible y rápido.', required: true },
                { id: 'validacion', label: 'Validación precisa', hint: 'Comprueba que cada acción tenga sentido.', required: true },
                { id: 'seguimiento', label: 'Seguimiento continuo', hint: 'Registra el avance del usuario y actualiza el panel.', required: true },
                { id: 'respuesta', label: 'Respuesta inmediata', hint: 'Entrega resultados sin interrupciones.', required: true },
                { id: 'publicidad', label: 'Publicidad intrusiva', hint: 'Añade notificaciones molestas que no ayudan al protocolo.', required: false },
                { id: 'datos_incorrectos', label: 'Datos sin verificación', hint: 'Introduce información que puede causar errores.', required: false },
                { id: 'carga_lenta', label: 'Carga lenta', hint: 'Retrasa el sistema con procesos innecesarios.', required: false }
            ]
        }
    }
};

let estado_actual = STATE.HOME;  // 🐍 Variable GLOBAL manejada por Python (inicializada con valor por defecto)
let categoriaActual = 'trilogia_funcional';  // 🐍 Variable GLOBAL manejada por Python
let temaActual = 'a';  // 🐍 Variable GLOBAL manejada por Python
let currentGame = null;
let gameProgress = 0;
let selectedMatch = null;
let timerInterval = null;

// 🐍 Función para sincronizar variables desde window (llamada por control.js)
function sincronizarEstado() {
    if (typeof window.estado_actual !== 'undefined') estado_actual = window.estado_actual;
    if (typeof window.categoriaActual !== 'undefined') categoriaActual = window.categoriaActual;
    if (typeof window.temaActual !== 'undefined') temaActual = window.temaActual;
}
let timeLeft = 0;

// dom se define en init() cuando el DOM está listo
let dom = null;

// Variable para rastrear el botón con resaltado persistente
let botónActivoPersistente = null;

// Función para resaltar botones de manera persistente (flechas)
function resaltarPersistente(boton) {
    // Si hay un botón activo anterior, quitarle el resaltado
    if (botónActivoPersistente && botónActivoPersistente !== boton) {
        botónActivoPersistente.classList.remove('pressed');
    }
    // Resaltar el nuevo botón
    boton.classList.add('pressed');
    botónActivoPersistente = boton;
}

// Función para resaltar botones temporalmente (solo parpadean)
function resaltarTemporal(boton) {
    boton.classList.add('pressed');
    setTimeout(() => {
        boton.classList.remove('pressed');
    }, 150);
}

function init() {
    console.log('✅ Iniciando sistema...');
    // Crear el objeto dom cuando el DOM está listo
    dom = {
        estadoSistema: document.getElementById('estado-sistema'),
        contenidoTema: document.getElementById('contenido-tema'),
        contenidoInformativo: document.getElementById('contenido-informativo'),
        juegoGeneral: document.getElementById('juego-general'),
        juegoEspecifico: document.getElementById('juego-especifico'),
        infoEstado: document.getElementById('info-estado'),
        tituloTemaIcon: document.getElementById('titulo-tema-icon'),
        tituloTema: document.getElementById('titulo-tema'),
        descTema: document.getElementById('desc-tema'),
        tiposDisponibles: document.getElementById('tipos-disponibles'),
        tituloContenido: document.getElementById('titulo-contenido'),
        subtituloContenido: document.getElementById('subtitulo-contenido'),
        breadcrumb: document.getElementById('breadcrumb'),
        scrollIndicator: document.getElementById('scroll-indicator'),
        cuerpoContenido: document.getElementById('cuerpo-contenido'),
        tituloJuego: document.getElementById('titulo-juego'),
        juegoProgresoFill: document.querySelector('#juego-general .progreso-fill'),
        contenidoJuego: document.getElementById('contenido-juego'),
        feedbackJuego: document.getElementById('feedback-juego'),
        generalGameStage: document.getElementById('general-game-stage'),
        tituloJuegoEsp: document.getElementById('titulo-juego-esp'),
        juegoProgresoFillEsp: document.querySelector('#juego-especifico .progreso-fill'),
        contenidoJuegoEsp: document.getElementById('contenido-juego-esp'),
        feedbackJuegoEsp: document.getElementById('feedback-juego-esp'),
        specificGameStage: document.getElementById('specific-game-stage'),
        temaActual: document.getElementById('tema-actual'),
        tipoActual: document.getElementById('tipo-actual'),
        estadoActual: document.getElementById('estado-actual'),
        btnStart: document.getElementById('btn-start'),
        btnMenu: document.getElementById('btn-menu'),
        btnL1: document.getElementById('btn-l1'),
        btnR1: document.getElementById('btn-r1'),
        btnL2: document.getElementById('btn-l2'),
        btnR2: document.getElementById('btn-r2'),
        btnA: document.getElementById('btn-a'),
        btnB: document.getElementById('btn-b'),
        btnX: document.getElementById('btn-x'),
        btnY: document.getElementById('btn-y'),
        btnArriba: document.getElementById('btn-arriba'),
        btnAbajo: document.getElementById('btn-abajo'),
        btnIzq: document.getElementById('btn-izq'),
        btnDer: document.getElementById('btn-der')
    };

    attachControls();
    // 🐍 NO llamar actualizarUI() aquí - control.js lo hará después de inicializar variables
    console.log('✅ Software de autoría interactivo listo. Usa START para comenzar.');
}

function attachControls() {
    // 🐍 USANDO PYTHON PARA CONTROL - Cliente simplificado
    
    dom.btnStart.addEventListener('click', async () => {
        resaltarTemporal(dom.btnStart);
        if (window.pyClient) await pyClient.presionarStart();
    });

    dom.btnMenu.addEventListener('click', async () => {
        resaltarTemporal(dom.btnMenu);
        if (window.pyClient) await pyClient.presionarBack();
    });

    dom.btnArriba.addEventListener('click', async () => {
        if (estado_actual === STATE.HOME) return;
        resaltarPersistente(dom.btnArriba);
        if (window.pyClient) await pyClient.seleccionarCategoria('trilogia_funcional');
    });
    
    dom.btnDer.addEventListener('click', async () => {
        if (estado_actual === STATE.HOME) return;
        resaltarPersistente(dom.btnDer);
        if (window.pyClient) await pyClient.seleccionarCategoria('navegacion');
    });
    
    dom.btnIzq.addEventListener('click', async () => {
        if (estado_actual === STATE.HOME) return;
        resaltarPersistente(dom.btnIzq);
        if (window.pyClient) await pyClient.seleccionarCategoria('interactividad');
    });
    
    dom.btnAbajo.addEventListener('click', async () => {
        if (estado_actual === STATE.HOME) return;
        resaltarPersistente(dom.btnAbajo);
        if (window.pyClient) await pyClient.seleccionarCategoria('administracion_medios');
    });

    dom.btnA.addEventListener('click', async () => {
        if (estado_actual === STATE.HOME) return;
        resaltarTemporal(dom.btnA);
        if (window.pyClient) await pyClient.seleccionarTema('a');
    });
    
    dom.btnB.addEventListener('click', async () => {
        if (estado_actual === STATE.HOME) return;
        resaltarTemporal(dom.btnB);
        if (window.pyClient) await pyClient.seleccionarTema('b');
    });
    
    dom.btnX.addEventListener('click', async () => {
        if (estado_actual === STATE.HOME) return;
        resaltarTemporal(dom.btnX);
        if (window.pyClient) await pyClient.seleccionarTema('x');
    });
    
    dom.btnY.addEventListener('click', async () => {
        if (estado_actual === STATE.HOME) return;
        resaltarTemporal(dom.btnY);
        if (window.pyClient) await pyClient.seleccionarTema('y');
    });

    dom.btnL2.addEventListener('click', async () => {
        if (estado_actual === STATE.HOME) return;
        resaltarTemporal(dom.btnL2);
        if (window.pyClient) await pyClient.iniciarJuegoGeneral();
    });
    
    dom.btnR2.addEventListener('click', async () => {
        if (estado_actual === STATE.HOME) return;
        resaltarTemporal(dom.btnR2);
        if (window.pyClient) await pyClient.iniciarJuegoEspecifico();
    });

    dom.btnR1.addEventListener('click', () => {
        // Bloqueado: no permitir entrada
        if (estado_actual === STATE.HOME) return;
        resaltarTemporal(dom.btnR1);
        navegarR1();
    });
    dom.btnL1.addEventListener('click', () => {
        // Bloqueado: no permitir entrada
        if (estado_actual === STATE.HOME) return;
        resaltarTemporal(dom.btnL1);
        navegarL1();
    });
    
    setupScrollBehavior();
}

document.addEventListener('keydown', (event) => {
        const key = event.key.toLowerCase();
        if (key === 'enter') {
            resaltarTemporal(dom.btnStart);
            return dom.btnStart.click();
        }
        if (key === 'm') {
            resaltarTemporal(dom.btnMenu);
            return dom.btnMenu.click();
        }
        if (key === 'arrowup') {
            resaltarPersistente(dom.btnArriba);
            return dom.btnArriba.click();
        }
        if (key === 'arrowdown') {
            resaltarPersistente(dom.btnAbajo);
            return dom.btnAbajo.click();
        }
        if (key === 'arrowleft') {
            resaltarPersistente(dom.btnIzq);
            return dom.btnIzq.click();
        }
        if (key === 'arrowright') {
            resaltarPersistente(dom.btnDer);
            return dom.btnDer.click();
        }
        if (key === 'a') {
            resaltarTemporal(dom.btnA);
            return dom.btnA.click();
        }
        if (key === 'b') {
            resaltarTemporal(dom.btnB);
            return dom.btnB.click();
        }
        if (key === 'x') {
            resaltarTemporal(dom.btnX);
            return dom.btnX.click();
        }
        if (key === 'y') {
            resaltarTemporal(dom.btnY);
            return dom.btnY.click();
        }
        if (key === 'q') {
            resaltarTemporal(dom.btnL1);
            return dom.btnL1.click();
        }
        if (key === 'e') {
            resaltarTemporal(dom.btnR1);
            return dom.btnR1.click();
        }
        if (key === 'z') {
            resaltarTemporal(dom.btnL2);
            return dom.btnL2.click();
        }
        if (key === 'c') {
            resaltarTemporal(dom.btnR2);
            return dom.btnR2.click();
        }
    });

function setupScrollBehavior() {
    if (!dom.cuerpoContenido) return;

    dom.cuerpoContenido.addEventListener('scroll', updateScrollIndicator);
    dom.cuerpoContenido.addEventListener('keydown', (event) => {
        const navigationKeys = ['arrowup', 'arrowdown', 'pageup', 'pagedown', 'home', 'end'];
        if (navigationKeys.includes(event.key.toLowerCase())) {
            event.preventDefault();
            const delta = event.key.toLowerCase() === 'arrowup' ? -80
                : event.key.toLowerCase() === 'arrowdown' ? 80
                : event.key.toLowerCase() === 'pageup' ? -300
                : event.key.toLowerCase() === 'pagedown' ? 300
                : event.key.toLowerCase() === 'home' ? -Infinity
                : event.key.toLowerCase() === 'end' ? Infinity
                : 0;
            if (delta === -Infinity) dom.cuerpoContenido.scrollTop = 0;
            else if (delta === Infinity) dom.cuerpoContenido.scrollTop = dom.cuerpoContenido.scrollHeight;
            else dom.cuerpoContenido.scrollBy({ top: delta, left: 0, behavior: 'smooth' });
            updateScrollIndicator();
        }
    });

    updateScrollIndicator();
}

function updateScrollIndicator() {
    if (!dom.cuerpoContenido || !dom.scrollIndicator) return;
    const panel = dom.cuerpoContenido;
    const nearBottom = panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 16;
    if (panel.scrollHeight <= panel.clientHeight + 4) {
        dom.scrollIndicator.classList.add('hidden');
    } else if (nearBottom) {
        dom.scrollIndicator.textContent = '▲ Volver arriba';
        dom.scrollIndicator.classList.remove('hidden');
    } else {
        dom.scrollIndicator.textContent = '▼ Desplaza para ver más contenido';
        dom.scrollIndicator.classList.remove('hidden');
    }
}

const sectionIcons = {
    'Definición': '📚',
    'Definiciones': '📚',
    'Características': '⚙️',
    'Ventajas': '⭐',
    'Aplicaciones': '🎯',
    'Ejemplo práctico': '💡',
    'Ejemplo': '💡',
    'Ejemplo general': '💡',
    'Protocolos': '🧭',
    'Importancia': '❗',
    'Componentes': '🧩',
    'Organización': '🗂️',
    'Navegación': '🧭',
    'Interacción': '⚡',
    'Recursos': '📁',
    'Lineal': '➡️',
    'No lineal': '📂',
    'Mixta': '🔀',
    'Jerárquica': '🧩',
    'En red': '🔗',
    'Global': '🌐',
    'Local': '🎯',
    'Nota': '✨',
    'Etiquetas claras': '🏷️',
    'Retroceso fácil': '↩️',
    'Indicador de ubicación': '📍',
    'Mapas del sitio': '🗺️',
    'Orientación del usuario': '🧭',
    'Acceso rápido a la información': '🔗',
    'Organización del contenido': '🗂️',
    'Desplazamiento entre secciones': '➡️',
    'Flexibilidad de recorrido': '⚙️',
    '¿Qué es la navegación?': '📌',
    'Importancia en software educativo': '❗',
    'Beneficios para el aprendizaje': '✨',
    'Relación con el pensamiento computacional': '🧠',
    'Tipos': '🗂️'
};

function getSectionClass(title) {
    const normalized = title.toLowerCase();
    if (normalized.includes('defini')) return 'card-blue';
    if (normalized.includes('característ')) return 'card-green';
    if (normalized.includes('ventaja')) return 'card-yellow';
    if (normalized.includes('aplicac')) return 'card-purple';
    if (normalized.includes('ejemplo')) return 'card-orange';
    if (normalized.includes('protocolo')) return 'card-purple';
    if (normalized.includes('importa')) return 'card-orange';
    if (normalized.includes('componente')) return 'card-green';
    if (normalized.includes('organiza')) return 'card-blue';
    if (normalized.includes('naveg')) return 'card-blue';
    if (normalized.includes('interacc')) return 'card-purple';
    if (normalized.includes('recurso')) return 'card-green';
    return 'card-blue';
}

function renderContentCards(htmlString) {
    const temp = document.createElement('div');
    temp.innerHTML = htmlString.trim();
    const childNodes = Array.from(temp.childNodes);
    const cards = [];
    let currentCard = null;

    childNodes.forEach((node) => {
        if (node.nodeType !== 1) return;
        if (node.tagName === 'H3') {
            currentCard = document.createElement('div');
            currentCard.className = 'content-card';
            const sectionClass = getSectionClass(node.textContent.trim());
            currentCard.classList.add(sectionClass);
            const title = document.createElement('div');
            title.className = 'card-title';
            const text = node.textContent.trim();
            const icon = sectionIcons[text] || sectionIcons[text.split(' ')[0]] || '📘';
            title.innerHTML = `<span>${icon}</span><span>${text}</span>`;
            currentCard.appendChild(title);
            cards.push(currentCard);
        } else if (currentCard) {
            currentCard.appendChild(node.cloneNode(true));
        }
    });

    return cards;
}

function seleccionarCategoria(key) {
    categoriaActual = key;
    estado_actual = STATE.CATEGORY;
    actualizarUI();
}

function seleccionarTema(key) {
    temaActual = key;
    if (estado_actual === STATE.HOME) {
        estado_actual = STATE.CATEGORY;
    }
    estado_actual = STATE.TOPIC;
    actualizarUI();
}

function navegarR1() {
    if (estado_actual === STATE.TOPIC) {
        avanzarTema();
    } else {
        avanzarCategoria();
    }
}

function navegarL1() {
    if (estado_actual === STATE.TOPIC) {
        retrocederTema();
    } else {
        retrocederCategoria();
    }
}

function avanzarCategoria() {
    const orden = ['trilogia_funcional', 'navegacion', 'administracion_medios', 'interactividad'];
    const index = orden.indexOf(categoriaActual);
    categoriaActual = orden[(index + 1) % orden.length];
    estado_actual = STATE.CATEGORY;
    actualizarUI();
}

function retrocederCategoria() {
    const orden = ['trilogia_funcional', 'navegacion', 'administracion_medios', 'interactividad'];
    const index = orden.indexOf(categoriaActual);
    categoriaActual = orden[(index - 1 + orden.length) % orden.length];
    estado_actual = STATE.CATEGORY;
    actualizarUI();
}

function avanzarTema() {
    const orden = ['a', 'b', 'x', 'y'];
    const index = orden.indexOf(temaActual);
    temaActual = orden[(index + 1) % orden.length];
    estado_actual = STATE.TOPIC;
    actualizarUI();
}

function retrocederTema() {
    const orden = ['a', 'b', 'x', 'y'];
    const index = orden.indexOf(temaActual);
    temaActual = orden[(index - 1 + orden.length) % orden.length];
    estado_actual = STATE.TOPIC;
    actualizarUI();
}

function abrirJuegoGeneral() {
    estado_actual = STATE.GENERAL_GAME;
    actualizarUI();
}

function abrirJuegoEspecifico() {
    estado_actual = STATE.SPECIFIC_GAME;
    actualizarUI();
}

function actualizarUI() {
    const todasPantallas = [
        dom.estadoSistema,
        dom.contenidoTema,
        dom.contenidoInformativo,
        dom.juegoGeneral,
        dom.juegoEspecifico
    ];
    todasPantallas.forEach((pantalla) => pantalla.style.display = 'none');

    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    switch (estado_actual) {
        case STATE.HOME:
            mostrarHome();
            break;
        case STATE.CATEGORY:
            mostrarCategoria();
            break;
        case STATE.TOPIC:
            mostrarContenido();
            break;
        case STATE.GENERAL_GAME:
            mostrarJuegoGeneral();
            break;
        case STATE.SPECIFIC_GAME:
            mostrarJuegoEspecifico();
            break;
    }

    if (estado_actual !== STATE.HOME) {
        dom.infoEstado.style.display = 'grid';
        const categoria = categories.find((cat) => cat.key === categoriaActual);
        if (categoria) {
            dom.temaActual.textContent = categoria.nombre;
        }
        dom.tipoActual.textContent = topics[temaActual] || '';
        dom.estadoActual.textContent = estado_actual.replace('_', ' ');
    } else {
        dom.infoEstado.style.display = 'none';
    }
}

function mostrarHome() {
    dom.estadoSistema.style.display = 'block';
    dom.estadoSistema.innerHTML = `
        <div class="welcome-screen">
            <h1>🎮 CONTROL EDUCATIVO</h1>
            <div class="welcome-subtitle">Software de Autoría con navegación tipo mando</div>
            <div class="welcome-description">
                <p>Explora categorías, temas y juegos usando solo el mando o el teclado.</p>
                <p>Presiona START para comenzar y luego usa las flechas y botones ABXY.</p>
            </div>
            <div class="pulse-button">
                <span class="pulse-text">Presiona START para comenzar</span>
                <div class="pulse"></div>
            </div>
            <div class="welcome-stats">
                <div class="stat"><span class="stat-number">4</span><span class="stat-label">Categorías</span></div>
                <div class="stat"><span class="stat-number">4</span><span class="stat-label">Temas</span></div>
                <div class="stat"><span class="stat-number">10+</span><span class="stat-label">Juegos interactivos</span></div>
            </div>
        </div>
    `;
}

function mostrarCategoria() {
    dom.contenidoTema.style.display = 'block';
    const categoria = categories.find((cat) => cat.key === categoriaActual);
    if (!categoria) {
        console.warn('❌ Categoría no encontrada:', categoriaActual);
        return;
    }
    dom.tituloTemaIcon.textContent = categoria.icono;
    dom.tituloTema.textContent = categoria.nombre;
    dom.descTema.textContent = categoria.descripcion;

    const tiposHtml = Object.entries(topics).map(([key, nombre]) => {
        const activo = temaActual === key ? 'activo' : '';
        return `
            <div class="tipo-item ${activo}">
                <h3>Botón ${key.toUpperCase()}</h3>
                <p>${nombre}</p>
            </div>
        `;
    }).join('');

    dom.tiposDisponibles.innerHTML = tiposHtml;
}

function mostrarContenido() {
    dom.contenidoInformativo.style.display = 'block';
    const categoria = categories.find((cat) => cat.key === categoriaActual);
    if (!categoria) {
        console.warn('❌ Categoría no encontrada:', categoriaActual);
        return;
    }
    const contenido = categoryContent[categoriaActual]?.[temaActual];
    if (!contenido) {
        console.warn('❌ Contenido no encontrado para:', categoriaActual, temaActual);
        return;
    }

    dom.tituloContenido.textContent = `${categoria.icono} ${contenido.titulo}`;
    dom.subtituloContenido.textContent = `${categoria.nombre}`;
    dom.breadcrumb.innerHTML = `Inicio <span>></span> ${categoria.nombre} <span>></span> ${topics[temaActual]} <span>></span> ${contenido.titulo}`;
    dom.cuerpoContenido.innerHTML = '';
    const cards = renderContentCards(contenido.contenido);
    cards.forEach((card) => dom.cuerpoContenido.appendChild(card));
    
    // Hacer scroll después de que los elementos estén en el DOM
    setTimeout(() => {
        dom.cuerpoContenido.scrollTop = 0;
        document.querySelector('.screen-content').scrollTop = 0;
    }, 0);
    
    dom.cuerpoContenido.focus();
    updateScrollIndicator();
}

function mostrarJuegoGeneral() {
    dom.juegoGeneral.style.display = 'block';
    const juego = generalGames[categoriaActual];
    dom.tituloJuego.textContent = `🎮 ${juego.title}`;
    dom.contenidoJuego.innerHTML = `<p style="font-size: 1.05em; line-height: 1.6; color: #e0f4ff;">${juego.description}</p>`;
    renderGameStage(juego, dom.generalGameStage, dom.juegoProgresoFill, false);
}

function mostrarJuegoEspecifico() {
    dom.juegoEspecifico.style.display = 'block';
    const juego = getSpecificGame();
    dom.tituloJuegoEsp.textContent = `🎮 ${juego.title}`;
    dom.contenidoJuegoEsp.innerHTML = `<p style="font-size: 1.05em; line-height: 1.6; color: #e0f4ff;">${juego.description}</p>`;
    renderGameStage(juego, dom.specificGameStage, dom.juegoProgresoFillEsp, true);
}

function getSpecificGame() {
    const configuracion = specificGames[categoriaActual];
    return configuracion && configuracion[temaActual] ? configuracion[temaActual] : {
        title: 'Juego Específico',
        description: 'Este juego se adapta a la categoría y al tema seleccionado.',
        type: 'collect',
        items: [
            { id: 'item1', label: 'Acción interactiva correcta', correct: true },
            { id: 'item2', label: 'Acción errónea', correct: false }
        ]
    };
}

function renderGameStage(game, stageElement, progressFill, isSpecific) {
    stageElement.innerHTML = '';
    currentGame = game;
    gameProgress = 0;
    selectedMatch = null;

    if (game.type === 'drag-category') {
        renderDragCategoryGame(game, stageElement, progressFill);
    } else if (game.type === 'energy-quest') {
        renderEnergyQuestGame(game, stageElement, progressFill);
    } else if (game.type === 'collect-zones') {
        renderCollectZonesGame(game, stageElement, progressFill);
    } else if (game.type === 'collect') {
        renderCollectGame(game, stageElement, progressFill);
    } else if (game.type === 'match') {
        renderMatchGame(game, stageElement, progressFill);
    } else if (game.type === 'sequence') {
        renderSequenceGame(game, stageElement, progressFill);
    } else if (game.type === 'repair') {
        renderRepairGame(game, stageElement, progressFill);
    } else if (game.type === 'hybrid-raid') {
        renderHybridRaidGame(game, stageElement, progressFill);
    } else if (game.type === 'logic-raid') {
        renderLogicRaidGame(game, stageElement, progressFill);
    } else if (game.type === 'quiz-types') {
        renderQuizTypesGame(game, stageElement, progressFill);
    } else if (game.type === 'quiz-protocols') {
        renderQuizProtocolsGame(game, stageElement, progressFill);
    } else if (game.type === 'sopa-letras') {
        // Separar HTML y script usando template string
        const tempContainer = document.createElement('div');
        tempContainer.innerHTML = game.htmlContent;
        
        // Extraer el script
        const scriptTag = tempContainer.querySelector('script');
        const scriptCode = scriptTag ? scriptTag.textContent : '';
        
        // Limpiar el contenedor
        stageElement.innerHTML = '';
        
        // Copiar el style y el div principal al contenedor
        const styles = tempContainer.querySelectorAll('style');
        const divPrincipal = tempContainer.querySelector('.sopa-game');
        
        if (styles.length > 0) {
            styles.forEach(style => {
                stageElement.appendChild(style.cloneNode(true));
            });
        }
        
        if (divPrincipal) {
            stageElement.appendChild(divPrincipal.cloneNode(true));
        }
        
        // Ejecutar el script después de que el DOM esté listo
        if (scriptCode) {
            setTimeout(() => {
                try {
                    new Function(scriptCode)();
                } catch (error) {
                    console.error('Error ejecutando script de sopa de letras:', error);
                }
            }, 0);
        }
    } else if (game.type === 'culebrita-navegador') {
        // Separar HTML y script del juego de navegador
        const tempContainer = document.createElement('div');
        tempContainer.innerHTML = game.htmlContent;
        
        // Extraer el script
        const scriptTag = tempContainer.querySelector('script');
        const scriptCode = scriptTag ? scriptTag.textContent : '';
        
        // Limpiar el contenedor
        stageElement.innerHTML = '';
        
        // Copiar el style y el div principal al contenedor
        const styles = tempContainer.querySelectorAll('style');
        const divPrincipal = tempContainer.querySelector('.nav-game-wrapper');
        
        if (styles.length > 0) {
            styles.forEach(style => {
                stageElement.appendChild(style.cloneNode(true));
            });
        }
        
        if (divPrincipal) {
            stageElement.appendChild(divPrincipal.cloneNode(true));
        }
        
        // Ejecutar el script después de que el DOM esté listo
        if (scriptCode) {
            setTimeout(() => {
                try {
                    new Function(scriptCode)();
                } catch (error) {
                    console.error('Error ejecutando script del navegador:', error);
                }
            }, 0);
        }
    } else if (game.type === 'memorama') {
        renderMemorama(game, stageElement, progressFill, isSpecific);
    } else if (game.type === 'external-game') {
        // Crear un contenedor que ocupe todo el espacio disponible
        stageElement.style.display = 'flex';
        stageElement.style.alignItems = 'stretch';
        stageElement.style.justifyContent = 'stretch';
        
        const iframeContainer = document.createElement('div');
        iframeContainer.style.width = '100%';
        iframeContainer.style.height = '100%';
        iframeContainer.style.minHeight = '500px';
        iframeContainer.style.border = 'none';
        iframeContainer.style.overflow = 'hidden';
        iframeContainer.style.display = 'flex';
        iframeContainer.style.alignItems = 'stretch';
        iframeContainer.style.justifyContent = 'stretch';
        
        const iframe = document.createElement('iframe');
        iframe.src = game.src;
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.minHeight = '500px';
        iframe.style.border = 'none';
        iframe.style.display = 'block';
        iframe.style.flex = '1';
        iframe.allowFullscreen = true;
        
        iframeContainer.appendChild(iframe);
        stageElement.appendChild(iframeContainer);
    } else {
        stageElement.innerHTML = '<p>Juego en construcción.</p>';
    }

    stageElement.focus();
}

function renderDragCategoryGame(game, stageElement, progressFill) {
    const items = shuffleArray(game.items);
    const zones = shuffleArray(game.zones);
    const cardsHtml = items.map((item) => `
        <div class="drag-card" draggable="true" data-target="${item.target}" id="card-${item.id}">${item.label}</div>
    `).join('');

    const zonesHtml = zones.map((zone) => `
        <div class="drop-zone" data-zone="${zone.key}">
            <h3>${zone.label}</h3>
            <span class="zone-hint">Suelta aquí</span>
        </div>
    `).join('');

    stageElement.innerHTML = `
        <div class="game-info-panel" style="margin-bottom: 12px; padding: 12px;">
            <p style="font-size: 0.95rem; margin: 0;">Arrastra cada bloque con la ruta correcta.</p>
        </div>
        <div class="game-board game-grid-double" style="gap: 12px;">
            <div class="drag-pile" id="drag-pile" style="display: flex; flex-wrap: wrap; gap: 8px; padding: 12px; background: rgba(102, 126, 234, 0.05); border-radius: 12px; min-height: auto;">${cardsHtml}</div>
            <div class="drop-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px;">${zonesHtml}</div>
        </div>
        <div class="completed-cards-section" id="completed-section" style="display:none; margin-top: 12px; padding: 12px; background: rgba(0, 166, 81, 0.1); border-radius: 12px; border: 2px solid #00a651;">
            <h3 style="color: #00a651; margin: 0 0 10px 0; font-size: 0.9rem;">✓ Completadas</h3>
            <div class="completed-cards" id="completed-cards" style="display: flex; flex-wrap: wrap; gap: 8px;"></div>
        </div>
        <div class="game-status" style="margin-top: 12px;">
            <div class="status-row" style="font-size: 0.9rem;"><span>Progreso:</span> <strong><span id="game-count">0</span> / ${game.items.length}</strong></div>
            <div class="game-progress" style="margin-top: 8px;"><div class="progress-meter"><div class="progress-fill"></div></div></div>
        </div>
    `;

    const progressMeter = stageElement.querySelector('.progress-fill');
    const gameCount = stageElement.querySelector('#game-count');
    const dropZones = stageElement.querySelectorAll('.drop-zone');
    const cards = stageElement.querySelectorAll('.drag-card');
    const completedSection = stageElement.querySelector('#completed-section');
    const completedCardsContainer = stageElement.querySelector('#completed-cards');
    const dragPile = stageElement.querySelector('#drag-pile');

    cards.forEach((card) => {
        card.addEventListener('dragstart', (event) => {
            event.dataTransfer.setData('text/plain', card.id);
            event.dataTransfer.effectAllowed = 'move';
        });
    });

    dropZones.forEach((zone) => {
        zone.addEventListener('dragover', (event) => {
            event.preventDefault();
            zone.classList.add('active');
        });

        zone.addEventListener('dragleave', () => {
            zone.classList.remove('active');
        });

        zone.addEventListener('drop', (event) => {
            event.preventDefault();
            zone.classList.remove('active');
            const zoneKey = zone.dataset.zone;
            const draggedId = event.dataTransfer.getData('text/plain');
            const dragged = draggedId ? stageElement.querySelector(`#${draggedId}`) : null;
            if (!dragged || dragged.classList.contains('placed')) return;

            if (dragged.dataset.target === zoneKey) {
                dragged.classList.add('placed', 'correct');
                dragged.draggable = false;
                dragged.style.opacity = '0.75';
                dragged.style.fontSize = '0.82rem';
                dragged.style.padding = '8px 10px';

                const zoneContent = document.createElement('div');
                zoneContent.setAttribute('data-zone-content', dragged.id);
                zoneContent.style.cssText = 'padding: 8px; background: rgba(0, 166, 81, 0.18); border-radius: 8px; color: #00a651; font-weight: 600; text-align: center; font-size: 0.82rem; border: 1px solid rgba(0, 166, 81, 0.35);';
                zoneContent.textContent = dragged.textContent.trim() + ' ✓';

                const hint = zone.querySelector('.zone-hint');
                if (hint) hint.style.display = 'none';
                zone.appendChild(zoneContent);

                completedCardsContainer.appendChild(dragged);
                completedSection.style.display = 'block';

                gameProgress += 1;
                gameCount.textContent = gameProgress;
                progressMeter.style.width = `${(gameProgress / game.items.length) * 100}%`;
                mostrarFeedback(gameProgress === game.items.length, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
            } else {
                dragged.classList.add('incorrect');
                setTimeout(() => dragged.classList.remove('incorrect'), 700);
                mostrarFeedback(false, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
            }
        });
    });
}

function renderEnergyQuestGame(game, stageElement, progressFill) {
    const buttonsHtml = shuffleArray(game.zones).map((zone) => `
        <button class="game-action-button energy-button" data-zone="${zone.key}" data-reward="${zone.reward}">${zone.label}</button>
    `).join('');

    const requiredCount = game.zones.filter((zone) => zone.required).length;

    stageElement.innerHTML = `
        <div class="game-info-panel">
            <p>¿Qué elementos construyen una experiencia interactiva real? Elige solo las opciones que permiten que el usuario actúe y reciba respuesta.</p>
            <div class="game-hint">${game.description}</div>
        </div>
        <div class="game-action-row">${buttonsHtml}</div>
        <div class="game-status">
            <div class="status-row"><span>Protocolos activos:</span> <strong><span id="game-count">0</span> / ${requiredCount}</strong></div>
            <div class="game-messages" id="game-messages">Pulsa las zonas correctas y no te dejes engañar por lo visual.</div>
            <div class="game-progress"><div class="progress-meter"><div class="progress-fill"></div></div></div>
        </div>
    `;

    const gameCount = stageElement.querySelector('#game-count');
    const gameMessages = stageElement.querySelector('#game-messages');
    const buttons = stageElement.querySelectorAll('.energy-button');
    const collected = new Set();
    let correctCollected = 0;
    let finished = false;

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            if (finished || button.disabled) return;
            const key = button.dataset.zone;
            const zone = game.zones.find((item) => item.key === key);
            button.disabled = true;
            button.classList.add('selected');

            if (zone.required) {
                button.classList.add('correct');
                button.textContent = `${zone.label} ✓`;
                collected.add(key);
                correctCollected += 1;
                gameCount.textContent = correctCollected;
                stageElement.querySelector('.progress-fill').style.width = `${(correctCollected / requiredCount) * 100}%`;
                gameMessages.textContent = `¡Correcto! Obtuviste ${zone.reward}. ${zone.hint}`;
                if (correctCollected === requiredCount) {
                    finished = true;
                    mostrarFeedback(true, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
                }
            } else {
                button.classList.add('incorrect');
                button.textContent = `${zone.label} ✗`;
                gameMessages.textContent = `No es una zona interactiva real. ${zone.hint}`;
                mostrarFeedback(false, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
            }
        });
    });
}

function renderCollectZonesGame(game, stageElement, progressFill) {
    const zonesHtml = game.zones.map((zone) => `
        <button class="game-action-button" data-zone="${zone.key}">${zone.label}</button>
    `).join('');

    stageElement.innerHTML = `
        <div class="game-action-row">${zonesHtml}</div>
        <div class="game-status">
            <div>Fragmentos recogidos: <span id="game-count">0</span> / ${game.zones.length}</div>
            <div class="progress-meter"><div class="progress-fill"></div></div>
        </div>
    `;

    const progressMeter = stageElement.querySelector('.progress-fill');
    const gameCount = stageElement.querySelector('#game-count');
    const buttons = stageElement.querySelectorAll('.game-action-button');
    const collected = new Set();

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            const key = button.dataset.zone;
            if (!collected.has(key)) {
                collected.add(key);
                button.disabled = true;
                button.style.opacity = '0.6';
                button.textContent = `${button.textContent} ✓`;
                gameProgress = collected.size;
                gameCount.textContent = gameProgress;
                progressMeter.style.width = `${(gameProgress / game.zones.length) * 100}%`;
                if (gameProgress === game.zones.length) {
                    mostrarFeedback(true, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
                }
            }
        });
    });
}

function renderCollectGame(game, stageElement, progressFill) {
    const shuffledItems = shuffleArray(game.items);
    const itemsHtml = shuffledItems.map((item) => `
        <div class="game-item" data-id="${item.id}" data-correct="${item.correct}">${item.label}</div>
    `).join('');

    const instructions = game.instructions || 'Selecciona los elementos correctos para capturar las interacciones válidas.';

    stageElement.innerHTML = `
        <div class="game-instructions" style="margin-bottom: 16px; font-size: 1rem; color: #cce7ff;">
            ${instructions}
        </div>
        <div class="game-board">${itemsHtml}</div>
        <div class="game-status">
            <div>Puntos: <span id="game-count">0</span></div>
            <div><span id="game-messages">Selecciona los elementos correctos.</span></div>
        </div>
    `;

    const gameCount = stageElement.querySelector('#game-count');
    const gameMessages = stageElement.querySelector('#game-messages');
    const items = stageElement.querySelectorAll('.game-item');
    const correctCount = game.items.filter((item) => item.correct).length;
    let score = 0;
    let collected = 0;

    items.forEach((itemElement) => {
        itemElement.addEventListener('click', () => {
            const correct = itemElement.dataset.correct === 'true';
            if (itemElement.classList.contains('selected')) return;
            itemElement.classList.add('selected');
            if (correct) {
                itemElement.style.borderColor = '#00d962';
                itemElement.style.background = 'rgba(0, 166, 81, 0.18)';
                score += 10;
                collected += 1;
                gameMessages.textContent = '¡Correcto! Sigue encontrando elementos.';
            } else {
                itemElement.style.borderColor = '#e71c3c';
                itemElement.style.background = 'rgba(231, 28, 60, 0.18)';
                score -= 5;
                gameMessages.textContent = 'Ese elemento no corresponde. Sigue adelante.';
            }
            gameCount.textContent = Math.max(score, 0);
            if (collected === correctCount) {
                mostrarFeedback(true, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
            }
        });
    });
}

function renderMatchGame(game, stageElement, progressFill) {
    const leftHtml = game.pairs.map((pair, index) => `
        <div class="match-card" data-side="left" data-index="${index}">${pair.left}</div>
    `).join('');

    const rightHtml = shuffleArray(game.pairs).map((pair, index) => `
        <div class="match-card" data-side="right" data-index="${index}">${pair.right}</div>
    `).join('');

    const instructions = game.instructions || 'Relaciona los pares correctos.';
    stageElement.innerHTML = `
        <div class="game-instructions" style="margin-bottom: 16px; font-size: 1rem; color: #cce7ff;">
            ${instructions}
        </div>
        <div class="game-board">
            <div>${leftHtml}</div>
            <div>${rightHtml}</div>
        </div>
        <div class="game-status">Relaciona los pares correctos.</div>
    `;

    const leftCards = stageElement.querySelectorAll('.match-card[data-side="left"]');
    const rightCards = stageElement.querySelectorAll('.match-card[data-side="right"]');
    const totalPairs = game.pairs.length;
    let matched = 0;

    leftCards.forEach((card) => {
        card.addEventListener('click', () => seleccionarMatchCard(card, stageElement, game, rightCards, () => {
            matched += 1;
            if (matched === totalPairs) {
                mostrarFeedback(true, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
            }
        }));
    });
    rightCards.forEach((card) => {
        card.addEventListener('click', () => seleccionarMatchCard(card, stageElement, game, leftCards, () => {
            matched += 1;
            if (matched === totalPairs) {
                mostrarFeedback(true, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
            }
        }));
    });
}

function seleccionarMatchCard(card, stageElement, game, opposingCards, onMatch) {
    if (card.classList.contains('matched')) return;
    if (!selectedMatch) {
        selectedMatch = card;
        card.style.borderColor = '#00d4ff';
        card.style.background = 'rgba(0, 212, 255, 0.14)';
        return;
    }

    if (selectedMatch === card) return;

    const leftCard = selectedMatch.dataset.side === 'left' ? selectedMatch : card;
    const rightCard = selectedMatch.dataset.side === 'right' ? selectedMatch : card;

    if (leftCard.dataset.side === rightCard.dataset.side) {
        selectedMatch.style.borderColor = '#555';
        selectedMatch.style.background = 'rgba(0, 212, 255, 0.12)';
        selectedMatch = card;
        return;
    }

    const leftText = leftCard.textContent.trim();
    const rightText = rightCard.textContent.trim();
    const pair = game.pairs.find((item) => item.left === leftText);
    if (pair && pair.right === rightText) {
        leftCard.classList.add('matched');
        rightCard.classList.add('matched');
        leftCard.style.borderColor = '#00d962';
        rightCard.style.borderColor = '#00d962';
        leftCard.style.background = 'rgba(0, 166, 81, 0.18)';
        rightCard.style.background = 'rgba(0, 166, 81, 0.18)';
        onMatch();
    } else {
        leftCard.style.borderColor = '#e71c3c';
        rightCard.style.borderColor = '#e71c3c';
        leftCard.style.background = 'rgba(231, 28, 60, 0.18)';
        rightCard.style.background = 'rgba(231, 28, 60, 0.18)';
        setTimeout(() => {
            if (!leftCard.classList.contains('matched')) {
                leftCard.style.borderColor = '#555';
                leftCard.style.background = 'rgba(0, 212, 255, 0.12)';
            }
            if (!rightCard.classList.contains('matched')) {
                rightCard.style.borderColor = '#555';
                rightCard.style.background = 'rgba(0, 212, 255, 0.12)';
            }
        }, 800);
    }

    selectedMatch = null;
}

function renderSequenceGame(game, stageElement, progressFill) {
    const items = shuffleArray(game.items.map((item) => ({ ...item })));
    stageElement.innerHTML = `
        <div class="game-info-panel">
            <p>Construye la secuencia correcta paso a paso para activar el protocolo.</p>
        </div>
        <div class="game-status">
            <div class="status-row"><span>Sigue la ruta:</span> <strong><span id="game-count">0</span> / ${game.items.length}</strong></div>
            <div class="game-messages" id="sequence-message">Selecciona el primer paso correcto.</div>
            <div class="game-progress"><div class="progress-meter"><div class="progress-fill"></div></div></div>
        </div>
        <div class="sequence-track"></div>
        <div class="game-board">${items.map((item) => `<div class="drag-card sequence-card" data-order="${item.order}" id="card-${item.id}">${item.label}</div>`).join('')}</div>
    `;

    const sequenceTrack = stageElement.querySelector('.sequence-track');
    const gameCount = stageElement.querySelector('#game-count');
    const gameMessage = stageElement.querySelector('#sequence-message');
    const cards = stageElement.querySelectorAll('.sequence-card');
    const progress = stageElement.querySelector('.progress-fill');
    let nextStep = 1;

    game.items.forEach((_, index) => {
        const slot = document.createElement('div');
        slot.className = 'step-slot';
        slot.dataset.step = index + 1;
        slot.innerHTML = `<span>Paso ${index + 1}</span><div class="step-value">Esperando...</div>`;
        sequenceTrack.appendChild(slot);
    });

    cards.forEach((card) => {
        card.addEventListener('click', () => {
            if (card.classList.contains('used')) return;
            const order = Number(card.dataset.order);
            if (order === nextStep) {
                const slot = sequenceTrack.querySelector(`.step-slot[data-step="${nextStep}"] .step-value`);
                slot.textContent = card.textContent;
                card.classList.add('used', 'correct');
                card.style.cursor = 'default';
                nextStep += 1;
                gameProgress += 1;
                gameCount.textContent = gameProgress;
                progress.style.width = `${(gameProgress / game.items.length) * 100}%`;
                gameMessage.textContent = '¡Buen trabajo! Continúa con el siguiente paso.';
                if (gameProgress === game.items.length) {
                    mostrarFeedback(true, dom.feedbackJuegoEsp);
                }
            } else {
                card.classList.add('incorrect');
                gameMessage.textContent = 'Ese paso no coincide con el orden actual. Revisa la ruta.';
                setTimeout(() => card.classList.remove('incorrect'), 700);
            }
        });
    });
}

function interleaveRepairModules(modules) {
    const required = shuffleArray(modules.filter((module) => module.required));
    const optional = shuffleArray(modules.filter((module) => !module.required));
    const ordered = [];

    while (required.length || optional.length) {
        if (required.length) ordered.push(required.shift());
        if (optional.length) ordered.push(optional.shift());
    }

    return ordered;
}

function renderLogicRaidGame(game, stageElement, progressFill) {
    const scenarios = shuffleArray(game.scenarios || []);
    let current = 0;
    let lives = game.lives || 5;
    let score = 0;

    function renderScenario(index) {
        const scenario = scenarios[index];
        if (!scenario) {
            stageElement.innerHTML = `
                <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; gap:16px; text-align:center; padding:18px;">
                    <div style="font-size:3rem;">🧠</div>
                    <h2 style="margin:0; color:#00d4ff; font-size:1.6rem;">¡Reto superado!</h2>
                    <p style="margin:0; color:#dff6ff; max-width:520px;">Resolviste ${score} decisiones críticas. La Trilogía Funcional quedó reconstruida con criterio y pensamiento.</p>
                    <div class="game-progress" style="width:100%; max-width:420px;"><div class="progress-meter"><div class="progress-fill" style="width:100%"></div></div></div>
                </div>
            `;
            mostrarFeedback(true, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
            return;
        }

        const optionsHtml = scenario.options.map((option, optionIndex) => `
            <button class="logic-btn" data-index="${optionIndex}" style="padding:12px; border-radius:12px; background: rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.15); color:#eff9ff; cursor:pointer; text-align:left; font-size:0.95rem;">${option}</button>
        `).join('');

        stageElement.innerHTML = `
            <div style="display:flex; flex-direction:column; gap:12px; height:100%; padding:10px 6px 0; box-sizing:border-box;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; background:rgba(0,212,255,0.08); border:1px solid rgba(0,212,255,0.18); border-radius:12px; padding:10px 12px; font-size:0.88rem; color:#dff6ff;">
                    <span>🧠 Pensamiento: ${'⭐'.repeat(lives)}</span>
                    <span>✅ Aciertos: ${score}</span>
                    <span>Escenario ${index + 1}/${scenarios.length}</span>
                </div>
                <div class="game-progress" style="width:100%;"><div class="progress-meter"><div class="progress-fill" style="width:${((index + 1) / scenarios.length) * 100}%"></div></div></div>
                <div style="background:linear-gradient(135deg, rgba(102,126,234,0.18), rgba(118,75,162,0.18)); border:1px solid rgba(102,126,234,0.3); border-radius:16px; padding:14px; color:#fff; font-size:1rem; line-height:1.5;">${scenario.prompt}</div>
                <div style="display:grid; gap:8px;">${optionsHtml}</div>
                <div id="logic-msg" style="min-height:22px; color:#dff6ff; font-size:0.95rem;">Selecciona la opción que mejor resuelve el problema.</div>
            </div>
        `;

        const buttons = stageElement.querySelectorAll('.logic-btn');
        const msg = stageElement.querySelector('#logic-msg');

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const chosen = Number(btn.dataset.index);
                const isCorrect = chosen === scenario.correct;

                if (isCorrect) {
                    score += 1;
                    btn.style.background = 'rgba(0,166,81,0.18)';
                    btn.style.borderColor = '#00d962';
                    msg.textContent = '✓ Correcto. ' + (scenario.tip || '');
                    buttons.forEach((b) => b.disabled = true);
                    setTimeout(() => {
                        current += 1;
                        renderScenario(current);
                    }, 900);
                } else {
                    lives -= 1;
                    btn.style.background = 'rgba(255, 189, 89, 0.14)';
                    btn.style.borderColor = '#ffc857';
                    msg.textContent = '⚠️ Esa opción no resuelve el problema con suficiente criterio.';
                    if (lives <= 0) {
                        stageElement.innerHTML = `
                            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; gap:18px; text-align:center; padding:18px;">
                                <div style="font-size:3rem;">🧩</div>
                                <h2 style="margin:0; color:#ffc857; font-size:1.6rem;">Se bloqueó el sistema</h2>
                                <p style="margin:0; color:#dff6ff; max-width:480px;">Te faltó criterio para encontrar la solución. Reintenta y reconstruye la lógica.</p>
                            </div>
                        `;
                        mostrarFeedback(false, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
                        return;
                    }
                    setTimeout(() => {
                        buttons.forEach((b) => b.disabled = false);
                        btn.style.background = 'rgba(255,255,255,0.08)';
                        btn.style.borderColor = 'rgba(255,255,255,0.15)';
                        msg.textContent = 'Revisa la decisión. Te quedan ' + lives + ' oportunidades de pensamiento.';
                    }, 700);
                }
            });
        });
    }

    renderScenario(0);
}

function renderHybridRaidGame(game, stageElement, progressFill) {
    const rounds = shuffleArray(game.rounds || []);
    let current = 0;
    let score = 0;
    let lives = game.lives || 4;

    function renderRound(index) {
        const round = rounds[index];
        if (!round) {
            stageElement.innerHTML = `
                <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; gap:18px; text-align:center; padding:18px;">
                    <div style="font-size:3rem;">🚀</div>
                    <h2 style="margin:0; color:#00d4ff; font-size:1.6rem;">¡Misión cumplida!</h2>
                    <p style="margin:0; color:#dff6ff; max-width:500px;">Aciertas ${score} de ${rounds.length} escenarios. Has demostrado dominio real sobre la administración de medios.</p>
                    <div class="game-progress" style="width:100%; max-width:420px;"><div class="progress-meter"><div class="progress-fill" style="width:100%"></div></div></div>
                </div>
            `;
            mostrarFeedback(true, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
            return;
        }

        const optionsHtml = round.options.map((option, optionIndex) => `
            <button class="hybrid-btn" data-index="${optionIndex}" style="padding:12px; border-radius:12px; background: rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.15); color:#eff9ff; cursor:pointer; text-align:left; font-size:0.95rem;">${option}</button>
        `).join('');

        stageElement.innerHTML = `
            <div style="display:flex; flex-direction:column; gap:14px; height:100%; padding:10px 6px 0; box-sizing:border-box;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; background:rgba(0,212,255,0.08); border:1px solid rgba(0,212,255,0.18); border-radius:12px; padding:10px 12px; font-size:0.9rem; color:#dff6ff;">
                    <span>⚡ Energía: ${'🔋'.repeat(lives)}</span>
                    <span>🎯 Puntos: ${score}</span>
                    <span>Escenario ${index + 1}/${rounds.length}</span>
                </div>
                <div class="game-progress" style="width:100%;"><div class="progress-meter"><div class="progress-fill" style="width:${((index + 1) / rounds.length) * 100}%"></div></div></div>
                <div style="background:linear-gradient(135deg, rgba(102,126,234,0.18), rgba(118,75,162,0.18)); border:1px solid rgba(102,126,234,0.3); border-radius:16px; padding:14px; color:#fff; font-size:1rem; line-height:1.5;">${round.prompt}</div>
                <div style="display:grid; gap:8px;">${optionsHtml}</div>
                <div id="hybrid-msg" style="min-height:22px; color:#dff6ff; font-size:0.95rem;">Elige la opción más adecuada para avanzar.</div>
            </div>
        `;

        const buttons = stageElement.querySelectorAll('.hybrid-btn');
        const msg = stageElement.querySelector('#hybrid-msg');

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const chosen = Number(btn.dataset.index);
                const isCorrect = chosen === round.correct;
                if (isCorrect) {
                    score += 1;
                    btn.style.background = 'rgba(0,166,81,0.18)';
                    btn.style.borderColor = '#00d962';
                    btn.style.color = '#ffffff';
                    msg.textContent = '✓ Correcto. ' + (round.tip || '');
                    buttons.forEach((b) => b.disabled = true);
                    setTimeout(() => {
                        current += 1;
                        renderRound(current);
                    }, 900);
                } else {
                    lives -= 1;
                    btn.style.background = 'rgba(255, 189, 89, 0.14)';
                    btn.style.borderColor = '#ffc857';
                    btn.style.color = '#fff';
                    msg.textContent = '⚠️ Esa decisión debilita la misión. Revisa el criterio y sigue.';
                    if (lives <= 0) {
                        stageElement.innerHTML = `
                            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; gap:18px; text-align:center; padding:18px;">
                                <div style="font-size:3rem;">💥</div>
                                <h2 style="margin:0; color:#ffc857; font-size:1.6rem;">Energía agotada</h2>
                                <p style="margin:0; color:#dff6ff; max-width:480px;">La misión terminó antes de tiempo. Reintenta con más criterio de gestión.</p>
                            </div>
                        `;
                        mostrarFeedback(false, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
                        return;
                    }
                    setTimeout(() => {
                        buttons.forEach((b) => b.disabled = false);
                        btn.style.background = 'rgba(255,255,255,0.08)';
                        btn.style.borderColor = 'rgba(255,255,255,0.15)';
                        msg.textContent = 'Elige otra opción. Te quedan ' + lives + ' energías.';
                    }, 700);
                }
            });
        });
    }

    renderRound(0);
}

function renderRepairGame(game, stageElement, progressFill) {
    const requiredCount = game.modules.filter((module) => module.required).length;
    const orderedModules = interleaveRepairModules(game.modules);
    stageElement.innerHTML = `
        <div class="game-info-panel">
            <p>Elige solo los protocolos correctos e ignora los módulos equivocados para restaurar la consola.</p>
        </div>
        <div class="game-board repair-grid">${orderedModules.map((module) => `
            <div class="repair-card" data-id="${module.id}">
                <div class="repair-title">${module.label}</div>
                <div class="repair-hint">${module.hint || 'Presiona para activar el módulo.'}</div>
                <button class="game-action-button" data-id="${module.id}">Activar</button>
            </div>
        `).join('')}</div>
        <div class="game-status">
            <div class="status-row"><span>Protocolos correctos:</span> <strong><span id="game-count">0</span> / ${requiredCount}</strong></div>
            <div class="game-messages" id="repair-message">Selecciona los protocolos válidos y evita los que dañan el sistema.</div>
            <div class="game-progress"><div class="progress-meter"><div class="progress-fill"></div></div></div>
        </div>
    `;

    const buttons = stageElement.querySelectorAll('.game-action-button');
    const gameCount = stageElement.querySelector('#game-count');
    const gameMessage = stageElement.querySelector('#repair-message');
    const progressMeter = stageElement.querySelector('.progress-fill');
    let repaired = 0;
    let gameCompleted = false;

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            if (gameCompleted) return;
            const id = button.dataset.id;
            const module = game.modules.find((module) => module.id === id);
            const card = stageElement.querySelector(`.repair-card[data-id="${id}"]`);
            if (!module || card.classList.contains('selected')) return;

            card.classList.add('selected');
            button.disabled = true;

            if (module.required) {
                card.classList.add('correct');
                card.style.background = 'linear-gradient(135deg, rgba(0, 166, 81, 0.18), rgba(0, 212, 255, 0.12))';
                card.style.borderColor = '#00d962';
                button.textContent = 'Activo';
                repaired += 1;
                gameCount.textContent = repaired;
                progressMeter.style.width = `${(repaired / requiredCount) * 100}%`;
                gameMessage.textContent = `Circuito ${module.label} conectado correctamente.`;
                if (repaired === requiredCount) {
                    gameCompleted = true;
                    mostrarFeedback(true, dom.feedbackJuegoEsp);
                }
            } else {
                card.classList.add('incorrect');
                card.style.background = 'linear-gradient(135deg, rgba(210, 34, 56, 0.18), rgba(255, 78, 123, 0.12))';
                card.style.borderColor = '#ff4f6d';
                button.textContent = 'Error';
                gameMessage.textContent = `⚠️ ${module.label} no forma parte del protocolo ideal. Revisa otra opción.`;
                mostrarFeedback(false, dom.feedbackJuegoEsp);
            }
        });
    });
}

function renderQuizTypesGame(game, stageElement, progressFill) {
    let currentIndex = 0;
    const totalChallenges = game.challenges.length;
    
    function showChallenge(index) {
        const challenge = game.challenges[index];
        const buttonsHtml = shuffleArray(game.types).map((type) => `
            <button class="quiz-type-btn" data-type="${type}">${type}</button>
        `).join('');

        stageElement.innerHTML = `
            <div class="quiz-container" style="padding: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; gap: 20px;">
                <div class="quiz-header" style="width: 100%; text-align: center;">
                    <div style="font-size: 0.95rem; color: #667eea; margin-bottom: 10px; font-weight: 600;">
                        Reto <span id="challenge-count">${index + 1}</span> de <span>${totalChallenges}</span>
                    </div>
                    <div class="game-progress" style="margin-bottom: 15px;">
                        <div class="progress-meter"><div class="progress-fill" style="width: ${(index / totalChallenges) * 100}%"></div></div>
                    </div>
                </div>
                
                <div class="quiz-example" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 25px; border-radius: 15px; text-align: center; font-size: 1.1rem; line-height: 1.6; max-width: 600px; box-shadow: 0 10px 30px rgba(102, 126, 234, 0.2);">
                    ${challenge.example}
                </div>
                
                <div class="quiz-question" style="color: #555; font-size: 0.95rem; margin: 10px 0;">
                    ¿Qué tipo de navegación es?
                </div>
                
                <div class="quiz-options" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; width: 100%; max-width: 650px;">
                    ${buttonsHtml}
                </div>
                
                <div id="quiz-feedback" style="min-height: 30px; font-weight: 600; text-align: center; font-size: 1rem;"></div>
            </div>
        `;

        const buttons = stageElement.querySelectorAll('.quiz-type-btn');
        const feedbackEl = stageElement.querySelector('#quiz-feedback');

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const selected = btn.dataset.type;
                const isCorrect = selected === challenge.correct;

                if (isCorrect) {
                    btn.style.cssText = 'background: #00a651; color: white; border: 2px solid #00a651;';
                    feedbackEl.textContent = '✓ ¡Correcto!';
                    feedbackEl.style.color = '#00a651';
                    
                    buttons.forEach(b => b.disabled = true);
                    
                    setTimeout(() => {
                        currentIndex++;
                        if (currentIndex < totalChallenges) {
                            showChallenge(currentIndex);
                        } else {
                            showCompletion();
                        }
                    }, 1200);
                } else {
                    btn.style.cssText = 'background: #e71c3c; color: white; border: 2px solid #e71c3c;';
                    feedbackEl.textContent = '✗ Intenta de nuevo';
                    feedbackEl.style.color = '#e71c3c';
                    
                    setTimeout(() => {
                        btn.style.cssText = '';
                        feedbackEl.textContent = '';
                    }, 800);
                }
            });
        });
    }

    function showCompletion() {
        stageElement.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; gap: 20px; padding: 40px; text-align: center;">
                <div style="font-size: 3.5rem; margin-bottom: 20px;">🎉</div>
                <h2 style="color: #667eea; font-size: 2rem; margin: 0;">¡Ganaste!</h2>
                <p style="color: #555; font-size: 1.1rem; margin: 10px 0;">Identificaste correctamente todos los tipos de navegación.</p>
                <div class="game-progress" style="width: 100%; max-width: 400px; margin-top: 20px;">
                    <div class="progress-meter"><div class="progress-fill" style="width: 100%;"></div></div>
                </div>
            </div>
        `;
        
        gameProgress = totalChallenges;
        mostrarFeedback(true, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
    }

    showChallenge(0);
}

function renderQuizProtocolsGame(game, stageElement, progressFill) {
    let currentLevel = 0;
    let lives = 5;
    const totalLevels = game.questions.length;
    
    function render() {
        if (lives <= 0) {
            stageElement.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; gap: 20px; padding: 40px; text-align: center;">
                    <div style="font-size: 3.5rem; margin-bottom: 20px;">💔</div>
                    <h2 style="color: #e71c3c; font-size: 2rem; margin: 0;">¡GAME OVER!</h2>
                    <p style="color: #555; font-size: 1.1rem; margin: 10px 0;">Te quedaste sin vidas. Llegaste al nivel ${currentLevel + 1}.</p>
                    <button id="restart-btn" style="padding: 12px 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; border-radius: 25px; cursor: pointer; font-weight: 600; margin-top: 20px;">Reintentar</button>
                </div>
            `;
            stageElement.querySelector('#restart-btn').addEventListener('click', () => {
                currentLevel = 0;
                lives = 5;
                render();
            });
            mostrarFeedback(false, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
            return;
        }
        
        if (currentLevel >= totalLevels) {
            stageElement.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; gap: 20px; padding: 40px; text-align: center;">
                    <div style="font-size: 3.5rem; margin-bottom: 20px;">🎉</div>
                    <h2 style="color: #667eea; font-size: 2rem; margin: 0;">¡VICTORIA!</h2>
                    <p style="color: #555; font-size: 1.1rem; margin: 10px 0;">¡Eres un Maestro de la Navegación!</p>
                    <p style="color: #00a651; font-size: 1rem;">Con ${lives} vidas restantes</p>
                    <div class="game-progress" style="width: 100%; max-width: 400px; margin-top: 20px;">
                        <div class="progress-meter"><div class="progress-fill" style="width: 100%;"></div></div>
                    </div>
                </div>
            `;
            gameProgress = totalLevels;
            mostrarFeedback(true, isSpecific(game) ? dom.feedbackJuegoEsp : dom.feedbackJuego);
            return;
        }
        
        const question = game.questions[currentLevel];
        const livesDisplay = '❤️'.repeat(lives);
        const optionsHtml = shuffleArray(game.options).map((opt) => `
            <button class="protocol-btn" data-answer="${opt}">${opt}</button>
        `).join('');
        
        stageElement.innerHTML = `
            <div style="padding: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; gap: 15px;">
                <div style="width: 100%; display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding: 15px; background: rgba(102, 126, 234, 0.1); border-radius: 12px;">
                    <div style="font-size: 1.4rem; color: #e71c3c;">${livesDisplay}</div>
                    <div style="color: #667eea; font-weight: 600;">Nivel ${currentLevel + 1} / ${totalLevels}</div>
                </div>
                
                <div class="game-progress" style="width: 100%; margin-bottom: 10px;">
                    <div class="progress-meter"><div class="progress-fill" style="width: ${(currentLevel / totalLevels) * 100}%"></div></div>
                </div>
                
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 25px; border-radius: 15px; text-align: center; font-size: 1.1rem; line-height: 1.6; max-width: 100%;">
                    ${question.q}
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; width: 100%; max-width: 650px;">
                    ${optionsHtml}
                </div>
                
                <div id="protocol-feedback" style="min-height: 30px; font-weight: 600; text-align: center; font-size: 1rem;"></div>
            </div>
        `;
        
        const buttons = stageElement.querySelectorAll('.protocol-btn');
        const feedbackEl = stageElement.querySelector('#protocol-feedback');
        
        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const selected = btn.dataset.answer;
                const isCorrect = selected === question.a;
                
                if (isCorrect) {
                    btn.style.cssText = 'background: #00a651; color: white; border: 2px solid #00a651;';
                    feedbackEl.textContent = '✓ ¡Correcto!';
                    feedbackEl.style.color = '#00a651';
                    
                    buttons.forEach(b => b.disabled = true);
                    
                    setTimeout(() => {
                        currentLevel++;
                        render();
                    }, 1000);
                } else {
                    lives--;
                    btn.style.cssText = 'background: #e71c3c; color: white; border: 2px solid #e71c3c;';
                    feedbackEl.textContent = '✗ Respuesta incorrecta. Perdiste una vida.';
                    feedbackEl.style.color = '#e71c3c';
                    
                    buttons.forEach(b => b.disabled = true);
                    
                    setTimeout(() => {
                        render();
                    }, 1200);
                }
            });
        });
    }
    
    render();
}

function mostrarFeedback(correct, feedbackElement) {
    if (feedbackElement.hideTimeout) {
        clearTimeout(feedbackElement.hideTimeout);
        feedbackElement.hideTimeout = null;
    }

    feedbackElement.style.display = '';
    feedbackElement.className = correct ? 'feedback-section feedback-correcto' : 'feedback-section feedback-incorrecto';
    feedbackElement.innerHTML = correct
        ? '🎉 ¡Nivel completado! Usa MENU para volver o L2/R2 para explorar otro juego.'
        : '⚠️ Acción incorrecta. Prueba otra vez o usa MENU para regresar.';

    feedbackElement.hideTimeout = setTimeout(() => {
        feedbackElement.style.display = 'none';
        feedbackElement.className = 'feedback-section';
        feedbackElement.innerHTML = '';
        feedbackElement.hideTimeout = null;
    }, 5000);
}

function renderMemorama(game, stageElement, progressFill, isSpecific) {
    const pairsData = [
        { id: 1, concept: "Trilogía funcional", definition: "Idea de diseño que divide el contenido en información, interacción y control" },
        { id: 2, concept: "Arquitectura", definition: "Forma en que se organiza y presenta el contenido" },
        { id: 3, concept: "Interacción", definition: "Cómo el usuario participa o responde frente a la información" },
        { id: 4, concept: "Gestión", definition: "Cómo se accede, administra y controla el recurso" },
        { id: 5, concept: "Información", definition: "Presenta contenidos y temas al usuario" }
    ];

    stageElement.innerHTML = `
        <style>
            #mem-wrapper { width: 100% !important; height: 100% !important; display: flex !important; flex-direction: column !important; background-color: white !important; min-height: 400px !important; }
            .memorama-overlay { position: relative !important; width: 100% !important; display: flex !important; flex-direction: column !important; justify-content: center !important; align-items: center !important; text-align: center !important; padding: 15px 20px !important; box-sizing: border-box !important; z-index: 10 !important; background: white !important; }
            .memorama-overlay.hidden { display: none !important; }
            .memorama-h1 { color: #6a1b9a !important; font-size: 2em !important; margin: 5px 0 !important; font-family: Arial, sans-serif !important; }
            .memorama-p { font-size: 1.1em !important; color: #555 !important; max-width: 700px !important; margin: 8px auto !important; line-height: 1.5 !important; font-family: Arial, sans-serif !important; }
            .memorama-btn { background-color: #8e24aa !important; color: white !important; border: none !important; padding: 12px 30px !important; font-size: 1.2em !important; border-radius: 50px !important; cursor: pointer !important; font-weight: bold !important; box-shadow: 0 5px 15px rgba(142, 36, 170, 0.4) !important; transition: all 0.3s !important; }
            .memorama-btn:hover { background-color: #6a1b9a !important; }
            .memorama-hud { width: 100% !important; padding: 15px !important; display: flex !important; justify-content: space-between !important; align-items: center !important; box-sizing: border-box !important; background-color: #f8bbd0 !important; border-bottom: 3px solid #f06292 !important; }
            .memorama-hud.hidden { display: none !important; }
            .memorama-title { margin: 0 !important; color: #880e4f !important; font-size: 1.5em !important; font-family: Arial, sans-serif !important; }
            .memorama-score { font-size: 1.2em !important; font-weight: bold !important; color: #fff !important; background-color: #d81b60 !important; padding: 8px 16px !important; border-radius: 20px !important; }
            .memorama-board { display: grid !important; grid-template-columns: repeat(5, 1fr) !important; gap: 15px !important; padding: 20px !important; width: 100% !important; box-sizing: border-box !important; flex-grow: 1 !important; }
            .memorama-board.hidden { display: none !important; }
            .card { background-color: transparent !important; perspective: 1000px !important; cursor: pointer !important; height: 140px !important; }
            .card-inner { position: relative !important; width: 100% !important; height: 100% !important; text-align: center !important; transition: transform 0.6s !important; transform-style: preserve-3d !important; box-shadow: 0 4px 8px rgba(0,0,0,0.1) !important; border-radius: 12px !important; }
            .card.flipped .card-inner { transform: rotateY(180deg) !important; }
            .card-front, .card-back { position: absolute !important; width: 100% !important; height: 100% !important; -webkit-backface-visibility: hidden !important; backface-visibility: hidden !important; border-radius: 12px !important; display: flex !important; justify-content: center !important; align-items: center !important; padding: 10px !important; box-sizing: border-box !important; font-weight: 600 !important; }
            .card-front { background: linear-gradient(135deg, #ce93d8 0%, #ab47bc 100%) !important; color: white !important; font-size: 2.5em !important; border: 3px solid #8e24aa !important; }
            .card-back { background-color: #ffffff !important; color: #333 !important; transform: rotateY(180deg) !important; border: 3px solid #ab47bc !important; font-size: 0.9em !important; line-height: 1.3 !important; }
            .card.concept .card-back { background-color: #e1bee7 !important; color: #4a148c !important; font-size: 1.1em !important; }
            .card.definition .card-back { background-color: #f3e5f5 !important; font-size: 0.85em !important; }
            .card.correct { opacity: 0.6 !important; pointer-events: none !important; }
            .card.correct .card-front { background: linear-gradient(135deg, #4caf50 0%, #388e3c 100%) !important; border-color: #2e7d32 !important; }
            .card.correct .card-back { background-color: #c8e6c9 !important; border-color: #4caf50 !important; }
            .memorama-end { color: #4caf50 !important; }
        </style>
        <div id="mem-wrapper">
            <div id="mem-start" class="memorama-overlay">
                <h1 class="memorama-h1">Memorama: Trilogía Funcional</h1>
                <p class="memorama-p">Encuentra las parejas correctas relacionando los conceptos con sus definiciones. ¡Demuestra lo que sabes!</p>
                <button class="memorama-btn" onclick="window.startMemorama()">Iniciar</button>
            </div>
            <div id="mem-hud" class="memorama-hud hidden">
                <h2 class="memorama-title">Trilogía Funcional</h2>
                <div class="memorama-score">Parejas: <span id="mem-score-text">0 / 5</span></div>
            </div>
            <div id="mem-board" class="memorama-board hidden"></div>
            <div id="mem-end" class="memorama-overlay hidden">
                <h1 class="memorama-h1 memorama-end">¡Ganaste!</h1>
                <p class="memorama-p">Completaste la Trilogía Funcional</p>
                <button class="memorama-btn" onclick="window.resetMemorama()">Jugar de nuevo</button>
            </div>
        </div>
    `;

    // Variables globales para el memorama
    window.memoramaData = {
        cardsArray: [],
        firstCard: null,
        secondCard: null,
        lockBoard: false,
        pairsFound: 0,
        pairsData: pairsData,
        stageElement: stageElement,
        isSpecific: isSpecific,
        progressFill: progressFill
    };

    window.startMemorama = function() {
        document.getElementById('mem-start').classList.add('hidden');
        document.getElementById('mem-hud').classList.remove('hidden');
        document.getElementById('mem-board').classList.remove('hidden');
        // Ocultar barra de progreso
        if (window.memoramaData.progressFill) {
            window.memoramaData.progressFill.parentElement.style.display = 'none';
        }
        window.initMemorama();
    };

    window.resetMemorama = function() {
        document.getElementById('mem-end').classList.add('hidden');
        document.getElementById('mem-hud').classList.remove('hidden');
        document.getElementById('mem-board').classList.remove('hidden');
        // Ocultar barra de progreso
        if (window.memoramaData.progressFill) {
            window.memoramaData.progressFill.parentElement.style.display = 'none';
        }
        window.initMemorama();
    };

    window.initMemorama = function() {
        const gameBoard = document.getElementById('mem-board');
        const scoreText = document.getElementById('mem-score-text');
        const data = window.memoramaData;
        
        if (!gameBoard) return;
        
        gameBoard.innerHTML = '';
        data.cardsArray = [];
        data.pairsFound = 0;
        scoreText.innerText = `${data.pairsFound} / 5`;
        data.lockBoard = false;
        data.firstCard = null;
        data.secondCard = null;

        data.pairsData.forEach(item => {
            data.cardsArray.push({
                matchId: item.id,
                text: item.concept,
                type: 'concept'
            });
            data.cardsArray.push({
                matchId: item.id,
                text: item.definition,
                type: 'definition'
            });
        });

        data.cardsArray.sort(() => 0.5 - Math.random());

        data.cardsArray.forEach(cardData => {
            const cardElement = document.createElement('div');
            cardElement.classList.add('card', cardData.type);
            cardElement.dataset.matchId = cardData.matchId;

            cardElement.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">?</div>
                    <div class="card-back">${cardData.text}</div>
                </div>
            `;

            cardElement.addEventListener('click', window.flipMemoramaCard);
            gameBoard.appendChild(cardElement);
        });
    };

    window.flipMemoramaCard = function() {
        const data = window.memoramaData;
        if (data.lockBoard) return;
        if (this === data.firstCard) return;

        this.classList.add('flipped');

        if (!data.firstCard) {
            data.firstCard = this;
            return;
        }

        data.secondCard = this;
        window.checkMemoramaMatch();
    };

    window.checkMemoramaMatch = function() {
        const data = window.memoramaData;
        let isMatch = data.firstCard.dataset.matchId === data.secondCard.dataset.matchId;

        if (isMatch) {
            window.disableMemoramaCards();
        } else {
            window.unflipMemoramaCards();
        }
    };

    window.disableMemoramaCards = function() {
        const data = window.memoramaData;
        const scoreText = document.getElementById('mem-score-text');
        
        data.firstCard.removeEventListener('click', window.flipMemoramaCard);
        data.secondCard.removeEventListener('click', window.flipMemoramaCard);
        
        // Aplicar estilos verdes para tarjetas correctas
        data.firstCard.classList.add('correct');
        data.secondCard.classList.add('correct');
        
        data.pairsFound++;
        scoreText.innerText = `${data.pairsFound} / 5`;

        window.resetMemoramaBoard();

        if (data.pairsFound === 5) {
            setTimeout(() => {
                document.getElementById('mem-board').classList.add('hidden');
                document.getElementById('mem-hud').classList.add('hidden');
                document.getElementById('mem-end').classList.remove('hidden');
                // Mostrar barra de progreso nuevamente
                if (data.progressFill) {
                    data.progressFill.parentElement.style.display = '';
                }
                mostrarFeedback(true, data.isSpecific ? dom.feedbackJuegoEsp : dom.feedbackJuego);
            }, 800);
        }
    };

    window.unflipMemoramaCards = function() {
        const data = window.memoramaData;
        data.lockBoard = true;

        setTimeout(() => {
            data.firstCard.classList.remove('flipped');
            data.secondCard.classList.remove('flipped');
            window.resetMemoramaBoard();
        }, 1200);
    };

    window.resetMemoramaBoard = function() {
        const data = window.memoramaData;
        data.firstCard = null;
        data.secondCard = null;
        data.lockBoard = false;
    };
}

function isSpecific(game) {
    return Object.values(specificGames).some((category) => Object.values(category).includes(game));
}

function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// Ejecutar init cuando el DOM está listo o inmediatamente si ya lo está
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Fullscreen functionality
const btnFullscreen = document.getElementById('btn-fullscreen');

btnFullscreen.addEventListener('click', toggleFullscreen);

function toggleFullscreen() {
    const elem = document.documentElement;
    
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        // Solicitar fullscreen
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        } else if (elem.mozRequestFullScreen) {
            elem.mozRequestFullScreen();
        } else if (elem.msRequestFullscreen) {
            elem.msRequestFullscreen();
        }
    } else {
        // Salir de fullscreen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
    }
}
