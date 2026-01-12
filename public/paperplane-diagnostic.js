// Script de validación para el PaperPlane V5
// Este script ayuda a diagnosticar problemas con la animación del avión

(function() {
    'use strict';
    
    console.log('🔍 PaperPlane V5 Diagnostic Script Loaded');
    
    // Función para validar el estado del avión
    function validatePaperPlane() {
        const plane = document.getElementById('paper-plane-v5');
        const container = document.getElementById('paper-plane-container-v5');
        
        console.log('📋 PaperPlane Validation Report:');
        
        // 1. Verificar elementos DOM
        if (!plane) {
            console.error('❌ ERROR: Elemento paper-plane-v5 no encontrado');
            return false;
        } else {
            console.log('✅ Elemento paper-plane-v5 encontrado');
        }
        
        if (!container) {
            console.error('❌ ERROR: Contenedor paper-plane-container-v5 no encontrado');
            return false;
        } else {
            console.log('✅ Contenedor paper-plane-container-v5 encontrado');
        }
        
        // 2. Verificar estilos iniciales
        const computedStyle = window.getComputedStyle(plane);
        console.log('🎨 Estilos calculados del avión:', {
            opacity: computedStyle.opacity,
            display: computedStyle.display,
            position: computedStyle.position,
            transform: computedStyle.transform
        });
        
        // 3. Verificar GSAP
        if (typeof window.gsap === 'undefined') {
            console.error('❌ ERROR: GSAP no está cargado');
            return false;
        } else {
            console.log('✅ GSAP está cargado');
        }
        
        // 4. Verificar ScrollTrigger
        if (typeof window.ScrollTrigger === 'undefined') {
            console.error('❌ ERROR: ScrollTrigger no está cargado');
            return false;
        } else {
            console.log('✅ ScrollTrigger está cargado');
        }
        
        // 5. Verificar posición inicial
        const rect = plane.getBoundingClientRect();
        console.log('📍 Posición inicial del avión:', {
            x: rect.left,
            y: rect.top,
            width: rect.width,
            height: rect.height
        });
        
        // 6. Verificar ScrollTriggers activos
        if (window.ScrollTrigger && window.ScrollTrigger.getAll) {
            const triggers = window.ScrollTrigger.getAll();
            console.log('📊 ScrollTriggers activos:', triggers.length);
            triggers.forEach((trigger, index) => {
                console.log(`   Trigger ${index + 1}:`, {
                    id: trigger.vars.id,
                    trigger: trigger.trigger,
                    start: trigger.start,
                    end: trigger.end
                });
            });
        }
        
        return true;
    }
    
    // Ejecutar validación después de que la página cargue
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(validatePaperPlane, 1000);
        });
    } else {
        setTimeout(validatePaperPlane, 1000);
    }
    
    // Exponer función globalmente para pruebas manuales
    window.validatePaperPlane = validatePaperPlane;
    
    console.log('💡 Para validar manualmente, ejecuta: validatePaperPlane()');
    
})();