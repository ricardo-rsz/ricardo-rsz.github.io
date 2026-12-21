# Portfolio ASIR

Portfolio personal de Ricardo Sánchez Zaragoza, creado para presentar proyectos y aprendizajes relacionados con **Administración de Sistemas Informáticos en Red (ASIR)**.

## Contenido

El sitio reúne proyectos de desarrollo, sistemas y análisis de datos. Incluye tarjetas con información y enlaces a los repositorios de GitHub, además de una sección de presentación y enlaces al perfil personal.

## Tecnologías

- HTML5
- CSS3
- JavaScript
- GitHub REST API para consultar repositorios públicos

No necesita dependencias ni un proceso de compilación.

## Cómo ejecutarlo

Puedes abrir `index.html` directamente en el navegador. Para servirlo localmente, abre una terminal en la carpeta del proyecto y ejecuta:

```bash
python -m http.server 8000
```

Después, visita [http://localhost:8000](http://localhost:8000).

La lista de repositorios se actualiza desde GitHub cuando hay conexión. Si la API no está disponible, el portfolio muestra los proyectos guardados localmente en `app.js`.

## Estructura

```text
Portfolio/
├── index.html   # Contenido y estructura de la página
├── styles.css   # Estilos y diseño adaptable
├── app.js       # Interactividad y carga de proyectos
├── favicon.svg  # Icono del sitio
└── README.md    # Documentación del proyecto
```

## Personalización

- Actualiza el usuario de GitHub en `GITHUB_USER`, al inicio de `app.js`.
- Edita `projectDetails` en `app.js` para cambiar los proyectos destacados, sus categorías, descripciones y etiquetas.
- Modifica `index.html` y `styles.css` para adaptar el contenido y la apariencia.
