# Dr. Jesús Alberto Muraira Segura — Cirujano Plástico

Sitio web profesional (multi-página) del Dr. Jesús Alberto Muraira Segura, cirujano
plástico en Monterrey. Estilo **lujo minimalista** (negro / dorado / tipografía serif).

## Estructura

```
cirujano-plastico/
├── index.html                    Página principal
├── pages/
│   ├── dr-muraira.html           El doctor (trayectoria y filosofía)
│   ├── busto.html                Cirugía de busto
│   ├── contorno-corporal.html    Contorno corporal
│   ├── rostro.html               Rejuvenecimiento facial
│   ├── no-quirurgicos.html       Botox y rellenos
│   └── contacto.html             Contacto y citas
├── css/styles.css                Estilos del sitio
├── js/main.js                    Interacciones + CONFIGURACIÓN de contacto
└── assets/img/                   Imágenes (logo, retrato, antes/después)
```

## Cómo actualizar los datos de contacto

Edita el objeto `CONFIG` al inicio de [`js/main.js`](js/main.js):

```js
const CONFIG = {
  whatsapp: "528112345678",              // lada de país, sin signos ni espacios
  whatsappMsg: "Hola, me gustaría...",   // mensaje precargado
  instagram: "https://instagram.com/..." // perfil del doctor
};
```

Con eso, el botón flotante de WhatsApp y los enlaces del sitio quedan activos.

## Pendientes (contenido real)

- [ ] Número de teléfono / WhatsApp, correo y dirección del consultorio
- [ ] Cédula profesional y de especialidad (requerido por ley en México)
- [ ] Instagram y otras redes
- [ ] Retrato profesional del doctor
- [ ] Fotos de antes/después (reales, con consentimiento del paciente)
- [ ] Logo definitivo

Los espacios marcados como *(pendiente)* y los recuadros "Imagen" son marcadores
temporales listos para reemplazarse.

## Publicación

Sitio estático — se publica en GitHub Pages. No requiere build ni dependencias.
