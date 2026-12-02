<div style="display: flex; align-items: center; justify-content: center; gap: 20px; margin-bottom: 30px;">
  <!-- Logo de tu equipo -->
  <img src="img/logo.png" alt="Logo del Equipo" width="100">
  
  <!-- Logo de KiCad actualizado a tu archivo local -->
  <img src="img/KiCad-Logo.svg.webp" alt="Logo KiCad" width="100">
</div>

# Documentación de Diseño de PCB

<!-- BARRA LATERAL FLOTANTE DE ICONOS -->
<div class="sidebar-glass expandable-sidebar" style="display: flex; flex-direction: column; align-items: center; padding: 10px;">
  
  <a href="https://discord.com/invite/FANuKv8sZn" target="_blank" title="Discord Oficial de KiCad">
    <img src="https://assets-global.website-files.com/6257adef93867e50d84d30e2/636e0a6a49cf127bf92de1e2_icon_clyde_blurple_RGB.png" width="40" style="border-radius: 8px; margin-bottom: 10px;">
  </a>
  
  <a href="https://www.kicad.org/blog/" target="_blank" title="Blog de KiCad">
    <img src="img/kicad-icon.png" width="40" style="border-radius: 8px; background: white; padding: 4px; margin-bottom: 10px;">
  </a>
  
  <a href="https://downloadcenter.rolanddg.com/SRM-20" target="_blank" title="Descargar VPanel SRM-20">
    <img src="img/icono-monofab.jpg" width="40" style="border-radius: 8px; margin-bottom: 10px;">
  </a>

  <!-- Íconos ocultos inicialmente -->
  <div class="hidden-icons">
    <a href="https://www.ni.com/es/support/downloads/software-products/download.multisim.html?srsltid=AU7gw4VyQXhXUoUYVR8GfAfdBV_6RXiq1QLoDG85aA6fxwGMiii15wR8#452133" target="_blank" title="Descargar NI Multisim">
      <img src="img/multisim.png" width="40" style="border-radius: 8px; margin-bottom: 10px;">
    </a>

    <a href="https://www.altium.com/products/downloads?srsltid=AU7gw4WSmUXKihLXSqgDFZRRx2tkguR2PVqrmsXBSwy_cC1e5Udt1nNs" target="_blank" title="Descargar Altium Designer">
      <img src="img/altium.png" width="40" style="border-radius: 8px; margin-bottom: 10px;">
    </a>
  </div>

  <!-- Indicador visual (flecha) -->
  <div class="expand-indicator" style="color: rgba(255,255,255,0.5); font-size: 12px; cursor: pointer;">
    ▼ más
  </div>

</div>
<!-- FIN BARRA LATERAL -->

Bienvenido a la bitácora del proyecto de diseño de nuestra placa de circuito impreso (PCB). Este sitio documenta el flujo de trabajo realizado en **KiCad**, así como herramientas adicionales de simulación y ruteo.

<div align="center" style="margin-top: 20px; margin-bottom: 40px;">
  <a href="https://www.kicad.org/download/" target="_blank" class="btn-descarga">
    📥 Descargar KiCad Oficial
  </a>
</div>

## 🎬 Introducción al Entorno (Curso)

Si apenas estás comenzando, te recomendamos ver el primer episodio del curso **KiCad desde Cero** (por *Easy Learning*). En esta vista previa podrás familiarizarte con el entorno de trabajo antes de replicar nuestra documentación:

<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.5); margin-bottom: 40px; margin-top: 20px;">
  <iframe style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" src="https://www.youtube.com/embed/d3H3tfU4zBI" title="KiCad desde Cero - Entorno" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

---

## Fases del Proyecto

<div class="grid cards" markdown>

-   <img src="img/icono-esquematico.jpg" width="35" align="left" style="margin-right: 15px; margin-top: 5px; border-radius: 6px;"> **[1. Diseño de Placa (KiCad)](diseno-kicad.md)**
    
    ---
    
    Documentación del diagrama lógico, selección de componentes y ruteo físico de pistas.
    
    [Ver documentación ➔](diseno-kicad.md)

-   <img src="img/icono-placa.png" width="35" align="left" style="margin-right: 15px; margin-top: 5px; border-radius: 6px;"> **[2. Manufactura CAM (Mods CE)](mods-ce.md)**
    
    ---
    
    Generación de trayectorias (G-Code/Toolpaths) para la fresadora CNC SRM-20.
    
    [Ver documentación ➔](mods-ce.md)

-   <img src="img/icono-monofab.jpg" width="35" align="left" style="margin-right: 15px; margin-top: 5px; border-radius: 6px;"> **[3. Operación Monofab SRM-20](monofab.md)**
    
    ---
    
    Procedimientos operativos, calibración de herramientas y uso de la fresadora CNC.
    
    [Ver documentación ➔](monofab.md)

-   <img src="img/multisim.png" width="35" align="left" style="margin-right: 15px; margin-top: 5px; border-radius: 6px;"> **[4. Simulación de Circuitos (Multisim)](multisim.md)**
    
    ---
    
    Análisis de barrido DC (DC Sweep) e instrumentación virtual (Osciloscopio y Generador).
    
    [Ver simulación ➔](multisim.md)

-   <img src="img/altium.png" width="35" align="left" style="margin-right: 15px; margin-top: 5px; border-radius: 6px;"> **[5. Diseño Avanzado (Altium Designer)](altium.md)**
    
    ---
    
    Flujo de trabajo profesional en Altium Designer: librerías, esquemático, ruteo, reglas de diseño y archivos de manufactura.
    
    [Ver documentación ➔](altium.md)

-   🔥 **[6. Técnicas de Soldadura](soldadura.md)**
    
    ---
    
    Seguridad, herramientas y materiales, cuidado de la punta del cautín y protocolo paso a paso para soldar componentes SMD, con videos de demostración.
    
    [Ver documentación ➔](soldadura.md)

-   <img src="img/siguelineas/fotos_placas/Imagen5.jpg" width="35" align="left" style="margin-right: 15px; margin-top: 5px; border-radius: 6px;"> **[7. Proyecto Siguelíneas](siguelineas.md)**
    
    ---
    
    Investigación, selección de componentes, diseño en Altium, fabricación y ensamble de nuestro robot siguelíneas velocista.
    
    [Ver proyecto ➔](siguelineas.md)

-   📚 **[8. Recursos y Referencias](recursos.md)**
    
    ---
    
    Material de referencia, repositorios y guías útiles para el proyecto.
    
    [Ver recursos ➔](recursos.md)

</div>

---

## Nuestro Equipo: KiCad Squad
<p style="text-align: center; color: #888; margin-top: -10px;">Proyecto de Electrónica - IBERO Puebla</p>

<!-- Contenedor del equipo ajustado para 4 personas -->
<div style="display: flex; justify-content: center; gap: 40px; text-align: center; margin-top: 30px; flex-wrap: wrap;">
  
  <!-- Carlos -->
  <div style="width: 200px; margin-bottom: 20px;">
    <img src="img/carlos.jpg" style="width: 150px; height: 150px; object-fit: cover; border-radius: 50%; border: 4px solid #e53935; box-shadow: 0 4px 15px rgba(229, 57, 53, 0.4); margin: 0 auto;">
    <h3 style="margin-bottom: 0; margin-top: 15px; font-size: 1.1em;">Carlos Alberto Vázquez Peraza</h3>
    <p style="color: #888; font-size: 0.9em;">Ingeniería de Diseño</p>
  </div>

  <!-- Luis -->
  <div style="width: 200px; margin-bottom: 20px;">
    <img src="img/luis.jpg" style="width: 150px; height: 150px; object-fit: cover; border-radius: 50%; border: 4px solid #e53935; box-shadow: 0 4px 15px rgba(229, 57, 53, 0.4); margin: 0 auto;">
    <h3 style="margin-bottom: 0; margin-top: 15px; font-size: 1.1em;">Luis Ernesto Tamez Velásquez</h3>
    <p style="color: #888; font-size: 0.9em;">Desarrollo y Documentación</p>
  </div>

</div>
