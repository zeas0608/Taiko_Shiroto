/* Source-referenced OpenTaiko browser migration. Native 1280x720 geometry.
 * See PORTING.md for provenance and scope. */
(function(root){
const rows=[[214,-127],[239,-36],[263,55],[291,145],[324,314],[358,485],[386,574],[411,665],[436,756]];
const cursorX=[163,251,367,510,653,797,797];
const panel={x:211,y:26,w:858,h:528};
function bar(ms){let c=Math.floor(Math.sin(Math.max(0,Math.min(60,ms/2-200))*1.5*Math.PI/180)*62+1e-9);return {count:c,parts:[{src:[0,0,632,21],dest:[324,326-c-10.5,632,21]},{src:[0,21,632,48],dest:[324,360-24*(1+c/23.6),632,48*(1+c/23.6)]},{src:[0,69,632,23],dest:[324,394+c-11.5,632,23]}]}}
function card(c){if(c===4)return {src:[743,0,137,236],dest:[855,270,137,236]};if(c===3)return {src:[600,0,143,236],dest:[855,270,143,236]};return {src:[171+143*c,0,143,236],dest:[426+143*c,270,143,236]}}
function action(c){return {src:[c?85:0,0,c?86:85,236],dest:[c?340:255,270,c?86:85,236]}}
function next(slot,ura,count,dir,hasUra){if(dir<0)return {slot:slot===6?4:Math.max(0,slot-1),ura,count:0};if(slot<5)return {slot:ura&&slot===4?6:slot+1,ura,count:0};if(!hasUra)return {slot,ura,count:0};if(count<9)return {slot,ura,count:count+1};return {slot:slot===6?5:6,ura:!ura,count:0}}
function digits(n,x,y,w,h,advance=w){let a=String(n).replace(/[^0-9]/g,'');return [...a].map((v,i)=>({src:[+v*w,0,w,h],dest:[x-(a.length-1)*advance/2-w/2+i*advance,y,w,h]}))}
const P={rows,cursorX,panel,bar,card,action,next,digits};if(typeof module!=='undefined'&&module.exports)module.exports=P;else root.OpenTaikoReference=P;
})(typeof globalThis!=='undefined'?globalThis:this);
