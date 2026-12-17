#!/usr/bin/env python3
"""Render the reusable VMA engine to a phone-compatible MP4 and optional offline preview."""
import argparse, base64, concurrent.futures, json, math, os, shutil, subprocess, tempfile, re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];NODE=ROOT/'scripts/render_frames.js';ENGINE=ROOT/'assets/engine.js'
ASPECT={'9:16':(720,1280),'16:9':(1280,720),'1:1':(1080,1080)}
SETS={'stage','city','shop','office','home'}
PROPS={'phone','cart','paper','coins','coin','chart','check','arrow','package','card'}
def run(args,**kw):return subprocess.run([str(x) for x in args],check=True,**kw)
def probe(p):
 return json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(p)]))
def validate(p):
 if not isinstance(p.get('scenes'),list) or not p['scenes']:raise ValueError('scenes não pode ser vazio')
 aspect=p.get('aspect','9:16'); default=ASPECT.get(aspect)
 if not default:raise ValueError('aspect deve ser 9:16, 16:9 ou 1:1')
 w,h=p.get('resolution',default)
 if not all(isinstance(x,int) and 360<=x<=3840 and x%2==0 for x in (w,h)) or w*default[1]!=h*default[0]:raise ValueError('resolução par e proporção exata obrigatórias')
 chars=p.get('characters',{})
 if not isinstance(chars,dict):raise ValueError('characters deve ser objeto')
 for i,s in enumerate(p['scenes']):
  d=float(s['duration'])
  if not .5<=d<=120:raise ValueError(f'Cena {i+1}: duração inválida')
  if len(s.get('colors',[]))!=2 or not all(re.fullmatch(r'#[a-fA-F0-9]{6}',x) for x in s['colors']):raise ValueError(f'Cena {i+1}: colors deve conter duas cores hex #RRGGBB')
  if s.get('set','stage') not in SETS:raise ValueError(f'Cena {i+1}: cenário inválido')
  if not s.get('title'):raise ValueError(f'Cena {i+1}: title obrigatório')
  last=0
  for b in s.get('beats',[]):
   if not -1e-6<=b['start']<b['end']<=d+1e-5 or b['start']<last-1e-5:raise ValueError(f'Cena {i+1}: beats fora de ordem/sobrepostos')
   if not b.get('caption'):raise ValueError(f'Cena {i+1}: caption vazio')
   last=b['end']
  for a in s.get('cast',[]):
   if a.get('id') not in chars:raise ValueError(f'Cena {i+1}: personagem inexistente: {a.get("id")}')
  for o in s.get('props',[]):
   if o.get('type') not in PROPS:raise ValueError(f'Cena {i+1}: prop inválido')
   if o.get('type')=='chart' and (not o.get('values') or any(not isinstance(n,(int,float)) or n<0 for n in o['values'])):raise ValueError('chart exige valores não negativos; use visual personalizado para séries negativas')
 return w,h,sum(float(s['duration']) for s in p['scenes'])
def filter_audio(speed,total):
 return f'atempo={speed:.10f},loudnorm=I=-16:TP=-1.5:LRA=8,aresample=48000,apad,atrim=duration={total:.9f}'
def preview_html(p,html,audio=None):
 j=json.dumps(p,ensure_ascii=False).replace('<','\\u003c').replace('>','\\u003e').replace('&','\\u0026')
 engine=ENGINE.read_text().replace('</script','<\\/script')
 media='' if not audio else '<audio id="narration" preload="auto" src="data:audio/mpeg;base64,'+base64.b64encode(Path(audio).read_bytes()).decode()+'"></audio>'
 page='''<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>VMA Animation Studio</title><style>body{margin:0;background:#0a1019;color:#fff;font:16px system-ui;display:grid;justify-items:center;padding:12px;gap:12px}canvas{max-width:100%;max-height:78svh;object-fit:contain;border-radius:12px}#controls{display:flex;align-items:center;gap:10px;width:min(95vw,720px)}button{padding:9px 14px;border-radius:7px;border:0;background:#f3c47a;color:#14202a;font-weight:700}input{flex:1;min-width:60px}</style><main id="screen"></main><div id="controls"><button id="play">▶ Reproduzir</button><input type="range" min="0" step="0.02" value="0" id="seek"><span id="time"></span></div>'''+media+'<script>'+engine+'</script><script>const plan='+j+''';
 const r=VMA.createRenderer((w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},plan);screen.replaceChildren(r.canvas);const seek=document.getElementById('seek'),play=document.getElementById('play'),time=document.getElementById('time'),audio=document.getElementById('narration');seek.max=r.total;let t=0,base=0,playing=false;
 function draw(){r.render(t);seek.value=t;time.textContent=Math.floor(t)+' / '+Math.round(r.total)+' s'}
 function tick(ts){if(!playing)return;t=Math.min(r.total,audio?audio.currentTime:(ts-base)/1000);draw();if(t>=r.total-.03||audio?.ended){playing=false;play.textContent='↻ Repetir';return}requestAnimationFrame(tick)}
 play.onclick=async()=>{if(playing){playing=false;audio?.pause();play.textContent='▶ Continuar';return}if(t>=r.total-.05)t=0;if(audio){audio.currentTime=t;try{await audio.play()}catch(e){alert('Não foi possível iniciar o áudio. Use o MP4.');return}}base=performance.now()-t*1000;playing=true;play.textContent='Ⅱ Pausar';requestAnimationFrame(tick)};
 seek.oninput=()=>{t=+seek.value;if(audio)audio.currentTime=t;base=performance.now()-t*1000;draw()};draw();
 </script></html>'''
 # window.screen is a built-in; do not rely on globals named by element ids.
 page=page.replace('screen.replaceChildren(r.canvas)','document.getElementById("screen").replaceChildren(r.canvas)')
 html.write_text(page,encoding='utf-8')
def render_part(project,a,b,fps,out,threads):
 with subprocess.Popen(['node',str(NODE),str(project),'frames',str(a),str(b),str(fps)],stdout=subprocess.PIPE) as src:
  try:run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',str(fps),'-vcodec','mjpeg','-i','-','-an','-c:v','libx264','-threads',str(threads),'-preset','veryfast','-crf','21','-pix_fmt','yuv420p',out],stdin=src.stdout)
  finally:src.stdout.close()
  if src.wait()!=0:raise RuntimeError('Falha na renderização dos quadros')
def main():
 ap=argparse.ArgumentParser();ap.add_argument('project',type=Path);ap.add_argument('--out',type=Path,required=True);ap.add_argument('--narration',type=Path);ap.add_argument('--fps',type=int,default=24,choices=[15,20,24,25,30]);ap.add_argument('--workers',type=int,default=2);ap.add_argument('--html',type=Path);ap.add_argument('--previews',type=Path);ap.add_argument('--preview-only',action='store_true');a=ap.parse_args()
 p=json.loads(a.project.read_text());w,h,total=validate(p);frames=round(total*a.fps);encoded_total=frames/a.fps
 for tool in ('node','ffmpeg','ffprobe'):
  if not shutil.which(tool):raise RuntimeError(f'Requisito ausente: {tool}')
 if not a.preview_only and a.out.exists():raise ValueError('MP4 de saída já existe, escolha novo nome')
 if a.html and a.html.exists():raise ValueError('HTML de saída já existe, escolha novo nome')
 speed=float(p.get('audio_speed',1))
 if a.narration:
  dur=float(probe(a.narration)['format']['duration'])
  if not .75<=speed<=1.35 or abs(dur/speed-total)>.24:raise ValueError('Narração não sincronizada: execute sync_storyboard.py com SRT real. Não corte palavras.')
 if a.previews:
  a.previews.mkdir(parents=True,exist_ok=True);st=0
  for i,s in enumerate(p['scenes']):
   target=a.previews/f'scene_{i+1:03}.jpg'
   with target.open('wb') as f:run(['node',NODE,a.project,'jpeg',st+s['duration']/2],stdout=f)
   st+=s['duration']
 if a.preview_only:
  if a.html:preview_html(p,a.html)
  print('Previews prontas');return
 a.out.parent.mkdir(parents=True,exist_ok=True)
 with tempfile.TemporaryDirectory(prefix='vma-render-',dir=a.out.parent) as tmp:
  tmp=Path(tmp);n=max(1,min(a.workers,8,frames));ranges=[(round(k*frames/n),round((k+1)*frames/n)) for k in range(n)];parts=[tmp/f'p{k}.mp4' for k in range(n)]
  with concurrent.futures.ThreadPoolExecutor(max_workers=n) as pool:
   futures=[pool.submit(render_part,a.project,x,y,a.fps,parts[k],max(1,min(3,(os.cpu_count() or 2)//n))) for k,(x,y) in enumerate(ranges)]
   for f in concurrent.futures.as_completed(futures):f.result()
  cat=tmp/'concat.txt';cat.write_text(''.join(f"file '{z.name}'\n" for z in parts));draft=tmp/'result.mp4'
  cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i',cat]
  if a.narration:cmd+=['-i',a.narration,'-map','0:v:0','-map','1:a:0','-c:v','copy','-af',filter_audio(speed,encoded_total),'-c:a','aac','-b:a','160k','-t',str(encoded_total)]
  else:cmd+=['-map','0:v:0','-c:v','copy']
  run(cmd+['-movflags','+faststart',draft])
  info=probe(draft);vs=next(x for x in info['streams'] if x['codec_type']=='video');audio=next((x for x in info['streams'] if x['codec_type']=='audio'),None)
  assert (vs['width'],vs['height'])==(w,h) and abs(float(info['format']['duration'])-encoded_total)<.12
  assert bool(audio)==bool(a.narration)
  run(['ffmpeg','-v','error','-i',draft,'-f','null','-'])
  if a.html:
   embed=None
   if audio:
    embed=tmp/'voice.mp3';run(['ffmpeg','-v','error','-y','-i',draft,'-vn','-c:a','libmp3lame','-b:a','96k',embed])
   preview_html(p,a.html,embed)
  shutil.move(draft,a.out)
 print(json.dumps({'output':str(a.out.resolve()),'width':w,'height':h,'fps':a.fps,'frames':frames,'duration':encoded_total,'audio':bool(a.narration),'size':a.out.stat().st_size},ensure_ascii=False,indent=2))
if __name__=='__main__':main()
