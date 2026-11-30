# cb_pron_test.py <out_dir> "plain1=respelled1|plain2=respelled2": synthesise each name plain and respelled with Chatterbox (default narrator voice), then transcribe with faster-whisper.
# Run synth with ~/.alfie/cbvenv/bin/python and check with ~/.alfie/asrvenv/bin/python:  python cb_pron_test.py synth OUT "A=a|B=b" ; python cb_pron_test.py check OUT
import sys, os, json
mode, O = sys.argv[1], sys.argv[2]; os.makedirs(O, exist_ok=True)
if mode == 'synth':
    import numpy as np, soundfile as sf, torch
    from chatterbox.tts import ChatterboxTTS
    torch.set_num_threads(os.cpu_count() or 4); M = ChatterboxTTS.from_pretrained(device='cpu'); meta = []
    for i, pair in enumerate(sys.argv[3].split('|')):
        plain, resp = pair.split('=')
        for k, w in (('plain', plain), ('resp', resp)):
            torch.manual_seed(7); a = M.generate(f'The next word is {w}.', exaggeration=0.4, cfg_weight=0.5).squeeze().cpu().numpy()
            f = f'{O}/w{i}_{k}.wav'; sf.write(f, a, M.sr); meta.append({'f': f, 'word': plain, 'kind': k, 'said': w})
    json.dump(meta, open(O + '/meta.json', 'w'), indent=1); print('synth', len(meta))
else:
    from faster_whisper import WhisperModel
    import numpy as np, subprocess
    m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=2)
    for d in json.load(open(O + '/meta.json')):
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', d['f'], '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
        segs, _ = m.transcribe(np.frombuffer(raw, np.float32), language='en', beam_size=3); h = ' '.join(x.text for x in segs).strip().lower()
        h = h.replace('the next word is ', '')
        print(f"{d['word']:<16} {d['kind']:<5} said '{d['said']}' -> heard '{h}'")
