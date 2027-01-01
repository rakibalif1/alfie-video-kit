# pron_test.py synth|check <out_dir> "word1|word2|..." : synthesise each word in a carrier sentence with Kokoro (after say_text from pron_map) and
# transcribe with faster-whisper to see what a listener hears. Run synth with the Kokoro venv, check with the asr venv:
#   /root/.alfie/venv/bin/python tools/pron_test.py synth OUT "Ypres|Gallipoli"  ;  /root/.alfie/asrvenv/bin/python tools/pron_test.py check OUT
import sys, os, json
mode, O = sys.argv[1], sys.argv[2]; os.makedirs(O, exist_ok=True)
if mode == 'synth':
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from pron import say_text
    import soundfile as sf, tempfile, shutil, espeakng_loader
    from kokoro_onnx import Kokoro, EspeakConfig
    M = os.environ.get('ALFIE_HOME', '/root/.alfie') + '/models'
    data = os.path.join(tempfile.gettempdir(), 'kokoro-espeak-ng-data')
    if not os.path.isdir(data): shutil.copytree(espeakng_loader.get_data_path(), data)
    k = Kokoro(M + '/kokoro-v1.0.onnx', M + '/voices-v1.0.bin', espeak_config=EspeakConfig(lib_path=espeakng_loader.get_library_path(), data_path=data))
    words = sys.argv[3].split('|'); voice = os.environ.get('VOICE', 'bf_isabella'); meta = []
    for i, w in enumerate(words):
        s = say_text(f'The next word is {w}.'); a, sr = k.create(s, voice=voice, speed=0.95, lang='en-gb'); sf.write(f'{O}/w{i}.wav', a, sr); meta.append({'i': i, 'word': w, 'say': s})
    json.dump(meta, open(O + '/meta.json', 'w'), indent=1); print('synth', len(words))
else:
    from faster_whisper import WhisperModel
    import numpy as np, subprocess
    m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=2)
    for d in json.load(open(O + '/meta.json')):
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f"{O}/w{d['i']}.wav", '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
        segs, _ = m.transcribe(np.frombuffer(raw, np.float32), language='en', beam_size=3); h = ' '.join(x.text for x in segs).strip()
        print(f"{d['word']:<22} | say: {d['say'][17:]:<30} | heard: {h[17:] if h.lower().startswith('the next word is') else h}")
