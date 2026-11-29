// 从原片实际0..9、加号、逗号取得的局部字形，不是完整字体文件。
export function sourceDigitPlan(atlas,id,text,bounds){
 const layout=atlas?.layouts?.[id];
 if(!layout||!text||!/^[+\-\d,]+$/.test(text)||![...text].every(c=>atlas.glyphs?.[c]))return null;
 const [x,y,w,h]=bounds,[,,rw,rh]=layout.sourceBounds,sx=w/rw,sy=h/rh;
 if(![sx,sy,layout.capHeight,layout.capTop,layout.leftBearing].every(Number.isFinite)||sx<=0||sy<=0)return null;
 let cursor=x+layout.leftBearing*sx;const glyphs=[];
 for(const char of text){const shape=atlas.glyphs[char];glyphs.push({char,shape,x:cursor,y:y+layout.capTop*sy,scaleX:layout.capHeight*sx,scaleY:layout.capHeight*sy});cursor+=shape.advance*layout.capHeight*sx;}
 return{glyphs,text,fontIdentityRecovered:false,source:'observed-source-digit-shapes'};
}
