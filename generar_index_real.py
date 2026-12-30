# Genera index.html (versión REAL) desde prueba.html. Uso: python generar_index_real.py
# Carlos, 17-12-2026: Inventario pasa a real antes de la toma de diciembre; Compras sigue antiguo hasta enero,
# por eso la devolución contra EGR queda apagada (DEVOLUCION_CON_EGR: false).
import sys
s = open('prueba.html', encoding='utf-8', newline='').read()
CAMBIOS = [
    ("<title>Inventario Bodega (PRUEBA) – SENERCOM</title>", "<title>Inventario Bodega – SENERCOM</title>"),
    ('  <div style="position:sticky;top:0;z-index:1000;background:#CF4520;color:#fff;text-align:center;font:bold 12px Arial;padding:4px">VERSIÓN DE PRUEBA — usa una copia de la planilla, no el inventario real</div>\n', ''),
    ("SHEET_ID: '1zqENFcYCXxA12YLW0ThWoKjL4byZnnWN7_NGkdAM06Y', // PRUEBAS: copia «Inventario Bodega SENERCOM (PRUEBAS app)», no es el real",
     "SHEET_ID: '1FN8hKdTWxS2PC7TrxVVpS_-M6dHnfCAjcl1Fcr7j9t0', // REAL: planilla del inventario (compartida con Control Compras)"),
    ("COMPRAS_URL: 'https://script.google.com/macros/s/AKfycby0wKlgzb6Lg93HfSMGD6eiaavq_VEwNLfWvauHTrOLj9RQZTBFnjATJO7vCEXh4Ea62Q/exec', // Control Compras PRUEBAS (obras vigentes)",
     "COMPRAS_URL: 'https://script.google.com/macros/s/AKfycbz4OZos9XcBu4kEaqqJRGfA-EBWFPvANPKz1jzSGGcB65ekrw28yYbxCYUuVScvpB9ONQ/exec', // Control Compras REAL (sin uso mientras DEVOLUCION_CON_EGR sea false)"),
    ("DEVOLUCION_CON_EGR: true,", "DEVOLUCION_CON_EGR: false,"),
    ("window.open('contadores.html'", "window.open('contadores.html?real=1'"),
    ("// PRUEBAS @4: exige sesión @senercom.cl (08-12-2026). La real sigue en @3", "// Despliegue seguro @4 (sesión @senercom.cl, límites diarios de IA)"),
    ("PWA-ADQ-001 REV 0 · 03-12-2026", "PWA-ADQ-001 REV 1 · 17-12-2026"),
]
for a, b in CAMBIOS:
    if s.count(a) != 1:
        sys.exit('No se encontró exactamente una vez: ' + a[:80])
    s = s.replace(a, b)
for prohibido in ['1zqENFcYCXxA12YLW0ThWoKjL4byZnnWN7_NGkdAM06Y', 'VERSIÓN DE PRUEBA', '(PRUEBA)']:
    if prohibido in s:
        sys.exit('Quedó una referencia de práctica: ' + prohibido)
open('index.html', 'w', encoding='utf-8', newline='').write(s)
print('index.html generado')
