# Configuración del Entorno para Generar APK - StockGestor

## Estado Actual del Sistema
- ✅ Node.js y npm instalados
- ❌ Android SDK no configurado
- ❌ Gradle no encontrado
- ❌ Android Studio no instalado

## Instalación Paso a Paso

### 1. Instalar Java JDK (Prerequisito)
```bash
# Verificar si Java está instalado
java -version

# Si no está instalado:
sudo apt update
sudo apt install openjdk-11-jdk

# Verificar instalación
java -version
javac -version
```

### 2. Descargar e Instalar Android Studio
```bash
# Crear directorio para herramientas
mkdir -p ~/android-tools
cd ~/android-tools

# Descargar Android Studio (comandos para Linux)
wget https://redirector.gvt1.com/edgedl/android/studio/ide-zips/2023.3.1.18/android-studio-2023.3.1.18-linux.tar.gz

# Extraer
tar -xzf android-studio-*-linux.tar.gz

# Mover a directorio apropiado
sudo mv android-studio /opt/

# Crear enlace simbólico
sudo ln -sf /opt/android-studio/bin/studio.sh /usr/local/bin/android-studio
```

### 3. Configurar Android SDK (Método CLI)
```bash
# Crear directorio para SDK
mkdir -p ~/Android/Sdk
cd ~/Android/Sdk

# Descargar command line tools
wget https://dl.google.com/android/repository/commandlinetools-linux-10406996_latest.zip

# Extraer
unzip commandlinetools-linux-*_latest.zip

# Crear estructura de directorios
mkdir -p cmdline-tools/latest
mv cmdline-tools/* cmdline-tools/latest/ 2>/dev/null || true

# Configurar variables de entorno temporalmente
export ANDROID_HOME=~/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools

# Instalar componentes necesarios
sdkmanager --update
sdkmanager "platforms;android-33"
sdkmanager "build-tools;33.0.2"
sdkmanager "platform-tools"
sdkmanager "emulator"
```

### 4. Configurar Variables de Entorno Permanentemente
```bash
# Agregar al final de ~/.bashrc
echo 'export ANDROID_HOME=~/Android/Sdk' >> ~/.bashrc
echo 'export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin' >> ~/.bashrc
echo 'export PATH=$PATH:$ANDROID_HOME/platform-tools' >> ~/.bashrc
echo 'export PATH=$PATH:$ANDROID_HOME/emulator' >> ~/.bashrc

# Recargar configuración
source ~/.bashrc

# Verificar configuración
echo $ANDROID_HOME
adb version
```

### 5. Instalar Gradle
```bash
# Método 1: Usando SDKMAN (recomendado)
curl -s "https://get.sdkman.io" | bash
source ~/.sdkman/bin/sdkman-init.sh
sdk install gradle

# Método 2: Descarga directa
cd ~/android-tools
wget https://services.gradle.org/distributions/gradle-8.4-bin.zip
unzip gradle-8.4-bin.zip
sudo mv gradle-8.4 /opt/gradle
echo 'export PATH=$PATH:/opt/gradle/bin' >> ~/.bashrc
source ~/.bashrc

# Verificar instalación
gradle --version
```

## Configuración Específica por Framework

### Para Proyecto Android Nativo
```bash
# Crear nuevo proyecto (si no existe)
android create project \
    --target android-33 \
    --name StockGestor \
    --path ./StockGestor \
    --activity MainActivity \
    --package com.stockgestor.app
```

### Para React Native
```bash
# Instalar React Native CLI
npm install -g @react-native-community/cli

# Crear proyecto (si no existe)
npx react-native init StockGestor

# Verificar configuración
npx react-native doctor
```

### Para Flutter
```bash
# Descargar Flutter
cd ~/android-tools
git clone https://github.com/flutter/flutter.git -b stable

# Agregar a PATH
echo 'export PATH=$PATH:~/android-tools/flutter/bin' >> ~/.bashrc
source ~/.bashrc

# Configurar Flutter
flutter config --android-sdk ~/Android/Sdk
flutter doctor --android-licenses
flutter doctor
```

### Para Ionic/Cordova
```bash
# Instalar Ionic CLI
npm install -g @ionic/cli cordova

# Crear proyecto (si no existe)
ionic start StockGestor tabs --type=angular

# Agregar plataforma Android
cd StockGestor
ionic capacitor add android
```

## Verificación de Instalación

### Comandos de Verificación
```bash
# Verificar herramientas principales
java -version
gradle --version
adb version

# Verificar SDK
sdkmanager --list | grep "platforms;android"

# Verificar variables de entorno
echo "ANDROID_HOME: $ANDROID_HOME"
echo "PATH contiene Android: $(echo $PATH | grep -o Android)"

# Listar dispositivos conectados
adb devices
```

### Script de Verificación Automática
```bash
#!/bin/bash
echo "=== Verificación de Entorno Android ==="

# Java
if command -v java &> /dev/null; then
    echo "✅ Java: $(java -version 2>&1 | head -1)"
else
    echo "❌ Java no instalado"
fi

# Gradle
if command -v gradle &> /dev/null; then
    echo "✅ Gradle: $(gradle --version | head -1)"
else
    echo "❌ Gradle no instalado"
fi

# Android SDK
if [ -n "$ANDROID_HOME" ] && [ -d "$ANDROID_HOME" ]; then
    echo "✅ Android SDK: $ANDROID_HOME"
else
    echo "❌ Android SDK no configurado"
fi

# ADB
if command -v adb &> /dev/null; then
    echo "✅ ADB: $(adb version | head -1)"
else
    echo "❌ ADB no disponible"
fi

echo "=== Fin de Verificación ==="
```

## Troubleshooting Común

### Error: "ANDROID_HOME not set"
```bash
export ANDROID_HOME=~/Android/Sdk
echo 'export ANDROID_HOME=~/Android/Sdk' >> ~/.bashrc
```

### Error: "sdkmanager: command not found"
```bash
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin
```

### Error: "Gradle daemon disappeared"
```bash
./gradlew --stop
./gradlew clean
```

### Error: "SDK location not found"
```bash
# Crear archivo local.properties en la raíz del proyecto
echo "sdk.dir=$ANDROID_HOME" > local.properties
```

## Próximos Pasos

Una vez configurado el entorno:

1. **Clonar/Crear tu proyecto StockGestor**
2. **Verificar que compile sin errores**
3. **Seguir la guía GUIA_GENERAR_APK.md**
4. **Generar tu primer APK**

## Recursos Adicionales

- [Documentación oficial Android](https://developer.android.com/studio/install)
- [React Native Environment Setup](https://reactnative.dev/docs/environment-setup)
- [Flutter Installation](https://docs.flutter.dev/get-started/install/linux)
- [Ionic Installation](https://ionicframework.com/docs/installation/cli)