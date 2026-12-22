// لقطة: يسمع صوت الفيديو ويكتبه (Whisper small يشتغل على الجهاز نفسه، ينحمل مرة وحدة وينحفظ)
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';

env.allowLocalModels = false;
env.useBrowserCache = true;
// الآيفون ذاكرته أقل: ياخذ النموذج الأخف عشان ما يعلق
const MODELS = {small:'onnx-community/whisper-small_timestamped', base:'onnx-community/whisper-base_timestamped'};
let asr = null, dev = '';

async function load(prefer, which){
  if(asr) return;
  const prog = p => { if(p.status === 'progress' && p.total) postMessage({t:'dl', file:p.file, loaded:p.loaded, total:p.total}); };
  const tries = [];
  tries.push(['wasm', {encoder_model:'q8', decoder_model_merged:'q8'}]);
  let err;
  for(const [device, dtype] of tries){
    try{
      if(device === 'webgpu'){ const a = await navigator.gpu.requestAdapter(); if(!a) throw new Error('no adapter'); }
      asr = await pipeline('automatic-speech-recognition', MODELS[which] || MODELS.small, {device, dtype, progress_callback:prog});
      dev = device; return;
    }catch(e){ err = e; asr = null; }
  }
  throw err;
}

onmessage = async ({data:m}) => {
  try{
    if(m.t === 'go'){
      postMessage({t:'st', s:'load'});
      await load(m.prefer, m.model);
      postMessage({t:'st', s:'run', dev});
      const o = {chunk_length_s:30, stride_length_s:5, return_timestamps:m.words ? 'word' : true, task:'transcribe'};
      if(m.lang && m.lang !== 'auto') o.language = m.lang;
      // كل مقطع فيه كلام ينسمع بروحه، وبعدها نرجع الوقت لمكانه بالفيديو
      const segs = m.segs || [{a:0, audio:m.audio}], all = []; let text = '';
      for(let i = 0; i < segs.length; i++){
        postMessage({t:'seg', i, n:segs.length});
        let r;
        try{ r = await asr(segs[i].audio, o); }
        catch(e){ if(o.return_timestamps !== 'word') throw e; o.return_timestamps = true; r = await asr(segs[i].audio, o); }
        text += ' ' + (r.text || '');
        (r.chunks || []).forEach(c => all.push({text:c.text, timestamp:[(c.timestamp[0] ?? 0) + segs[i].a, c.timestamp[1] == null ? null : c.timestamp[1] + segs[i].a]}));
      }
      postMessage({t:'done', text, chunks:all, words:o.return_timestamps === 'word', dev});
    }
  }catch(e){ postMessage({t:'err', e:String(e && e.message || e)}); }
};
