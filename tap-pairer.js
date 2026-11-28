/* Pair Pointer Events and Touch Events one-to-one, never suppress same-stream taps. */
(function(root){
class TapPairer {
 constructor(){this.pending=[];this.count={pointer:0,touch:0,accepted:0,duplicate:0};}
 reset(){this.pending=[];this.count={pointer:0,touch:0,accepted:0,duplicate:0};}
 feed(source,x,y,t,zone,now=t){this.count[source]=(this.count[source]||0)+1;this.pending=this.pending.filter(p=>now-p.now<=160);
 let best=-1,dist=Infinity;for(let i=0;i<this.pending.length;i++){let p=this.pending[i];if(p.source===source||p.zone!==zone||Math.abs(p.t-t)>32)continue;let d=Math.hypot(p.x-x,p.y-y);if(d<=24&&d<dist){best=i;dist=d}}
 if(best>=0){this.pending.splice(best,1);this.count.duplicate++;return false}
 this.pending.push({source,x,y,t,zone,now});this.count.accepted++;return true;
 }
}
if(typeof module!=='undefined'&&module.exports)module.exports=TapPairer;else root.TapPairer=TapPairer;
})(typeof globalThis!=='undefined'?globalThis:this);
