// ============================================
// DATA LOADER - Carga datos desde API Python
// ============================================

// Función para cargar datos desde el servidor
async function loadDataFromServer() {
    try {
        console.log('📡 Cargando datos desde servidor Python...');
        
        // Obtener categorías
        const categoriesRes = await fetch('/api/categories');
        const categoriesData = await categoriesRes.json();
        
        // Obtener temas
        const topicsRes = await fetch('/api/topics');
        const topicsData = await topicsRes.json();
        
        console.log('✅ Datos cargados exitosamente');
        
        // Retornar datos para inyectarlos en variables globales
        return {
            categories: categoriesData,
            topics: topicsData
        };
    } catch (error) {
        console.error('❌ Error cargando datos:', error);
        // Retornar datos por defecto si algo falla
        return null;
    }
}

// Función para obtener contenido dinámicamente
async function getContentFromServer(category, topic) {
    try {
        const res = await fetch(`/api/content/${category}/${topic}`);
        if (res.ok) {
            return await res.json();
        }
        return null;
    } catch (error) {
        console.error('Error obteniendo contenido:', error);
        return null;
    }
}

// Inicializar datos cuando el documento cargue
document.addEventListener('DOMContentLoaded', async function() {
    const serverData = await loadDataFromServer();
    
    if (serverData) {
        // Inyectar datos globales (para que script.js los use)
        window.SERVER_CATEGORIES = serverData.categories;
        window.SERVER_TOPICS = serverData.topics;
        window.getContentFromServer = getContentFromServer;
    }
    
    // El script.js puede esperar un poco para asegurar que estos datos están disponibles
    console.log('✅ Data loader listo');
});
