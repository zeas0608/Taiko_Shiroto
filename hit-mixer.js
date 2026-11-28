/* Persistent hit mixer: one AudioWorklet node for all drum hits. */
class TaikoHitMixer extends AudioWorkletProcessor {
 constructor(){super();this.samples={};this.voices=Array.from({length:64},()=>({data:null,pos:0,at:0}));this.port.onmessage=({data:m})=>{if(m.type==='sample'){this.samples[m.name]=m.pcm;return}if(m.type==='clear'){for(const v of this.voices)v.data=null;return}if(m.type!=='hit')return;const d=this.samples[m.name];if(!d)return;let v=this.voices.find(v=>!v.data);if(!v)v=this.voices.reduce((a,b)=>a.at<b.at?a:b);v.data=d;v.pos=0;v.at=Math.max(currentFrame,m.frame||0)}}
 process(inputs,outputs){const ch=outputs[0];if(!ch?.length)return true;const a=ch[0],b=ch[1];a.fill(0);if(b)b.fill(0);for(const v of this.voices){if(!v.data)continue;let start=Math.max(0,v.at-currentFrame);if(start>=a.length)continue;let end=Math.min(a.length,start+v.data.length-v.pos);for(let i=start;i<end;i++){let x=v.data[v.pos++]*.65;a[i]+=x;if(b)b[i]+=x}if(v.pos>=v.data.length)v.data=null}for(let i=0;i<a.length;i++){let x=a[i];a[i]=Math.max(-1,Math.min(1,x));if(b)b[i]=a[i]}return true}
}
registerProcessor('taiko-hit-mixer',TaikoHitMixer);
