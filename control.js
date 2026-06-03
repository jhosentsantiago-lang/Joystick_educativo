// ============================================
// 🐍 CLIENTE SIMPLIFICADO - TODO EN PYTHON
// ============================================

console.log('🐍 Cargando cliente.js - TODO el control en Python');

// Interfaz simple: Solo envía acciones a Python
const pyClient = {
    
    // Enviar acción a Python
    async enviar(accion, datos = {}) {
        try {
            console.log(`📤 Enviando a Python: ${accion}`, datos);
            
            const response = await fetch('/api/action', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                credentials: 'include',  // 🔑 CRUCIAL: Enviar cookies de sesión
                body: JSON.stringify({ action: accion, ...datos })
            });
            
            const resultado = await response.json();
            
            if (resultado.success) {
                console.log(`✅ Python respondió, nuevo estado: ${resultado.state}`);
                
                // Actualizar variables globales para app.js
                window.estado_actual = resultado.state;
                window.categoriaActual = resultado.categoria;
                window.temaActual = resultado.tema;
                
                // Renderizar interfaz
                await this.renderizar();
                return true;
            }
            return false;
        } catch (error) {
            console.error('❌ Error:', error);
            return false;
        }
    },
    
    // Obtener datos para renderizar
    async obtenerDatos() {
        try {
            const response = await fetch('/api/render', {
                credentials: 'include'  // 🔑 Enviar cookies de sesión
            });
            return await response.json();
        } catch (error) {
            console.error('❌ Error obteniendo datos:', error);
            return null;
        }
    },
    
    // Renderizar interfaz
    async renderizar() {
        const datos = await this.obtenerDatos();
        if (!datos) return;
        
        console.log('📊 Datos de renderizado:', datos);
        
        // Actualizar variables globales
        window.estado_actual = datos.state;
        window.categoriaActual = datos.categoria;
        window.temaActual = datos.tema;
        
        console.log('✏️ Variables actualizadas:', {
            estado_actual: window.estado_actual,
            categoriaActual: window.categoriaActual,
            temaActual: window.temaActual
        });
        
        // 🐍 Sincronizar variables locales en app.js
        if (typeof sincronizarEstado === 'function') {
            sincronizarEstado();
            console.log('🔄 Variables sincronizadas con app.js');
        }
        
        // Llamar función de renderizado de app.js
        if (typeof actualizarUI === 'function') {
            console.log('🎨 Llamando actualizarUI()...');
            actualizarUI();
            console.log('✅ actualizarUI() completada');
        }
    },
    
    // Acciones simplificadas
    async presionarStart() { 
        await this.enviar('START'); 
    },
    
    async presionarBack() { 
        await this.enviar('BACK'); 
    },
    
    async seleccionarCategoria(cat) { 
        await this.enviar('SELECT_CATEGORY', { categoria: cat }); 
    },
    
    async seleccionarTema(tema) { 
        await this.enviar('SELECT_TOPIC', { tema: tema }); 
    },
    
    async iniciarJuegoGeneral() { 
        await this.enviar('PLAY_GENERAL_GAME'); 
    },
    
    async iniciarJuegoEspecifico() { 
        await this.enviar('PLAY_SPECIFIC_GAME'); 
    },
    
    async inicializar() {
        console.log('🎮 Inicializando Control Educativo con Python...');
        
        // 🔑 Inicializar variables globales antes de cualquier renderizado
        window.estado_actual = 'HOME';
        window.categoriaActual = 'trilogia_funcional';
        window.temaActual = 'a';
        
        console.log('✅ Variables globales inicializadas');
        
        // Ahora obtener datos reales del servidor
        await this.renderizar();
        console.log('✅ Sistema listo');
    }
};

// Exportar para que app.js pueda usar
window.pyClient = pyClient;

console.log('✅ Cliente simplificado cargado - Python controla TODO');
