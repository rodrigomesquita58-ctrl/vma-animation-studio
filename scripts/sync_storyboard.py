#!/usr/bin/env python3
"""Re-time a storyboard with actual SRT timings, preserving all beats, no guessed audio timestamps."""
import argparse, json, re, unicodedata, difflib
from pathlib import Path
def parse_time(x):
 h,m,s=x.replace(',','.').split(':');return int(h)*3600+int(m)*60+float(s)
def cues(path):
 txt=Path(path).read_text(encoding='utf-8-sig').replace('\r\n','\n');out=[]
 for part in re.split(r'\n\s*\n',txt.strip()):
  m=re.search(r'^(\d{2}:\d{2}:\d{2}[,.]\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}[,.]\d{3}).*$',part,re.M)
  if m:out.append((parse_time(m[1]),parse_time(m[2]),' '.join(part[m.end():].split())))
 if not out or any(b[0]<a[0] for a,b in zip(out,out[1:])):raise ValueError('SRT ausente ou fora de ordem')
 return out
def norm(t):
 t=''.join(c for c in unicodedata.normalize('NFKD',t.lower()) if not unicodedata.combining(c))
 return ' '.join(re.findall(r'[a-z0-9]+',t))
def compare(a,b):return difflib.SequenceMatcher(None,norm(a),norm(b),autojunk=False).ratio()
def main():
 ap=argparse.ArgumentParser();ap.add_argument('project');ap.add_argument('srt');ap.add_argument('output');ap.add_argument('--audio-duration',type=float,required=True,help='duração medida do arquivo por ffprobe');ap.add_argument('--max-duration',type=float);ap.add_argument('--target',type=float);ap.add_argument('--max-speed',type=float,default=1.30);ap.add_argument('--cue-starts',help='índices 1-based das primeiras cues de cada beat, separados por vírgula; necessário quando os textos diferem');ap.add_argument('--allow-text-mismatch',action='store_true');a=ap.parse_args()
 if Path(a.output).exists():raise ValueError('A saída já existe; use um nome novo')
 p=json.loads(Path(a.project).read_text());cs=cues(a.srt);bs=[b for s in p['scenes'] for b in s['beats']];N=len(bs)
 if a.audio_duration<=0 or cs[-1][1]>a.audio_duration+.25:raise ValueError('Duração do áudio incompatível com SRT')
 if a.cue_starts:starts=[int(i)-1 for i in a.cue_starts.split(',')]
 else:
  starts=[];j=0
  for i,b in enumerate(bs):
   starts.append(j)
   remaining=N-i-1;upper=len(cs)-remaining
   if j>=upper:raise ValueError('Faltam cues; informe --cue-starts após ouvir/revisar')
   k=max(range(j+1,upper+1),key=lambda k:compare(b['caption'],' '.join(x[2] for x in cs[j:k])))
   j=k
  if j!=len(cs):raise ValueError('Restaram cues; informe --cue-starts')
 if len(starts)!=N or starts[0]!=0 or any(y<=x for x,y in zip(starts,starts[1:])) or starts[-1]>=len(cs):raise ValueError('Mapa de cues deve começar em 1, crescer e conter um índice por beat')
 bounds=[0]+[cs[j][0] for j in starts[1:]]+[a.audio_duration]
 for i,(b,j,k) in enumerate(zip(bs,starts,starts[1:]+[len(cs)])):
  sc=compare(b['caption'],' '.join(x[2] for x in cs[j:k]))
  if sc<.72 and not a.allow_text_mismatch:raise ValueError(f'Beat {i+1}: texto divergente ({sc:.2f}); revise transcrição/roteiro e mapeie as cues explicitamente.')
 duration=a.target or min(a.audio_duration,a.max_duration or a.audio_duration)
 if duration<=0 or a.max_duration and duration>a.max_duration:raise ValueError('Duração de destino inválida')
 speed=a.audio_duration/duration
 if speed>a.max_speed or speed<.75:raise ValueError(f'Fala exigiria velocidade {speed:.2f}x. Encurte o roteiro ou altere o limite com autorização.')
 times=[t/speed for t in bounds];j=0
 for s in p['scenes']:
  start=times[j]
  for b in s['beats']:
   b['start']=round(times[j]-start,6);b['end']=round(times[j+1]-start,6);j+=1
  s['duration']=round(times[j]-start,6)
 p['audio_speed']=speed;p['timing_source']='SRT da narração real';p['source_audio_duration']=a.audio_duration
 Path(a.output).write_text(json.dumps(p,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
 print(f'{N} beats mapeados: {a.audio_duration:.2f}s -> {duration:.2f}s; áudio {speed:.3f}x.')
if __name__=='__main__':main()
