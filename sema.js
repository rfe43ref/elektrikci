// Devre şeması: seçili sistemin kabloları, probların değdiği nokta yeşil yanar
const K=(x,y,t)=>`<rect x="${x-34}" y="${y-13}" width="68" height="26" rx="5" fill="#eef1f3" stroke="#34495e"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d2a33">${t}</text>`;
const C=(d,r='#c2342a')=>`<path d="${d}" fill="none" stroke="${r}" stroke-width="2.5"/>`;
const N=(x,y,i,sec)=>`<circle cx="${x}" cy="${y}" r="${sec.includes(i)?8:5}" fill="${sec.includes(i)?'#27d07a':'#f5b921'}" stroke="#1d2a33" stroke-width="1.5"/>`;
// [kutular, kablolar, noktalar]
const S=[
 [[[40,24,'Akü'],[120,24,'Kutup başı'],[200,24,'Ana sigorta'],[200,84,'Marş rölesi'],[120,84,'Marş motoru'],[40,144,'Gövde şasi'],[120,144,'Motor bloğu']],[C('M74 24H86M154 24H166M200 37V71M166 84H154'),C('M40 37V131M120 97V131M74 144H86','#1d2a33')],[[40,40,0],[86,24,1],[166,24,2],[200,68,3],[160,84,4],[40,128,5],[120,128,6]]],
 [[[40,24,'Akü'],[120,24,'Ana sigorta'],[200,24,'Yakıt rölesi'],[200,84,'Yakıt pompası'],[120,84,'Bobin'],[40,84,'Beyin (ECU)'],[40,144,'Krank sens.']],[C('M74 24H86M154 24H166M200 37V71M120 37V71'),C('M40 97V131','#2f55c0'),C('M74 84H86','#2f55c0'),C('M200 97V165H40M120 97V165','#1d2a33')],[[58,37,0],[200,68,7],[200,100,8],[40,128,9],[120,68,10],[120,165,5]]],
 [[[40,24,'Akü'],[120,24,'Ana sigorta'],[120,84,'Beyin (ECU)'],[40,144,'Enjektör'],[120,144,'Hararet'],[200,144,'Akışmetre']],[C('M74 24H86M120 37V71'),C('M86 90L40 131M120 97V131M154 90L200 131','#2f55c0'),C('M40 157V172H200V157M120 157V172','#1d2a33')],[[58,37,0],[40,128,11],[120,128,12],[200,128,13],[120,172,5]]]];
export const sema=(grup,sec)=>{const [k,c,n]=S[grup];return`<svg viewBox="0 0 240 182" width="100%" role="img" aria-label="Devre şeması">${c.join('')}${k.map(q=>K(...q)).join('')}${n.map(([x,y,i])=>N(x,y,i,sec)).join('')}</svg>`};
