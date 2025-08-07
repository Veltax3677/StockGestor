# 🎵 Conversor de Audio 8bit/Chiptune

Una aplicación web moderna para convertir archivos de audio WAV o MP3 al clásico estilo 8bit/Chiptune. Perfecto para crear música retro con ese sonido nostálgico de las consolas de videojuegos de los años 80 y 90.

## ✨ Características

- 🎧 **Soporte de Formatos**: Acepta archivos WAV y MP3
- 🎛️ **Controles Personalizables**: 
  - Profundidad de bits (4-16 bits)
  - Frecuencia de muestreo (8kHz - 44.1kHz)
  - Nivel de distorsión (0-100%)
- 🎵 **Reproductor Integrado**: Escucha tu audio convertido directamente en el navegador
- 💾 **Descarga Fácil**: Obtén tus archivos procesados en formato WAV
- 📱 **Responsive**: Funciona en cualquier dispositivo
- 🚀 **Tiempo Real**: Procesamiento con barra de progreso en vivo
- 🎨 **Interfaz Retro**: Diseño inspirado en la estética 8bit

## 🔧 Tecnologías Utilizadas

- **Backend**: Flask (Python)
- **Procesamiento de Audio**: librosa, scipy, pydub, numpy
- **Frontend**: HTML5, CSS3, JavaScript vanilla
- **Containerización**: Docker & Docker Compose

## 🚀 Instalación y Uso

### Opción 1: Docker (Recomendado)

1. **Clona el repositorio**:
   ```bash
   git clone <repository-url>
   cd chiptune-converter
   ```

2. **Ejecuta con Docker Compose**:
   ```bash
   docker-compose up --build
   ```

3. **Accede a la aplicación**:
   Abre tu navegador en `http://localhost:5000`

### Opción 2: Instalación Local

1. **Requisitos del sistema**:
   - Python 3.8+
   - ffmpeg
   - libsndfile1

2. **Instala las dependencias**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Ejecuta la aplicación**:
   ```bash
   python app.py
   ```

## 📖 Cómo Usar

1. **Sube tu archivo**: Arrastra y suelta un archivo WAV o MP3, o haz clic para seleccionarlo
2. **Ajusta los parámetros**:
   - **Profundidad de Bits**: Menor valor = sonido más "pixelado"
   - **Frecuencia de Muestreo**: Menor valor = sonido más "retro"
   - **Distorsión**: Añade carácter y saturación al audio
3. **Procesa**: Haz clic en "Procesar Audio" y espera a que termine
4. **Escucha y Descarga**: Reproduce el resultado y descárgalo si te gusta

## 🎯 Algoritmo de Procesamiento

La aplicación aplica varios efectos para conseguir el sonido 8bit característico:

1. **Conversión a Mono**: Reduce a un canal de audio
2. **Reducción de Frecuencia**: Resampling a frecuencias típicas de 8bit
3. **Filtro Pasa-Bajos**: Elimina frecuencias altas para simular limitaciones hardware
4. **Distorsión**: Saturación y distorsión armónica controlada
5. **Compresión**: Reduce el rango dinámico
6. **Cuantización**: Reduce la profundidad de bits
7. **Normalización**: Ajusta el volumen final

## 📁 Estructura del Proyecto

```
chiptune-converter/
├── app.py                 # Aplicación Flask principal
├── audio_processor.py     # Lógica de procesamiento de audio
├── requirements.txt       # Dependencias de Python
├── Dockerfile            # Configuración de contenedor
├── docker-compose.yml    # Orquestación de servicios
├── templates/
│   └── index.html        # Interfaz web
├── uploads/              # Archivos subidos (temporal)
├── processed/            # Archivos procesados (temporal)
└── README.md            # Este archivo
```

## ⚙️ API Endpoints

- `GET /` - Interfaz principal
- `POST /upload` - Subir archivo de audio
- `POST /process/<file_id>` - Procesar audio con parámetros
- `GET /status/<file_id>` - Obtener estado del procesamiento
- `GET /play/<file_id>` - Reproducir audio procesado
- `GET /download/<file_id>` - Descargar archivo procesado

## 🔒 Consideraciones de Seguridad

- Límite de tamaño de archivo: 16MB
- Limpieza automática de archivos temporales cada 5 minutos
- Archivos se eliminan automáticamente después de 1 hora
- Validación de tipos de archivo en frontend y backend

## 🎮 Casos de Uso

- **Desarrolladores de Juegos**: Crear música retro para juegos indie
- **Músicos**: Experimentar con sonidos nostálgicos
- **Podcasters**: Efectos especiales y transiciones
- **Creadores de Contenido**: Audio temático para videos retro

## 🚀 Desarrollo y Contribución

Para desarrollo local con hot-reload:

```bash
# Descomenta la sección dev en docker-compose.yml
docker-compose up chiptune-converter-dev
```

## 📄 Licencia

Este proyecto está disponible bajo la licencia MIT. Ver el archivo LICENSE para más detalles.

## 🎵 ¡Disfruta creando música 8bit!

¿Tienes sugerencias o encuentras algún problema? ¡No dudes en abrir un issue o contribuir al proyecto!
