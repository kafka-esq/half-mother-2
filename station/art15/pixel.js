// Integer grid tools. No resampling. Coordinates are local, positive down.
function canvas(w,h,bg=0) {
 const px=Array.from({length:h},()=>Array(w).fill(bg))
 function p(x,y,c) {
   if(!Number.isInteger(c)||c<0||c>127||!Number.isInteger(x)||!Number.isInteger(y)||x<0||x>=w||y<0||y>=h)
     throw Error('Bad pixel '+[x,y,c]+' in '+[w,h])
   px[y][x]=c
 }
 function r(x,y,width,height,c){for(let i=0;i<height;i++)for(let j=0;j<width;j++)p(x+j,y+i,c)}
 function l(x,y,X,Y,c){const d=Math.max(1,Math.abs(X-x),Math.abs(Y-y));for(let i=0;i<=d;i++)p(Math.round(x+(X-x)*i/d),Math.round(y+(Y-y)*i/d),c)}
 function stamp(x,y,s,m,rev=false){
  const rows=typeof s==='string'?s.trim().split(/\s+/):s
  for(const [j,row] of rows.entries()){
    if(row.length!==rows[0].length)throw Error(row+' width '+row.length+' vs '+rows[0])
    for(let i=0;i<row.length;i++){
      let k=row[i];if(k==='.')continue
      if(!(k in m))throw Error('unknown symbol '+k+' at '+x+','+y)
      p(x+(rev?row.length-1-i:i),y+j,m[k])
    }
  }
 }
 function blit(src,x,y,mask){for(const [j,row] of src.entries())for(const [i,c]of row.entries())if(c&&(!mask||mask(x+i,y+j,c))&&x+i>=0&&x+i<w&&y+j>=0&&y+j<h)p(x+i,y+j,c)}
 return {px,w,h,p,r,l,stamp,blit}
}
module.exports={canvas}
