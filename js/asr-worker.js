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
  // النت ممكن يقطع وقت التحميل: نعيد المحاولة، والملفات اللي خلصت محفوظة
  const Q = ['wasm', {encoder_model:'q8', decoder_model_merged:'q8'}], tries = [Q, Q, Q];
  let err;
  for(const [device, dtype] of tries){
    try{
      if(device === 'webgpu'){ const a = await navigator.gpu.requestAdapter(); if(!a) throw new Error('no adapter'); }
      asr = await pipeline('automatic-speech-recognition', MODELS[which] || MODELS.small, {device, dtype, progress_callback:prog});
      dev = device; return;
    }catch(e){ err = e; asr = null; await new Promise(r => setTimeout(r, 1500)); }
  }
  throw err;
}

const loops = x => { const w = (x || '').trim().split(/\s+/); return w.length >= 8 && new Set(w).size / w.length < .3; };

onmessage = async ({data:m}) => {
  let step = 'load';
  try{
    if(m.t === 'go'){
      postMessage({t:'st', s:'load'});
      await load(m.prefer, m.model);
      step = 'run'; postMessage({t:'st', s:'run', dev});
      const o = {chunk_length_s:30, stride_length_s:5, return_timestamps:m.words ? 'word' : true, task:'transcribe'};
      if(m.lang && m.lang !== 'auto') o.language = m.lang;
      // كل مقطع فيه كلام ينسمع بروحه، وبعدها نرجع الوقت لمكانه بالفيديو
      const segs = m.segs || [{a:0, audio:m.audio}], all = []; let text = '';
      for(let i = 0; i < segs.length; i++){
        postMessage({t:'seg', i, n:segs.length});
        let r;
        try{ r = await asr(segs[i].audio, o); }
        catch(e){ if(o.return_timestamps !== 'word') throw e; o.return_timestamps = true; r = await asr(segs[i].audio, o); }
        // أحياناً يعلق ويكرر نفس الكلمة (موسيقى مع الكلام): نعيد المقطع ونمنعه من التكرار
        if(loops(r.text)){ try{ const r2 = await asr(segs[i].audio, {...o, no_repeat_ngram_size:3, repetition_penalty:1.2}); r = r2; }catch(e){} if(loops(r.text)) continue; }
        text += ' ' + (r.text || '');
        (r.chunks || []).forEach(c => all.push({text:c.text, timestamp:[(c.timestamp[0] ?? 0) + segs[i].a, c.timestamp[1] == null ? null : c.timestamp[1] + segs[i].a]}));
      }
      postMessage({t:'done', text, chunks:all, words:o.return_timestamps === 'word', dev});
    }
  }catch(e){ postMessage({t:'err', step, e:String(e && e.message || e)}); }
};
