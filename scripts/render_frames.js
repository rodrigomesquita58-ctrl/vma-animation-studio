'use strict';
const fs=require('fs'),path=require('path');
const VMA=require('../assets/engine.js');
function getCanvas(){
 const candidates=[process.env.VMA_CANVAS_PATH,'@napi-rs/canvas','/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/@napi-rs/canvas'].filter(Boolean);
 for(const mod of candidates){try{return require(mod)}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e}}
 throw Error('Instale @napi-rs/canvas ou aponte VMA_CANVAS_PATH para o pacote instalado.');
}
const {createCanvas}=getCanvas();
const [json,mode,start,end,fps]=process.argv.slice(2);
if(!json||!mode)throw Error('Uso: render_frames.js projeto.json jpeg <segundo> | frames <primeiro-frame> <fim-exclusivo> <fps>');
const project=JSON.parse(fs.readFileSync(json,'utf8')),r=VMA.createRenderer(createCanvas,project);
if(mode==='jpeg'){const t=Number(start);if(!Number.isFinite(t)||t<0||t>=r.total)throw Error('Tempo de preview inválido');fs.writeSync(1,r.render(t).toBuffer('image/jpeg',92))}
else if(mode==='frames'){let a=Number(start),b=Number(end),f=Number(fps);if(!Number.isInteger(a)||!Number.isInteger(b)||!Number.isFinite(f)||a<0||b<=a||f<1)throw Error('Intervalo inválido');for(let i=a;i<b;i++)fs.writeSync(1,r.render(i/f).toBuffer('image/jpeg',88));}
else throw Error('Modo desconhecido: '+mode);
