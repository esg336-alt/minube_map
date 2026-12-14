/* qgis2web custom JavaScript. Loaded after the generated map scripts. */

// Barra de escala (qgis2web 5.0 ya no trae la opción "Add scale bar")
// Solo unidades métricas, abajo a la izquierda
L.control.scale({ position: 'bottomleft', metric: true, imperial: false, maxWidth: 150 }).addTo(map);