# Guía para Generar APK - StockGestor

## Prerequisitos

### 1. Verificar instalación de Android Studio y SDK
```bash
# Verificar si tienes Android SDK instalado
echo $ANDROID_HOME

# Si no está configurado, descarga Android Studio desde:
# https://developer.android.com/studio
```

### 2. Configurar variables de entorno
```bash
# Agregar a tu ~/.bashrc o ~/.zshrc
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
```

## Métodos para Generar APK

### Método 1: Desde Android Studio (Recomendado)

1. **Abrir el proyecto**
   - Abre Android Studio
   - File → Open → Selecciona la carpeta del proyecto StockGestor

2. **Generar APK Debug (para pruebas)**
   - Build → Build Bundle(s) / APK(s) → Build APK(s)
   - O usa el atajo: `Ctrl + Shift + A` y escribe "Build APK"

3. **Generar APK Release (para distribución)**
   - Build → Generate Signed Bundle / APK
   - Selecciona "APK"
   - Configura tu keystore (ver sección de firma más abajo)

4. **Ubicación del APK**
   - Debug: `app/build/outputs/apk/debug/app-debug.apk`
   - Release: `app/build/outputs/apk/release/app-release.apk`

### Método 2: Línea de Comandos con Gradle

1. **APK Debug**
```bash
# Navega al directorio del proyecto
cd /path/to/StockGestor

# Genera APK debug
./gradlew assembleDebug

# El APK estará en: app/build/outputs/apk/debug/
```

2. **APK Release**
```bash
# Para release firmado
./gradlew assembleRelease

# Para release sin firmar
./gradlew assembleRelease -PdisableSignature
```

### Método 3: Usando Flutter (si es proyecto Flutter)
```bash
# Construir APK
flutter build apk

# Construir APK dividido por arquitectura (más pequeño)
flutter build apk --split-per-abi

# APK estará en: build/app/outputs/flutter-apk/
```

### Método 4: Usando React Native
```bash
# Navegar al directorio android
cd android

# Generar APK debug
./gradlew assembleDebug

# Generar APK release
./gradlew assembleRelease
```

## Firma de APK para Release

### 1. Crear Keystore (solo una vez)
```bash
keytool -genkey -v -keystore stockgestor-release-key.keystore -alias stockgestor -keyalg RSA -keysize 2048 -validity 10000
```

### 2. Configurar gradle.properties
```properties
MYAPP_RELEASE_STORE_FILE=stockgestor-release-key.keystore
MYAPP_RELEASE_KEY_ALIAS=stockgestor
MYAPP_RELEASE_STORE_PASSWORD=tu_password_store
MYAPP_RELEASE_KEY_PASSWORD=tu_password_key
```

### 3. Configurar build.gradle (app)
```gradle
android {
    ...
    signingConfigs {
        release {
            if (project.hasProperty('MYAPP_RELEASE_STORE_FILE')) {
                storeFile file(MYAPP_RELEASE_STORE_FILE)
                storePassword MYAPP_RELEASE_STORE_PASSWORD
                keyAlias MYAPP_RELEASE_KEY_ALIAS
                keyPassword MYAPP_RELEASE_KEY_PASSWORD
            }
        }
    }
    buildTypes {
        release {
            ...
            signingConfig signingConfigs.release
        }
    }
}
```

## Optimización de APK

### 1. Habilitar ProGuard/R8
```gradle
buildTypes {
    release {
        minifyEnabled true
        proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
    }
}
```

### 2. Habilitar compresión de recursos
```gradle
buildTypes {
    release {
        shrinkResources true
        minifyEnabled true
    }
}
```

### 3. Usar App Bundle (recomendado para Play Store)
```bash
./gradlew bundleRelease
# Genera un .aab en: app/build/outputs/bundle/release/
```

## Instalación y Prueba

### 1. Instalar APK en dispositivo
```bash
# Habilitar "Fuentes desconocidas" en el dispositivo
# Conectar dispositivo por USB con depuración habilitada

adb install app/build/outputs/apk/debug/app-debug.apk

# O arrastra el APK al dispositivo y ábrelo
```

### 2. Instalar desde archivo
- Copia el APK a tu dispositivo Android
- Usa un explorador de archivos para abrir el APK
- Permite instalación de fuentes desconocidas si se solicita

## Troubleshooting

### Error: "gradlew: command not found"
```bash
# Dar permisos de ejecución
chmod +x gradlew
```

### Error: SDK no encontrado
```bash
# Verificar ANDROID_HOME
echo $ANDROID_HOME

# Instalar SDK si es necesario
sdkmanager "platforms;android-30" "build-tools;30.0.3"
```

### APK muy grande
- Habilita ProGuard/R8
- Usa App Bundle en lugar de APK
- Optimiza imágenes y recursos
- Considera APK dividido por arquitectura

## Comandos Rápidos

```bash
# Setup inicial
git clone <tu-repo>
cd StockGestor

# Generar APK debug rápido
./gradlew assembleDebug

# Instalar en dispositivo conectado
adb install app/build/outputs/apk/debug/app-debug.apk

# Ver dispositivos conectados
adb devices
```

## Notas Importantes

- **APK Debug**: Solo para pruebas, no para distribución
- **APK Release**: Firmado, listo para distribución
- **Keystore**: Guárdalo seguro, lo necesitarás para actualizaciones
- **App Bundle**: Preferido para Google Play Store (genera APKs optimizados)

¡Tu APK estará listo para descargar y probar en cualquier dispositivo Android!