from flask import Flask, jsonify, send_from_directory, session, request
import os
from flask_cors import CORS
from datetime import timedelta

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)
app.secret_key = 'tu-clave-secreta-segura-python-control'
app.permanent_session_lifetime = timedelta(days=7)

print("\n" + "="*60)
print("🐍 CONTROL EDUCATIVO - TODO EN PYTHON")
print("="*60 + "\n")

# Estados posibles
STATE = {
    'HOME': 'HOME',
    'CATEGORY': 'CATEGORY',
    'TOPIC': 'TOPIC',
    'GENERAL_GAME': 'GENERAL_GAME',
    'SPECIFIC_GAME': 'SPECIFIC_GAME'
}

# ============================================
# DATOS DEL CONTROL EDUCATIVO
# ============================================

CATEGORIES = [
    {
        'key': 'trilogia_funcional',
        'nombre': 'Trilogía Funcional',
        'icono': '📚',
        'descripcion': 'Explora cómo estructurar software educativo con cuatro arquitecturas clave.',
        'contenido': 'Una selección de temas para entender la base de la autoría interactiva.'
    },
    {
        'key': 'navegacion',
        'nombre': 'Navegación',
        'icono': '🧭',
        'descripcion': 'Descubre los caminos y protocolos que guían al usuario.',
        'contenido': 'Aprende a diseñar recorridos claros, accesibles y útiles.'
    },
    {
        'key': 'administracion_medios',
        'nombre': 'Administración de Medios',
        'icono': '📁',
        'descripcion': 'Gestiona recursos multimedia para proyectos educativos atractivos.',
        'contenido': 'Organización, búsqueda y control de archivos en proyectos digitales.'
    },
    {
        'key': 'interactividad',
        'nombre': 'Interactividad',
        'icono': '⚡',
        'descripcion': 'Diseña experiencias donde el estudiante participa activamente.',
        'contenido': 'Aprende protocolos, tipos y beneficios de la interacción en el aula digital.'
    }
]

TOPICS = {
    'a': 'Características',
    'b': 'Definiciones',
    'x': 'Tipos',
    'y': 'Protocolos'
}

CATEGORY_CONTENT = {
    'trilogia_funcional': {
        'a': {
            'titulo': 'Características de la Trilogía Funcional',
            'subtitulo': 'Fundamentos de una arquitectura educativa eficiente',
            'contenido': '''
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
            '''
        },
        'b': {
            'titulo': 'Definiciones de la Trilogía Funcional',
            'subtitulo': 'Conceptos esenciales para estructurar software educativo',
            'contenido': '''<h3>¿Qué es la trilogía funcional?</h3>
<p>Es una idea de diseño que divide el contenido en capas con funciones claras: información, interacción y control.</p>'''
        },
        'x': {
            'titulo': 'Tipos de Trilogía Funcional',
            'subtitulo': 'Lineal, jerárquico, reticular y mixto',
            'contenido': '<h3>1. Trilogía funcional lineal</h3><p>Secuencia de pantallas en un orden estricto.</p>'
        },
        'y': {
            'titulo': 'Protocolos de la Trilogía Funcional',
            'subtitulo': 'Organización, navegación, interacción y gestión',
            'contenido': '<h3>Protocolos de organización</h3><p>Define cómo agrupar y etiquetar los elementos del contenido.</p>'
        }
    },
    'navegacion': {
        'a': {
            'titulo': 'Características de la Navegación',
            'subtitulo': 'Navegación',
            'contenido': '<h3>Orientación del usuario</h3><p>El estudiante puede ubicarse fácilmente dentro del recurso.</p>'
        },
        'b': {
            'titulo': 'Definiciones de Navegación',
            'subtitulo': 'Navegación',
            'contenido': '<h3>¿Qué es la navegación?</h3><p>Es el conjunto de rutas, enlaces y herramientas.</p>'
        },
        'x': {
            'titulo': 'Tipos de Navegación',
            'subtitulo': 'Navegación',
            'contenido': '<h3>Lineal</h3><p>El usuario avanza siguiendo un orden definido.</p>'
        },
        'y': {
            'titulo': 'Protocolos de Navegación',
            'subtitulo': 'Navegación',
            'contenido': '<h3>Etiquetas claras</h3><p>Los botones deben tener nombres fáciles de entender.</p>'
        }
    },
    'administracion_medios': {
        'a': {
            'titulo': 'Características de la Administración de Medios',
            'subtitulo': 'Qué hace eficiente el manejo de recursos digitales',
            'contenido': '<h3>Organización clara y jerárquica</h3><p>Los archivos se agrupan por propósito, curso o formato.</p>'
        },
        'b': {
            'titulo': 'Definiciones de Administración de Medios',
            'subtitulo': 'Conceptos necesarios para gestionar archivos',
            'contenido': '<h3>Biblioteca de medios</h3><p>Es el espacio central donde se almacenan recursos digitales.</p>'
        },
        'x': {
            'titulo': 'Tipos de Medios Digitales',
            'subtitulo': 'Cuáles son los formatos más comunes en educación',
            'contenido': '<h3>Imágenes</h3><p>Útiles para ilustrar conceptos y mostrar procesos.</p>'
        },
        'y': {
            'titulo': 'Protocolos de Gestión de Medios',
            'subtitulo': 'Normas para mantener recursos ordenados y seguros',
            'contenido': '<h3>Nomenclatura consistente</h3><p>Asignar nombres descriptivos y uniformes a cada archivo.</p>'
        }
    },
    'interactividad': {
        'a': {
            'titulo': 'Características de la Interactividad',
            'subtitulo': 'Cinco rasgos que hacen significativo el aprendizaje activo',
            'contenido': '<h3>Participación activa del usuario</h3><p>El estudiante no solo recibe información, sino que interactúa.</p>'
        },
        'b': {
            'titulo': 'Definiciones de Interactividad',
            'subtitulo': 'Conceptos clave para comprender su impacto educativo',
            'contenido': '<h3>¿Qué es la interactividad?</h3><p>Es la capacidad de un sistema para responder a las acciones del usuario.</p>'
        },
        'x': {
            'titulo': 'Tipos de Interactividad',
            'subtitulo': 'Cuatro maneras de conectar al estudiante con el contenido',
            'contenido': '<h3>Interactividad selectiva</h3><p>El usuario elige entre opciones predefinidas para avanzar.</p>'
        },
        'y': {
            'titulo': 'Protocolos de Interactividad',
            'subtitulo': 'Cómo debe funcionar la interacción para ser efectiva',
            'contenido': '<h3>Protocolo de respuesta inmediata</h3><p>Cada acción genera una respuesta instantánea.</p>'
        }
    }
}

# ============================================
# RUTAS API
# ============================================

@app.route('/api/categories', methods=['GET'])
def get_categories():
    """Devuelve la lista de categorías"""
    return jsonify(CATEGORIES)

@app.route('/api/topics', methods=['GET'])
def get_topics():
    """Devuelve los temas disponibles"""
    return jsonify(TOPICS)

@app.route('/api/content/<category>/<topic>', methods=['GET'])
def get_content(category, topic):
    """Devuelve el contenido de una categoría y tema"""
    if category in CATEGORY_CONTENT and topic in CATEGORY_CONTENT[category]:
        return jsonify(CATEGORY_CONTENT[category][topic])
    return jsonify({'error': 'Not found'}), 404

@app.route('/')
def index():
    """Sirve la página principal"""
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_file(path):
    """Sirve archivos estáticos"""
    return send_from_directory('.', path)

# ============================================
# GESTIÓN DE ESTADO (Control en Python)
# ============================================

def init_session():
    """Inicializa sesión del usuario"""
    if 'state' not in session:
        session['state'] = STATE['HOME']
        session['categoria'] = 'trilogia_funcional'
        session['tema'] = 'a'
        session.permanent = True

@app.route('/api/state', methods=['GET'])
def get_state():
    """Devuelve el estado actual"""
    init_session()
    return jsonify({
        'state': session['state'],
        'categoria': session.get('categoria', 'trilogia_funcional'),
        'tema': session.get('tema', 'a')
    })

@app.route('/api/action', methods=['POST'])
def handle_action():
    """
    🐍 ENDPOINT PRINCIPAL: PYTHON CONTROLA TODO
    Procesa acciones del usuario y maneja TODA la lógica
    """
    init_session()
    
    data = request.get_json()
    action = data.get('action')
    
    print(f"🔴 Python procesando acción: {action}")
    print(f"   Estado anterior: {session['state']}")
    
    # ============================================
    # LÓGICA DE PYTHON - CONTROLA TODO
    # ============================================
    
    # BOTÓN START
    if action == 'START':
        if session['state'] == STATE['HOME']:
            session['state'] = STATE['CATEGORY']
            print(f"   → HOME → CATEGORY")
        else:
            session['state'] = STATE['HOME']
            print(f"   → {session['state']} → HOME")
    
    # BOTÓN BACK
    elif action == 'BACK':
        anterior = session['state']
        if session['state'] == STATE['TOPIC']:
            session['state'] = STATE['CATEGORY']
        elif session['state'] == STATE['CATEGORY']:
            session['state'] = STATE['HOME']
        elif session['state'] in [STATE['GENERAL_GAME'], STATE['SPECIFIC_GAME']]:
            session['state'] = STATE['TOPIC']
        print(f"   → {anterior} → {session['state']}")
    
    # SELECCIONAR CATEGORÍA (Python decide qué mostrar)
    elif action == 'SELECT_CATEGORY':
        categoria = data.get('categoria')
        if categoria in [c['key'] for c in CATEGORIES]:
            session['categoria'] = categoria
            session['state'] = STATE['CATEGORY']
            print(f"   → Categoría seleccionada: {categoria}")
    
    # SELECCIONAR TEMA (Python decide qué mostrar)
    elif action == 'SELECT_TOPIC':
        tema = data.get('tema')
        if tema in TOPICS:
            session['tema'] = tema
            session['state'] = STATE['TOPIC']
            print(f"   → Tema seleccionado: {tema}")
    
    # INICIAR JUEGO GENERAL
    elif action == 'PLAY_GENERAL_GAME':
        session['state'] = STATE['GENERAL_GAME']
        print(f"   → Iniciando juego general")
    
    # INICIAR JUEGO ESPECÍFICO
    elif action == 'PLAY_SPECIFIC_GAME':
        session['state'] = STATE['SPECIFIC_GAME']
        print(f"   → Iniciando juego específico")
    
    session.permanent = True
    
    print(f"   Estado nuevo: {session['state']}\n")
    
    return jsonify({
        'success': True,
        'state': session['state'],
        'categoria': session.get('categoria'),
        'tema': session.get('tema')
    })

@app.route('/api/render', methods=['GET'])
def get_render_data():
    """Devuelve datos para renderizar basado en estado actual"""
    init_session()
    
    state = session['state']
    categoria = session.get('categoria', 'trilogia_funcional')
    tema = session.get('tema', 'a')
    
    # Obtener categoría actual
    cat_actual = next((c for c in CATEGORIES if c['key'] == categoria), None)
    
    render_data = {
        'state': state,
        'categoria': categoria,
        'tema': tema,
        'categories': CATEGORIES,
        'topics': TOPICS,
        'categoriaActual': cat_actual,
        'contenido': None
    }
    
    # Si está en TOPIC, agregar contenido
    if state == STATE['TOPIC'] and categoria in CATEGORY_CONTENT:
        if tema in CATEGORY_CONTENT[categoria]:
            render_data['contenido'] = CATEGORY_CONTENT[categoria][tema]
    
    return jsonify(render_data)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
