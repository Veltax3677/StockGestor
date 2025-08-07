from flask import Flask, request, jsonify, send_file, render_template
from flask_cors import CORS
import os
import tempfile
import uuid
from audio_processor import AudioProcessor
from werkzeug.utils import secure_filename
import threading
import time

app = Flask(__name__)
CORS(app)

# Configuración
UPLOAD_FOLDER = 'uploads'
PROCESSED_FOLDER = 'processed'
ALLOWED_EXTENSIONS = {'wav', 'mp3'}
MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file size

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['PROCESSED_FOLDER'] = PROCESSED_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_CONTENT_LENGTH

# Crear directorios si no existen
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(PROCESSED_FOLDER, exist_ok=True)

# Instancia del procesador de audio
audio_processor = AudioProcessor()

# Almacén en memoria para el estado de procesamiento
processing_status = {}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def cleanup_old_files():
    """Limpia archivos más antiguos de 1 hora"""
    while True:
        try:
            current_time = time.time()
            for folder in [UPLOAD_FOLDER, PROCESSED_FOLDER]:
                for filename in os.listdir(folder):
                    filepath = os.path.join(folder, filename)
                    if os.path.isfile(filepath):
                        file_age = current_time - os.path.getctime(filepath)
                        if file_age > 3600:  # 1 hora
                            os.remove(filepath)
        except Exception as e:
            print(f"Error en cleanup: {e}")
        time.sleep(300)  # Ejecutar cada 5 minutos

# Iniciar hilo de limpieza
cleanup_thread = threading.Thread(target=cleanup_old_files, daemon=True)
cleanup_thread.start()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/upload', methods=['POST'])
def upload_file():
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No se encontró archivo'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'No se seleccionó archivo'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': 'Formato de archivo no permitido. Use WAV o MP3'}), 400
        
        # Generar ID único para el archivo
        file_id = str(uuid.uuid4())
        filename = secure_filename(file.filename)
        file_extension = filename.rsplit('.', 1)[1].lower()
        
        # Guardar archivo original
        original_path = os.path.join(UPLOAD_FOLDER, f"{file_id}.{file_extension}")
        file.save(original_path)
        
        # Inicializar estado de procesamiento
        processing_status[file_id] = {
            'status': 'uploaded',
            'original_filename': filename,
            'progress': 0
        }
        
        return jsonify({
            'success': True,
            'file_id': file_id,
            'original_filename': filename
        })
        
    except Exception as e:
        return jsonify({'error': f'Error al subir archivo: {str(e)}'}), 500

@app.route('/process/<file_id>', methods=['POST'])
def process_audio(file_id):
    try:
        if file_id not in processing_status:
            return jsonify({'error': 'Archivo no encontrado'}), 404
        
        # Obtener parámetros de procesamiento
        data = request.get_json() or {}
        bit_depth = data.get('bit_depth', 8)
        sample_rate = data.get('sample_rate', 22050)
        distortion = data.get('distortion', 0.3)
        
        # Actualizar estado
        processing_status[file_id]['status'] = 'processing'
        processing_status[file_id]['progress'] = 10
        
        # Encontrar archivo original
        original_path = None
        for ext in ['wav', 'mp3']:
            potential_path = os.path.join(UPLOAD_FOLDER, f"{file_id}.{ext}")
            if os.path.exists(potential_path):
                original_path = potential_path
                break
        
        if not original_path:
            return jsonify({'error': 'Archivo original no encontrado'}), 404
        
        # Procesar en hilo separado
        def process_in_background():
            try:
                processed_path = os.path.join(PROCESSED_FOLDER, f"{file_id}_8bit.wav")
                
                success = audio_processor.convert_to_8bit(
                    original_path, 
                    processed_path,
                    bit_depth=bit_depth,
                    sample_rate=sample_rate,
                    distortion=distortion,
                    progress_callback=lambda p: processing_status.update({file_id: {**processing_status[file_id], 'progress': p}})
                )
                
                if success:
                    processing_status[file_id]['status'] = 'completed'
                    processing_status[file_id]['progress'] = 100
                    processing_status[file_id]['processed_path'] = processed_path
                else:
                    processing_status[file_id]['status'] = 'error'
                    processing_status[file_id]['error'] = 'Error en el procesamiento'
                    
            except Exception as e:
                processing_status[file_id]['status'] = 'error'
                processing_status[file_id]['error'] = str(e)
        
        thread = threading.Thread(target=process_in_background)
        thread.start()
        
        return jsonify({'success': True, 'message': 'Procesamiento iniciado'})
        
    except Exception as e:
        return jsonify({'error': f'Error al procesar: {str(e)}'}), 500

@app.route('/status/<file_id>')
def get_status(file_id):
    if file_id not in processing_status:
        return jsonify({'error': 'Archivo no encontrado'}), 404
    
    return jsonify(processing_status[file_id])

@app.route('/download/<file_id>')
def download_file(file_id):
    try:
        if file_id not in processing_status:
            return jsonify({'error': 'Archivo no encontrado'}), 404
        
        status = processing_status[file_id]
        if status['status'] != 'completed':
            return jsonify({'error': 'Archivo no procesado o procesamiento fallido'}), 400
        
        processed_path = status.get('processed_path')
        if not processed_path or not os.path.exists(processed_path):
            return jsonify({'error': 'Archivo procesado no encontrado'}), 404
        
        original_name = status['original_filename']
        download_name = f"8bit_{original_name.rsplit('.', 1)[0]}.wav"
        
        return send_file(
            processed_path,
            as_attachment=True,
            download_name=download_name,
            mimetype='audio/wav'
        )
        
    except Exception as e:
        return jsonify({'error': f'Error al descargar: {str(e)}'}), 500

@app.route('/play/<file_id>')
def play_file(file_id):
    try:
        if file_id not in processing_status:
            return jsonify({'error': 'Archivo no encontrado'}), 404
        
        status = processing_status[file_id]
        if status['status'] != 'completed':
            return jsonify({'error': 'Archivo no procesado'}), 400
        
        processed_path = status.get('processed_path')
        if not processed_path or not os.path.exists(processed_path):
            return jsonify({'error': 'Archivo procesado no encontrado'}), 404
        
        return send_file(processed_path, mimetype='audio/wav')
        
    except Exception as e:
        return jsonify({'error': f'Error al reproducir: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)