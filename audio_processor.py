import numpy as np
import librosa
import soundfile as sf
from scipy import signal
from pydub import AudioSegment
import os

class AudioProcessor:
    def __init__(self):
        self.supported_formats = ['wav', 'mp3']
    
    def convert_to_8bit(self, input_path, output_path, bit_depth=8, sample_rate=22050, distortion=0.3, progress_callback=None):
        """
        Convierte un archivo de audio a estilo 8bit/Chiptune
        
        Args:
            input_path: Ruta del archivo de entrada
            output_path: Ruta del archivo de salida
            bit_depth: Profundidad de bits (típicamente 8 para chiptune)
            sample_rate: Frecuencia de muestreo (22050Hz es típico para 8bit)
            distortion: Cantidad de distorsión a aplicar (0.0-1.0)
            progress_callback: Función callback para reportar progreso
        """
        try:
            if progress_callback:
                progress_callback(10)
            
            # Cargar el archivo de audio
            audio_data, original_sr = self._load_audio(input_path)
            
            if progress_callback:
                progress_callback(20)
            
            # Convertir a mono si es estéreo
            if len(audio_data.shape) > 1:
                audio_data = librosa.to_mono(audio_data)
            
            if progress_callback:
                progress_callback(30)
            
            # Resamplear a la frecuencia objetivo
            if original_sr != sample_rate:
                audio_data = librosa.resample(audio_data, orig_sr=original_sr, target_sr=sample_rate)
            
            if progress_callback:
                progress_callback(40)
            
            # Aplicar filtros y efectos 8bit
            audio_data = self._apply_8bit_effects(audio_data, sample_rate, distortion, progress_callback)
            
            if progress_callback:
                progress_callback(80)
            
            # Cuantizar a la profundidad de bits especificada
            audio_data = self._quantize_audio(audio_data, bit_depth)
            
            if progress_callback:
                progress_callback(90)
            
            # Guardar el archivo procesado
            sf.write(output_path, audio_data, sample_rate, subtype='PCM_16')
            
            if progress_callback:
                progress_callback(100)
            
            return True
            
        except Exception as e:
            print(f"Error en procesamiento: {e}")
            return False
    
    def _load_audio(self, input_path):
        """Carga un archivo de audio usando librosa o pydub según el formato"""
        try:
            # Intentar con librosa primero
            audio_data, sample_rate = librosa.load(input_path, sr=None)
            return audio_data, sample_rate
        except:
            # Si falla, usar pydub para MP3
            audio = AudioSegment.from_file(input_path)
            audio = audio.set_channels(1)  # Convertir a mono
            sample_rate = audio.frame_rate
            audio_data = np.array(audio.get_array_of_samples(), dtype=np.float32)
            audio_data = audio_data / (2**15)  # Normalizar a [-1, 1]
            return audio_data, sample_rate
    
    def _apply_8bit_effects(self, audio_data, sample_rate, distortion, progress_callback=None):
        """Aplica efectos característicos del sonido 8bit/Chiptune"""
        
        # 1. Aplicar filtro pasa-bajos agresivo para simular limitaciones hardware
        cutoff_freq = 8000  # Frecuencia de corte típica para sonido 8bit
        nyquist = sample_rate / 2
        normalized_cutoff = cutoff_freq / nyquist
        b, a = signal.butter(4, normalized_cutoff, btype='low')
        audio_data = signal.filtfilt(b, a, audio_data)
        
        if progress_callback:
            progress_callback(50)
        
        # 2. Aplicar distorsión/saturación
        if distortion > 0:
            # Distorsión suave tipo tanh
            audio_data = np.tanh(audio_data * (1 + distortion * 4))
            
            # Agregar un poco de distorsión armónica
            audio_data += 0.1 * distortion * np.sin(audio_data * 2 * np.pi * 3)
        
        if progress_callback:
            progress_callback(60)
        
        # 3. Aplicar reducción de rango dinámico (compresión)
        threshold = 0.3
        ratio = 4.0
        audio_data = self._simple_compressor(audio_data, threshold, ratio)
        
        if progress_callback:
            progress_callback(70)
        
        # 4. Agregar un poco de ruido para simular el carácter analógico
        noise_level = 0.002
        noise = np.random.normal(0, noise_level, len(audio_data))
        audio_data += noise
        
        # 5. Normalizar para evitar clipping
        max_val = np.max(np.abs(audio_data))
        if max_val > 1.0:
            audio_data = audio_data / max_val * 0.95
        
        return audio_data
    
    def _simple_compressor(self, audio_data, threshold, ratio):
        """Aplica compresión simple para reducir el rango dinámico"""
        output = np.copy(audio_data)
        above_threshold = np.abs(output) > threshold
        
        # Aplicar compresión solo a las partes que exceden el umbral
        output[above_threshold] = threshold + (output[above_threshold] - threshold) / ratio
        
        return output
    
    def _quantize_audio(self, audio_data, bit_depth):
        """Cuantiza el audio a la profundidad de bits especificada"""
        # Calcular el número de niveles de cuantización
        num_levels = 2 ** bit_depth
        
        # Cuantizar
        audio_data_quantized = np.round(audio_data * (num_levels - 1)) / (num_levels - 1)
        
        # Asegurar que los valores estén en el rango [-1, 1]
        audio_data_quantized = np.clip(audio_data_quantized, -1.0, 1.0)
        
        return audio_data_quantized
    
    def get_audio_info(self, file_path):
        """Obtiene información básica del archivo de audio"""
        try:
            audio_data, sample_rate = self._load_audio(file_path)
            duration = len(audio_data) / sample_rate
            
            return {
                'duration': duration,
                'sample_rate': sample_rate,
                'channels': 1 if len(audio_data.shape) == 1 else audio_data.shape[1],
                'samples': len(audio_data)
            }
        except Exception as e:
            return {'error': str(e)}
    
    def create_preview(self, input_path, output_path, start_time=0, duration=30):
        """Crea una vista previa de 30 segundos del audio original"""
        try:
            audio_data, sample_rate = self._load_audio(input_path)
            
            start_sample = int(start_time * sample_rate)
            end_sample = int((start_time + duration) * sample_rate)
            
            preview_data = audio_data[start_sample:end_sample]
            
            sf.write(output_path, preview_data, sample_rate, subtype='PCM_16')
            return True
        except Exception as e:
            print(f"Error creando preview: {e}")
            return False