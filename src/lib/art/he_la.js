export function portrait(n){
 const ink='#382b29', iv='#fff2ce', butter='#f6d47c', brass='#bf7c37', teal='#92334a', moss='#ce8545', wine='#b37446', ash='#65787b', cream='#fff8e6'
 const E=n===0,N=n===1, hair=E?'#442934':N?'#b37446':'#75645a',lit=E?'#775046':N?'#d9753b':'#f8edd3', deep=E?'#271f25':N?'#682c23':'#7a8786'
 const skin=E?'#edb68d':N?'#f1b58a':'#f5c99c', blush=E?'#db866f':N?'#dd7e59':'#db9379',sh=E?'#ac5851':N?'#af5740':'#b26f58'
 let s='<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">'
 const p=(d,f='none',c=ink,w=1.9)=>s+='<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'"/>'
 const wash=(d,f)=>p(d,f,'none',0),l=(d,c=ink,w=1.3)=>p(d,'none',c,w)
 const o=(x,y,r,f,h=r,c='none',w=1.5)=>s+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'"/>'
 const start=t=>s+='<g transform="'+t+'">',end=()=>s+='</g>'
 function hatch(x,y,count,dx,dy,len,col=ink,w=.8){
  let d=''
  for(let i=0;i<count;i++)d+='M'+(x+dx*i)+' '+(y+dy*i)+'l'+(len+.5*(i%3))+' '+(-len-1+i%2)
  l(d,col,w)
 }
 function stud(x,y,r=4){
  o(x,y,r,brass,r,ink,1.3);o(x,y-1,r*.78,butter);o(x-1,y-2,r*.33,iv)
 }
 function eye(x,y,k,tilt){
  start('translate('+x+' '+y+') rotate('+tilt+') scale('+k+' '+k*(N?.77:E?1:.81)+')')
  wash('M-14 -1Q-6 -15 7 -8L14 -1Q0 -7 -12 3Z',blush)
  p('M-12 0C-7 -8 3 -9 11 -1Q7 7 -2 6Q-8 6 -12 0Z',cream,ink,.8)
  o(2,0,6,E?'#558071':N?'#568b98':'#957035',6,ink,.85);o(2,-.8,4.2,deep);o(.2,-2.8,2,'white');o(4.5,2,.75,iv)
  wash('M-16 -5L-11 -3Q2 -13 12 0Q0 -9 -11 1Z',ink)
  l('M-6 7Q-2 9 2 7',sh,1)
  end()
 }
 function blushes(x,y,x2,y2){
  o(x,y,12,blush,5);o(x2,y2,8,blush,5)
  hatch(x-9,y+3,4,4,0,4,sh,.65);hatch(x2-4,y2+3,3,3,0,3,sh,.65)
 }
 if(E){
  // Eleri's halo of chestnut curls.
  p('M42 145Q12 150 17 128Q0 113 21 97Q9 75 28 68Q22 45 42 39Q38 22 63 21Q73 1 101 12Q118 3 135 19Q160 13 162 39Q180 42 170 63Q185 85 168 94Q178 124 157 128Q145 149 124 144L79 168Q38 172 42 145Z',hair)
  wash('M21 98C37 102 23 114 44 112Q37 131 68 111L89 134L153 110L155 127Q137 139 121 150L80 165Q48 171 43 138Q20 151 19 124Q24 134 34 125Q18 120 21 98',deep)
  for(const [x,y,a] of [[15,115,-15],[22,92,-30],[30,56,22],[52,37,35],[96,22,-22],[143,29,30],[160,50,45],[166,80,74],[149,108,58],[38,138,20]]){
   start('translate('+x+' '+y+') rotate('+a+')')
   l('M0 4C-8 -14 15 -19 20 -8S10 9 6 1Q4 -6 12 -5',deep,1.5)
   l('M0 1Q-2 -12 10 -12M15 -8Q22 0 12 2',lit,2.1)
   end()
  }
  l('M19 97Q7 88 16 80M34 38Q32 29 44 23M131 17Q145 5 155 17M29 135Q12 138 9 127',ink,1)
  // Plaid shawl closures and a small daffodil.
  p('M7 222Q10 179 41 166L72 147L76 125L127 129L130 152L169 172Q187 182 193 222Z','#72303d')
  p('M70 116L129 126L125 153L145 163L107 202L59 159L71 146Z',skin)
  wash('M73 122L126 131L125 144L92 162L70 150Z',sh)
  p('M65 150L98 171L121 167L138 149L151 173L111 220L60 169Z',iv)
  l('M83 171L103 195L124 170M110 176L110 197',brass,1.6)
  p('M134 144Q154 144 162 166L129 222H79Q130 174 134 144Z',wine)
  p('M56 133Q86 164 138 197L147 222H76Q49 191 30 170Q33 150 56 133Z','#913656')
  wash('M35 162L69 180L112 216L90 214L44 182ZM62 150L96 176L52 154Z','#ce8545')
  l('M39 151Q84 175 126 222M42 146Q93 174 134 222M140 183L155 159M149 151L133 175',butter,1.8)
  l('M51 140Q84 167 140 213M66 150L40 178M82 160L56 190M100 174L73 211M121 186L93 221M35 191L52 217M157 191L175 218',ink,1.5)
  hatch(41,177,7,3.8,4.3,9,'#562032');hatch(128,168,5,4,3,7,ink)
  start('translate(98 188) rotate(-17)')
  o(0,0,15,teal,15,ink);o(0,0,13,teal,13,butter,1)
  for(let j=0;j<6;j++){start('rotate('+60*j+')');p('M0 0Q-7 -6 0 -12Q6 -8 0 0Z',butter,ink,.7);end()}
  stud(0,0,5);end()
  // Warm side light.
  p('M55 58C69 23 133 26 148 53Q156 66 153 85Q160 104 147 119Q127 145 113 146Q96 146 74 128L57 111Z',skin)
  wash('M61 103L57 64L97 33L145 47L146 64L125 50Q126 61 94 69L104 60Q78 69 75 90L72 106L81 125L100 142Q76 133 61 110Z',blush)
  wash('M76 78Q85 61 110 64L122 58Q111 71 76 78ZM133 63L151 74L148 63Z',sh)
  p('M66 95C48 72 38 102 55 112Q64 120 71 110',skin)
  l('M52 99Q54 86 63 104L57 103',sh,2.2);stud(58,115,3.5);p('M59 120Q50 131 59 132Q68 130 59 120Z',teal,ink,1.2)
  p('M44 74Q23 50 55 40Q52 21 82 25Q109 8 129 25Q153 24 159 56Q165 69 151 72Q133 69 127 48Q103 70 84 60Q85 82 63 85C77 90 76 106 64 110Q75 94 51 84Q39 81 44 74Z',hair)
  wash('M48 54Q46 42 68 43C57 33 67 22 84 31C72 30 69 37 75 43Q99 49 109 28Q113 46 84 51Q77 53 73 47Q64 40 48 54ZM66 81Q44 72 57 57Q45 57 47 69Q48 78 66 81ZM129 35Q138 23 148 47Q140 36 129 42Z',lit)
  l('M77 40Q88 27 97 36Q101 48 83 46Q78 42 84 37M66 65Q75 74 59 73Q47 67 61 55Q71 51 79 56M106 39Q112 29 121 39Q128 48 103 58M139 53Q146 66 151 54Q154 44 139 43',deep,1.5)
  l('M60 33Q68 22 78 28M95 47Q112 43 111 33M138 34Q146 35 149 42M56 60Q49 68 59 71','#ba7851',1.4)
  blushes(84,108,145,103)
  eye(92,88,1.08,-7);eye(139,84,.87,3)
  wash('M73 76Q87 62 105 71L103 75Q86 68 73 76ZM128 72Q139 59 150 69Q138 66 129 75Z',hair)
  wash('M116 88L127 103L115 108L111 103Z',blush)
  l('M118 91Q119 97 126 102L120 106M111 106L114 107M102 129L112 131',ink,1.1)
  p('M100 116Q120 117 134 111Q120 134 100 116Z','#a5474b',ink,1.1)
  wash('M104 117Q116 122 131 113Q119 116 104 117Z',cream)
  for(const [x,y,r] of [[92,89,18],[139,85,15.5]]){
   o(x,y,r,'none',r,ink,3.2);o(x,y,r,'none',r,brass,1.3)
   l('M'+(x-r+3)+' '+(y-2)+'l7 -8M'+(x+r-4)+' '+(y+2)+'l-6 7',cream,1.4)
  }
  l('M67 87L75 89M110 86Q114 80 123 84',ink,3)
  l('M69 86L75 88M110 85Q115 80 123 83',brass,1.1)
  // Book tucked under one arm.
  start('translate(42 207) rotate(-21)')
  p('M-28 15V-17Q-28 -21 -23 -21H24L19 -15H-22V24Z',teal)
  p('M-24 -17L23 -20V-11H-24Z',iv,ink,1.1)
  p('M-28 19V-14Q-28 -17 -20 -15H24V31Z','#913656')
  l('M-18 -14V21M-16 -13V17M-8 15V-9H19V12',butter,1.2)
  end()
 }
 if(N){
  // Niall’s sailor coat, folded collar and shoulder coil.
  const blue='#913656',shade='#213b53',washBlue='#648799'
  p('M2 223Q3 181 29 168L68 151L133 148L173 165Q196 180 198 224Z',blue)
  p('M50 135L138 128L162 191L107 221L71 190Z','#dec29c')
  l('M74 176L98 161M84 179L104 167M93 184L121 166M98 189L128 172M108 195L132 181M118 201L145 182',iv,3)
  p('M53 128L18 144L40 181L24 187L90 222H129L81 171Z',shade)
  p('M55 127L19 144L43 181L82 175L108 207L89 167Z',blue)
  p('M146 125L179 142L166 173L186 177L155 209L147 223H103L146 160Z',shade)
  p('M148 126L177 142L163 172L142 168L127 177Z',blue)
  l('M25 147L45 176L70 173M169 144L160 167L149 166M104 212L111 220M169 184L135 220M26 192L59 214',washBlue,3)
  hatch(41,194,10,5,3.2,15,'#142d40')
  hatch(145,198,7,5,-4,8,'#132b37')
  stud(155,155,4);stud(52,163,4);stud(138,196,5)
  for(let i=0;i<2;i++){
   start('translate('+(i*10)+' '+(i*9)+')')
   const rope='M12 222Q20 184 65 171'
   l(rope,ink,12);l(rope,'#b67b45',9);l(rope,'#e1b671',6)
   for(let j=0;j<8;j++){
    const t=j/8, x=12+16*t+37*t*t,y=222-76*t+25*t*t
    l('M'+(x-4)+' '+(y-5)+'q8 1 9 8','#684026',1.45)
    l('M'+(x-3)+' '+(y-3)+'l4 2',iv,1.3)
   }
   end()
  }
  // Strong jaw and wind-red cheeks.
  p('M47 64Q66 27 120 33Q160 33 158 77L161 98L152 132L132 154L98 153L57 125Z',skin)
  wash('M56 80L64 58L154 40L153 66Q109 58 79 74L72 109L58 109Z',blush)
  p('M56 84Q39 69 36 87Q34 101 54 110L63 108',skin)
  l('M42 92Q43 79 54 96L48 95',sh,2.4)
  p('M40 77Q35 65 47 50L93 45Q84 65 73 67L77 71Q61 87 76 107Q84 119 95 118L122 109Q142 118 150 109Q157 102 159 88Q167 94 163 116L167 110Q169 126 158 135L163 132Q157 155 140 162L145 162Q130 181 109 173L114 178Q83 177 72 161L72 166Q46 150 50 126L44 133Q40 114 54 104L55 91Q49 70 40 77Z',hair)
  wash('M50 75L45 64L74 57L63 68L66 74L61 88L55 73ZM52 121L62 107Q74 124 90 132L78 132L105 157Q91 155 76 143L83 153Q62 144 54 125L56 137Q51 132 52 121ZM125 148Q146 146 154 131L150 145L156 143L133 162L136 155L121 166Z',lit)
  wash('M50 135Q59 142 60 136Q68 153 89 161L87 154Q107 172 134 165Q107 180 92 167L94 171Q61 161 50 135ZM80 128L119 112L153 123L142 141L126 145L128 141L106 145L108 141L91 138Z',deep)
  l('M57 115Q58 126 66 133M60 106L75 119M92 150L105 160M147 145L142 150M121 167L127 163M109 166L113 166','#e9a458',1.6)
  l('M52 93L65 118M61 79L65 69M59 139Q68 151 81 156M67 134L74 144M127 151L125 156M151 149Q147 158 138 161',deep)
  p('M88 118Q122 127 147 115Q124 152 88 118Z',iv,ink,1.4)
  l('M99 130Q121 138 141 122',blush,.9)
  p('M121 104Q105 98 88 109Q81 115 73 113Q81 130 102 123L100 128Q116 122 121 116Q141 128 157 116L153 113L146 107L130 102Z',hair)
  wash('M87 116Q105 104 117 108L98 116L100 113ZM135 106L144 113L150 114L140 114Z',lit)
  blushes(87,98,149,96)
  for(const [x,y] of [[81,95],[90,99],[96,96],[107,94],[145,97],[152,93]])o(x,y,1,sh)
  eye(96,85,1.04,-3);eye(141,82,.89,-3)
  p('M77 77L81 71L79 71Q96 58 110 70L108 77Q98 70 85 75L85 72ZM129 70Q142 59 153 68L150 69L154 74Q143 69 131 76Z',hair,deep,1.1)
  l('M83 69Q96 63 103 70M134 69L143 67',lit,1.8)
  p('M116 85Q116 94 107 98Q105 105 115 106Q126 113 133 102Q134 95 127 95L125 85',blush,ink,1.4)
  wash('M118 84L124 78L128 98L119 98L113 102Z',skin);o(124,99,4,iv,1.5)
  l('M111 104L114 104M127 104L130 103',deep,1.8)
  // Rolled watch cap with knitted ribs.
  p('M35 64Q21 39 61 24L69 18Q96 4 131 13Q154 18 158 51L132 48Z',moss)
  wash('M31 55Q35 34 71 26L56 44Q84 13 113 14L99 41L130 18Q147 25 153 42L103 36Z','#913656')
  l('M116 11Q90 11 77 40M104 38Q119 14 114 13M129 37Q129 20 119 11',teal,1.7)
  p('M36 55Q104 28 158 43Q165 45 161 63Q103 53 42 79Q34 80 36 55Z',teal)
  l('M41 56Q102 33 156 44','#96a365',2)
  for(let i=0;i<21;i++){
   const x=40+i*5.7,y=58-i*2.15+i*i*.078
   l('M'+x+' '+y+'q1 7 4 13',ink,2.1)
   l('M'+(x+2)+' '+(y+.6)+'l2 9','#ce8545',1.5)
  }
  start('translate(67 56) rotate(-17)')
  p('M-10 -9H9V10H-10Z',iv,ink,1.3)
  for(const [x,y] of [[0,-4],[-4,0],[4,0]])o(x,y,3.6,moss)
  l('M0 0L2 7',moss,2.1);end()
 }
 if(n===2){
  // Carys at the valley radio desk. Swept silver bob and brass-studded headset.
  const mustard='#ce8545',burnt='#a86032',steel='#3b5258'
  p('M44 145Q23 138 31 107Q18 111 19 96Q30 100 29 75Q21 39 61 24Q112 1 148 34Q173 53 162 89Q163 116 178 112Q171 126 163 124Q166 139 142 144Z',ash)
  wash('M29 88Q37 116 25 106Q44 145 77 130L141 133L157 103L164 124L151 137L47 143Q24 129 36 112Z',steel)
  p('M5 222Q12 180 38 171L76 148L73 111L121 120L129 151L165 166Q186 174 194 222Z',mustard)
  wash('M9 220L22 190Q30 184 44 179L35 205L43 220ZM152 220L160 185L177 191L184 220Z',burnt)
  p('M69 114L124 117L127 152L111 165L69 147Z',sh)
  p('M63 132Q70 146 117 155Q125 145 137 142L150 159L114 210L86 202L45 154Z',teal)
  wash('M59 142Q92 162 135 162Q112 176 85 165L100 175L72 164ZM93 187L120 174L110 202Z','#6e9369')
  l('M73 151Q95 164 129 162M83 171Q111 184 135 162','#abc683',1.8)
  p('M38 138L73 134L89 181L113 221H69L42 194L56 187L33 172Z',mustard)
  p('M136 136L159 146L166 174L144 185L158 193L133 221H104L128 175Z',mustard)
  wash('M41 144L71 138L85 177L64 153L49 161ZM142 143L155 153L150 174L128 191Z',butter)
  l('M36 145L41 168L65 188L53 193L79 217M140 144L158 167L138 185L148 193L126 220M107 216L127 176L132 150',burnt,2)
  hatch(56,155,8,2,4,8,burnt);hatch(128,181,6,2.7,-3.3,9,burnt)
  stud(131,198,5);stud(72,185)
  p('M70 91Q45 57 88 37Q120 28 143 49Q159 63 154 86L157 100Q159 110 149 125Q140 140 120 144Q98 148 83 133L63 112Z',skin)
  wash('M146 58Q130 72 110 73L114 69Q86 80 82 75L72 109L88 132L71 126L54 96L77 50L124 35Z',blush)
  p('M30 90Q22 57 53 34Q69 15 112 18Q155 12 168 48Q182 78 165 107Q167 84 146 76L138 54Q138 66 103 66L109 60Q99 69 76 72C77 89 56 93 71 123Q75 141 88 139Q68 160 42 138Q30 126 33 104Z',hair)
  wash('M27 86Q49 80 65 64L54 84L70 78Q59 99 60 112L69 142L55 138L43 125L40 103ZM132 26Q163 39 158 56L151 47L151 64L142 49L136 56ZM97 63Q116 52 118 39L133 45Q127 58 97 63Z',deep)
  wash('M34 66Q53 24 96 24Q57 37 54 57Q59 31 126 25Q102 27 91 45Q81 61 59 62L69 53ZM139 31C161 28 163 53 169 62Q168 36 139 31M67 71Q57 91 53 93Q58 75 67 71',lit)
  l('M47 64Q49 40 77 33M56 59Q81 56 99 23M75 68Q106 63 119 27M115 57Q135 53 128 35M142 39Q151 53 147 66M64 133Q55 132 55 113',ash)
  l('M39 70Q48 50 54 50M44 57Q62 28 82 28M85 62Q110 49 116 33M160 66Q156 47 153 43M61 122L69 135',cream,2.2)
  blushes(87,107,146,101)
  eye(96,90,1.04,-8);eye(140,86,.88,0)
  p('M78 80Q86 68 106 75L104 78Q91 75 78 80ZM128 76Q136 65 148 71L151 75Q141 70 129 79Z',ash,steel,.8)
  l('M81 93L77 93M84 97L78 100M86 98Q95 104 103 98M136 95Q144 99 150 92M117 88L113 98Q104 108 118 108Q123 110 128 103M99 108Q94 111 94 118M139 105Q143 108 143 114M110 128Q117 131 124 127M110 69Q117 72 124 68',sh,1)
  wash('M121 84L129 101L123 108L115 108L120 103Z',blush)
  l('M123 94L130 102L125 105M113 105L116 106',ink,1.3)
  p('M99 115Q116 119 136 109Q121 134 99 115Z',wine,ink,1)
  wash('M102 116Q120 120 133 112Q119 123 102 116Z',iv)
  l('M41 78Q45 21 112 22',ink,9)
  l('M41 78Q45 21 112 22',brass,5)
  for(let i=0;i<5;i++)o(46+6*i,69-9*i,4,teal,4,ink,1)
  o(48,107,5,brass,6,ink,1)
  p('M48 112L56 124L48 132L40 124Z',teal)
 }
 // Hand-drawn campaign clasp on each guide's outfit.
 const emblem='M-11 -8Q-4 -10 0 -6Q5 -10 11 -8V7Q5 6 0 9Q-5 6 -11 7ZM0 -6V9'
 start('translate('+(E?'98 188':N?'139 182':'69 185')+')')
 o(0,0,16,'#913656',16,ink,2);o(0,0,13,'none',13,brass,1.3);p(emblem,butter,ink,1);end()
 if(!E){
  start(N?'translate(67 56) rotate(-17)':'translate(46 73)')
  o(0,0,14,teal,14,brass,2);p(emblem,butter,ink,1);end()
 }
 if(E){
  start('translate(45 52) rotate(-23)')
  p('M-9 10Q-15 -6 -5 -21L0 -14L8 -22L11 7Z','#ce8545')
  o(0,0,14,'#913656',14,brass,2);p(emblem,butter,ink,1);end()
 }
 return s+'</svg>'
}
export function paintWorld(cv,physics){
const g=cv.getContext('2d'),pi=Math.PI,S=Math.sin,C=Math.cos,H=Math.hypot;
let W,Y,dpr,seed=13,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),t=0,phase=0,dx=0,dz=1,ax=0,az=0,walking=false,keys={},moving=false,ink='#372934',a=g;
let p=physics.player,objs=physics.objects,room=0,face=1,hits=[],near,targets=[],focus;const way=physics.path;
let viewportKey=''
function size(){
 const w=cv.clientWidth,h=cv.clientHeight
 if(w<2||h<2)return false
 const ratio=Math.min(2,window.devicePixelRatio||1,4096/w,4096/h,Math.sqrt(6000000/(w*h)))
 const signature=[w,h,ratio].join('/')
 if(signature===viewportKey)return true
 Y=Math.min(1024,Math.max(745,442*h/w));W=Y*w/h;dpr=ratio*h/Y
 const bw=Math.max(1,Math.round(w*ratio)),bh=Math.max(1,Math.round(h*ratio))
 if(cv.width!==bw)cv.width=bw
 if(cv.height!==bh)cv.height=bh
 g.setTransform(bw/W,0,0,bh/Y,0,0)
 viewportKey=signature
 return true
}
function add(x,z,id,name='',role='',value='',height=90,scale=1){
 const o={x,z,id,name,role,value,height,scale};objs.push(o);return o
}
function stroke(w=1.6,c=ink){a.strokeStyle=c;a.lineWidth=w;a.lineJoin='round';a.lineCap='round';a.stroke()}
function line(x,y,u,v,c=ink,w=1.3){a.beginPath();a.moveTo(x,y);a.lineTo(u,v);stroke(w,c)}
function paint(c,w){a.fillStyle=c;a.fill();if(w)stroke(w)}
function oval(x,y,u,v,c,w=0){a.beginPath();a.ellipse(x,y,u,v,0,0,7);paint(c,w)}
function poly(p,c,w=1.7){a.beginPath();for(let i=0;i<p.length;i+=2)a.lineTo(p[i],p[i+1]);a.closePath();paint(c,w)}
function box(x,y,w,h,c,b=1.4){poly([x,y,x+w,y,x+w,y+h,x,y+h],c,b)}
function hatch(x,y,w,h){a.save();a.clip();for(let i=-h;i<w;i+=3+r()*2)line(x+i,y+h,x+i+h,y,'#30203266',.8);a.restore()}
const paper='#ffedcd',wood='#b57142',gold='#ffbc36',blue='#335973',red='#cc503c'
const zone=6;
const palette=["#92334a", "#f1ce99", "#b37446", "#487347", "#8bc2cd", "#d6b978"];
const [accent,wall,roof,leaf,sky,soil]=palette, dry=[0,3,4,5].includes(zone)
function landmark(){
 const dark='#514044',lit=room===2?'#ffcd60':'#53414a'
 function block(x,y,w,h,c=wall){box(x,y,w,h,c,1.35);vShade(x,y,w,h,4,'#532c2750');box(x,y,w,3,roof,.6);for(let i=4;i<w-3;i+=8)box(x+i,y+7,3,6,lit,.65)}
 function dome(x,y,k){oval(x,y,k,k,accent,1);line(x,y-k,x,y-k-9);oval(x,y-k-9,2,2,gold);for(let i=-2;i<3;i++)line(x+i*k*.24,y-k*.76,x+i*k*.39,y,'#ffffff60',1)}
 if(zone===0){
 for(let j=0;j<4;j++)block(-70+j*16,-12-j*17,140-32*j,23,j===3?accent:wall)
 for(let i of [-1,1])line(i*7,-47,i*18,10,dark,3)
 for(let j=0;j<11;j++)line(-8-j,-42+j*5,8+j,-42+j*5,roof,2)
 }else if(zone===1||zone===5){
 block(-72,-4,144,14)
 for(let i=-5;i<=5;i++){let x=i*12;block(x-3,-47,6,43);box(x-5,-48,10,5,wall);box(x-5,-10,10,6,wall)}
 if(zone===1){poly([-75,-48,0,-76,75,-48],wall);poly([-54,-52,0,-70,54,-52],roof);oval(0,-60,5,5,gold,1)}
 else{block(-69,-56,138,10);for(let x of [-60,-36,36,60])poly([x-6,-56,x,-66,x+6,-56],roof)}
 }else if(zone===3){
 for(let [x,h] of [[-50,52],[8,89],[68,37]]){
 poly([x-h*.85,10,x,-h,x+h*.85,10],wall,1);vShade(x-h,-h,h*2,h+12,4)
 poly([x,-h,x+h*.85,10,x+h*.12,10],roof,1)
 for(let i=12;i<h;i+=9)line(x-i*.74,i-h,x+i*.1,i-h,'#71402980',1)}
 }else if(zone===4){
 for(let [x,h] of [[-69,50],[-9,79],[63,45]]){poly([x-45,11,x-24,-h*.5,x-17,-h,x+15,-h,x+19,-h*.56,x+43,11],roof,1);vShade(x-35,-h,80,h+15,3);for(let j=0;j<8;j++)line(x-16+j*4,-h+4,x-26+j*6,7,'#fbb46584',2)}
 }else if(zone===6){
 for(let i=0;i<6;i++){let x=i*24-70,y=-18-22*Math.sin(i*.65);dome(x+13,y,12);block(x,y,27,11-y)}
 block(43,-75,14,81);dome(50,-74,7)
 }else if(zone===7){
 for(let x of [-50,44,0]){let h=x===0?94:51;poly([x-65,8,x,-h,x+62,8],accent,1);poly([x-36,-h*.4,x,-h,x+38,-h*.38,x+10,-h*.59,x+6,-h*.37,x-5,-h*.53,x-15,-h*.32,x-19,-h*.55],'#f4fcff',.85)}
 }else{
 for(let i=-2;i<=2;i++){let x=i*26,y=-28+Math.abs(i)*10;block(x-14,y,28,40);poly([x-18,y,x,y-17,x+18,y],roof)}
 block(-22,-67,17,68);poly([-26,-67,-13,-88,-1,-67],roof);oval(-13,-55,5,5,gold,1)
 }
}
function village(){
 oval(0,0,96,12,'#42312d66')
 if(zone===2||zone===7){houseLocal();return}
 if(zone===1||zone===5){
 box(-68,-88,136,86,wall);vShade(-68,-88,136,86,4)
 box(-17,-62,34,60,accent);line(0,-62,0,-1)
 for(let x of [-46,46]){box(x-10,-68,20,26,roof);box(x-8,-65,16,20,'#ffc96c');line(x,-66,x,-43)}
 for(let x of [-67,-26,26,67]){box(x-5,-92,10,90,creamLocal());box(x-8,-92,16,9,wall);box(x-8,-9,16,9,wall)}
 function creamLocal(){return '#ffedca'}
 box(-81,-103,162,11,roof)
 if(zone===1){poly([-85,-104,0,-145,85,-104],roof);poly([-62,-111,0,-137,62,-111],wall);oval(0,-122,9,9,accent,1)}
 else{box(-74,-123,148,19,accent);for(let x=-65;x<=65;x+=13)poly([x,-120,x+5,-114,x,-107,x-5,-114],gold,.7)}
 return
 }
 box(-76,-95,152,91,wall,2);vShade(-76,-95,152,91,6)
 if(zone===6){oval(0,-95,46,46,accent,2);box(-50,-99,100,50,wall);line(0,-141,0,-157);oval(0,-156,4,4,gold)}
 else {box(-63,-132,83,39,wall);box(-69,-138,94,10,roof);for(let x=-55;x<18;x+=17)box(x,-121,7,13,ink)}
 box(-82,-99,164,9,roof)
 for(let x=-70;x<=70;x+=14)box(x,-91,6,8,'#895031')
 oval(0,-48,20,20,accent,1.6);box(-20,-48,40,45,accent)
 for(let x=-16;x<20;x+=7)line(x,-46,x,-5,ink,1)
 for(let x of [-50,50]){box(x-12,-62,24,28,roof);box(x-9,-58,18,19,'#ffdb85');line(x,-59,x,-38);line(x-11,-48,x+11,-48)}
 for(let j=0;j<90;j++){let x=r()*146-73,y=-6-r()*78;line(x,y,x+5,y-1,'#48232b46',1)}
 for(let x of [-58,31]){oval(x,-10,13,16,roof,1);box(x-11,-28,22,6,wall);line(x-12,-12,x+11,-12,gold,3)}
 function houseLocal(){
 let h=zone===7?105:145
 box(-69,-h,138,h,wall);vShade(-69,-h,138,h,4)
 for(let x of [-60,-25,25,60])box(x,-h,5,h,roof)
 for(let x of [-43,43])for(let y of [-49,-h+8]){box(x-11,y,22,25,'#ffc565');line(x,y,x,y+25);line(x-12,y+11,x+12,y+11)}
 box(-16,-55,32,55,accent);oval(7,-26,3,3,gold)
 poly([-87,-h+11,0,-h-61,87,-h+11],roof);vShade(-87,-h-61,178,78,4)
 poly([-60,-h+6,0,-h-45,60,-h+6],wall);oval(0,-h-13,11,11,accent,2)
 for(let i of [-1,1])line(0,-h-60,86*i,-h+10,zone===7?'#daefe8':roof,10)
 if(zone===7)for(let k=-75;k<76;k+=6)oval(k,-h-63+Math.abs(k)*.82,8,6,'#effcff')
 }
}
function regionalTree(){
 if(zone===4){
 for(let d of [-1,1]){line(0,-38,d*36,-38,ink,22);line(d*36,-38,d*36,-87,ink,22);line(0,-38,d*36,-38,leaf,18);line(d*36,-38,d*36,-87,leaf,18);oval(d*36,-99,6,7,'#ec644b',1)}
 line(0,0,0,-137,ink,31);line(0,0,0,-137,leaf,27)
 for(let x=-10;x<14;x+=6)line(x,-2,x,-135,'#ffec9c89',2);return
 }
 if([0,3,6].includes(zone)){
 for(let i=0;i<23;i++){let x=10*S(i*.14);poly([x-10,-i*7,x-7,-i*7-11,x+8,-i*7-12,x+9,-i*7],i%2?roof:'#b68953',1)}
 for(let i=0;i<16;i++){let x=95*C(i*2.4),y=-179+67*S(i*2.4);poly([0,-158,x*.5,y-39,x*.88,y-24,x,y,x*.6,y-17],i%2?leaf:'#82975a',1);vShade(-100,-290,205,220,4);line(0,-158,x*.9,y-12,'#48402e',1)}
 for(let i=0;i<13;i++)oval(18*C(i*8),-148+r()*20,4,6,gold,1);return
 }
 box(-7,-93,14,94,roof)
 for(let j=0;j<5;j++){let w=(65-10*j)*(zone===5?.55:1),y=-27-j*40;poly([-w,y,0,y-100,w,y,14,y-6,0,y+6,-15,y-4],leaf,1.4);vShade(-w,y-100,2*w,117,4);if(zone===7)poly([-w*.66,y-32,0,y-98,w*.6,y-37,0,y-48],'#d4ebed',.8)}
}
function bird(f){
 let y=4*S(f*.55)
 oval(0,y,12,8,accent,1.6);oval(9,y-6,7,7,roof,1);oval(10,y-7,2,2,ink);poly([15,y-7,22,y-4,15,y-3],gold,1)
 poly([-6,y,-22,y-6,-17,y+5],roof,1)
 a.save();a.translate(-1,y);a.rotate(.78*S(f));poly([4,1,-7,-13,-20,-16,-14,-6,-19,-7,-10,2],wall,1);a.restore()
}
function tile(id){
 const sea='#478ba4',cream='#fff0c7',sand='#d89848',night='#354754'
 switch(id){
 case 'king':poly([-35,-54,-16,-36,0,-66,17,-37,35,-54,28,-7,-28,-7],gold);box(-29,-18,58,12,sand);for(let x of [-18,0,18])oval(x,-12,4,4,accent,1);break
 case 'name':box(-37,-50,74,43,cream);oval(-18,-35,7,7,accent,1);oval(-18,-20,12,7,accent,1);for(let j of [-35,-26,-17])line(1,j,30,j,ink,2);break
 case 'water':poly([0,-74,19,-43,24,-29,21,-14,11,-6,-5,-4,-20,-10,-24,-27,-20,-42],sea);oval(-10,-25,5,10,cream);break
 case 'mountain':poly([-44,-7,-9,-64,6,-44,17,-57,47,-7],leaf);poly([-25,-38,-9,-64,7,-38,-5,-45,-12,-39,-15,-46],cream);break
 case 'sea':for(let i=0;i<3;i++){for(let j=0;j<4;j++){a.beginPath();a.arc(j*20-30,-47+i*16,10,0,pi);stroke(4,sea)}}break
 case 'book':box(-31,-63,57,58,accent);box(-29,-16,56,10,cream);line(-21,-61,-21,-17,gold,3);box(-12,-47,27,13,cream);break
 case 'fire':poly([0,-72,9,-40,24,-54,32,-21,18,-5,-17,-5,-30,-24,-22,-48,-15,-31],red);poly([1,-42,17,-9,-12,-9],gold);break
 case 'sky':box(-40,-63,80,55,sea);for(let i=0;i<6;i++)oval(-23+i*9,-34-S(i*.62)*10,13,12,cream);break
 case 'earth':box(-40,-41,80,34,'#925636');box(-40,-48,80,10,leaf);for(let i=0;i<9;i++)oval(-30+i*7,-24+7*S(i),3,3,sand);break
 case 'land':poly([-38,-54,-13,-62,15,-52,37,-61,37,-14,10,-4,-15,-14,-38,-6],cream);poly([-26,-38,-12,-48,17,-41,26,-27,4,-21,-7,-25,-14,-20],leaf);line(-13,-61,-14,-14,roof);line(14,-52,10,-6,roof);break
 case 'stone':poly([-41,-6,-34,-40,-10,-55,19,-52,40,-24,36,-6],'#968f84');vShade(-41,-55,81,50,4);poly([-34,-40,-10,-55,19,-52,4,-32],'#d2d3c4');break
 case 'horse':poly([-29,-4,-18,-39,-24,-70,-8,-57,8,-70,11,-52,36,-23,27,-12,4,-21,9,-4],sand);line(-18,-51,-32,-18,roof,8);oval(6,-40,3,3,ink);break
 case 'sun':case 'god':for(let i=0;i<12;i++)line(C(i*pi/6)*22,-38+S(i*pi/6)*22,C(i*pi/6)*34,-38+S(i*pi/6)*34,sand,4)
 if(id==='sun')oval(0,-38,20,20,gold,2);else poly([0,-66,7,-45,27,-38,8,-31,0,-9,-8,-31,-27,-38,-7,-45],accent);break
 case 'ship':prop('boat');break
 default:return false
 }
 return true
}
function landscape(){
 seed=201+room+zone*57
 const scene=(x,z,key,s=1)=>add(x,z,'v-'+key,'','','',125,s)
 for(let sign of [-1,1]){
  for(let i=0;i<89;i++){
   let z=i*.52-4.1
   scene(sign*(2.58+r()*.92),z,'sprig'+((i+~~(r()*4))%4),.43+r()*.62)
   if(i%2===0)scene(sign*(3.25+r()*1.1),z+.22,'sprig'+(i%3),.65+r()*.85)
   if(i%7===1)scene(sign*(3.83+r()*.45),z,'rock',.65+r()*.7)
   if(!(sign===1&&room===1)&&i%4===0)scene(sign*(6+r()*7),z,'bush',1+r()*.9)
  }
  for(let i=0;i<8;i++){
   let z=i*5-2+(sign<0?.45:0)
   if(room===2){
    scene(sign*4.05,z+2,'light',1.14)
    scene(sign*(5.8+r()),z,i%2===0?'oak':(sign<0?'tent':'tent2'),1.05+r()*.35)
   }else if(room===0){
    let thing=(sign===1?['oak','sheep','oak','home','bush','sheep','oak','home']:['bush','home','oak','sheep','oak','bush','home','oak'])[i]
    scene(sign*(thing==='sheep'?4.85:5.7+r()*.85),z,thing,thing==='home'?1.26:1.04+r()*.25)
    if(i%3===0)scene(sign*7.7,z+.5,dry?'oak':'sheep',1.2)
   }else if(sign===-1){
    scene(-5.65,z,['bush','thatch','sheep','oak','thatch','bush','sheep','thatch'][i],1.28)
    if(i%2===1)scene(-4.3,z+1,'gorse',1)
   }else if(i%2===0)scene(4.31,z+.1,'gorse',.81)
   if(sign===-1||room!==1)scene(sign*(10.8+3*r()),z+2,i%3===1?(room===1?'thatch':'home'):'oak',1.25+r()*.64)
  }
  if(room!==2){
   for(let z of [1,11,20.2,29.3]){
    if(sign===1&&room===1)continue
    for(let i=0;i<3;i++)scene(sign*(4.68+i*1.2),z-i*.23,'wall',1.10)
   }
  }
 }
 if(room===1){
  for(let z of [-2,3,7,13,16,24,29,34])scene(3.97,z,'post',1)
  for(let z of [8,17,28,39])scene(12+r()*5,z,'sail',1.35)
  scene(-4.87,11,'tower',1.48);scene(-5.13,32,'tower',1.65)
 }
}
function vGrad(top,end,...c){
 const f=a.createLinearGradient(0,top,0,end)
 c.forEach((v,i)=>f.addColorStop(i/(c.length-1),v));return f
}
function vShade(x,y,w,h,step=5,color='#38293259'){
 a.save();a.clip();a.beginPath()
 for(let i=-h;i<w;i+=step*(.7+r()*.62)){a.moveTo(x+i,y+h);a.lineTo(x+i+h*.8,y)}
 stroke(.75,color);a.restore()
}
function vClump(x,y,w,h,col,pen=false){
 a.beginPath()
 for(let j=0;j<=32;j++){
  const u=j*pi/16,k=.88+r()*.18;a.lineTo(x+C(u)*w*k,y+S(u)*h*k)
 }
 a.closePath();paint(col,pen?1:0)
}
function vFlare(x,y,n){
 const f=a.createRadialGradient(x,y,0,x,y,n)
 f.addColorStop(0,'#fff6aca8');f.addColorStop(.4,'#ffb23965');f.addColorStop(1,'#ffbe4300')
 oval(x,y,n,n,f)
}
function valleySprite(id){
 if(!id.startsWith('v-'))return false
 let old=seed;seed=127+id.length*7+id.charCodeAt(id.length-1)
 const key=id.slice(2),pen='#392f30',slate='#455663',plaster='#efe2c5',bark='#72503c'
 const scratch=(x,y,w,h,n=20)=>{for(let i=0;i<n;i++){let px=x+r()*w,py=y+r()*h;line(px,py,px+r()*6,py-2,r()>.5?'#462a254d':'#fff6c77d',.9)}}
 const rock=(x,y,w,h)=>{
  poly([x,y,x-w*.04,y-h*.61,x+w*.24,y-h,x+w*.79,y-h*1.1,x+w,y-h*.79,x+w*.93,y-h*.06,x+w*.52,y+1],['#968b7e','#807c74','#696d71','#968c7b'][~~(4*r())],1.15)
  vShade(x,y-h,w,h,3.8);poly([x,y-h*.61,x+w*.25,y-h,x+w*.75,y-h*1.09,x+w*.92,y-h*.82,x+w*.25,y-h*.58],'#d6c6a9',0)
 }
 const shade=w=>{oval(3,0,w,Math.min(w*.24,11),'#332e3750');oval(2,0,w*.7,6,'#352f3545')}
 const blooms=(x,y,w,n,bright)=>{
  for(let j=0;j<n;j++){
   let u=x+(r()*2-1)*w,v=y-r()*w*.42
   line(u,y,u+4,v-5,'#465135',1.2)
   poly([u,y,u-5,v,u+2,v+5],j%2?'#80873d':'#657041',0)
   if(j%3===0){
    let c=bright?'#ffd455':'#fff2e4'
    for(let i=0;i<5;i++)oval(u+4+2.6*C(1.25*i),v-5+2.8*S(1.25*i),1.9,1.9,c)
    oval(u+4,v-5,2,2,bright?'#c86d24':'#eca055',.55)
   }
  }
 }
 function oak(){
  shade(83)
  poly([-26,1,-9,-18,-15,-85,-55,-129,-44,-132,-7,-107,-15,-162,4,-168,11,-117,52,-151,60,-142,14,-86,10,-16,33,1,7,-4,-1,2,-9,-6],bark,2)
  vShade(-26,-141,74,146,3.8)
  for(let k=0;k<8;k++)line(-8+k*2,-25-r()*12,-11+k*2,-72-r()*35,k%2?'#4d3534':'#c28956',1.2)
  for(let k=0;k<10;k++){
   let x=(k===9?0:C(k*2.39))*65,y=-177+S(k*2.39)*43
   vClump(x,y,58,56,'#465439',true)
   vShade(x-58,y-56,116,112,3.7)
   for(let i=0;i<24;i++){
    let u=r()*2*pi,j=Math.sqrt(r()),px=x+C(u)*j*51-4,py=y+S(u)*j*43-11
    vClump(px,py,10+r()*11,11+r()*7,['#a7ac58','#929d53','#728342','#586c42','#4c5c37'][Math.max(0,Math.min(4,~~((py-y+55)/22)))])
    if(i%4===0)vShade(px-22,py-21,44,42,3.4,'#35273743')
    for(let n=0;n<4;n++)line(px+r()*14-8,py,px+3,py-4,n%2?'#3b472d9c':'#fff59982',1)
   }
  }
  blooms(-23,-2,27,17,false)
 }
 function house(thatched){
  shade(106)
  box(-80,-78,119,76,plaster,1.8);box(41,-78,44,76,'#b7ac95',1.6)
  vShade(41,-78,44,78,3)
  poly([41,-76,62,-134,86,-77],'#b7ac95',1.5)
  for(let x of [-55,30]){
   box(x,-150,14,54,'#9b8a78');vShade(x,-150,14,54,4)
   box(x-3,-151,20,7,'#c7b399')
  }
  for(let i=0;i<4;i++){let x=-80+i*41;rock(x,-1,41,9)}
  scratch(-74,-66,106,52,55)
  box(-29,-54,28,53,thatched?'#206052':'#a03d31',2)
  for(let j=0;j<4;j++)line(-24+j*6,-50,-24+j*6,-6,'#271b2080',.85)
  box(-25,-47,20,15,'#ffe286');line(-15,-47,-15,-32);oval(-6,-18,2,2,gold,1)
  for(let x of [-58,18,64]){
   box(x-12,-55,24,32,slate);box(x-9,-52,18,26,'#ffdc84')
   line(x,-52,x,-26,pen,2);line(x-9,-38,x+9,-38,pen,2)
   box(x-14,-24,28,5,bark);line(x-12,-57,x+12,-57,pen,2)
  }
  poly([-89,-73,-65,-128,61,-128,95,-74,86,-78,62,-117,46,-71,-77,-69],thatched?'#c19651':slate,2.1)
  vShade(-90,-132,173,66,3.5)
  if(thatched){
   for(let i=0;i<100;i++){let x=r()*123-65,y=-123+r()*34;line(x-(y+123)*.44,y,x-(y+123)*.47-7,y+16,i%2?'#805330':'#eec576',1)}
   line(-65,-129,60,-129,bark,7);line(-65,-130,59,-130,'#e9c36d',2)
  }else{
   for(let j=0;j<6;j++){
    let x=-68-j*3.5,y=-121+j*9
    line(x,y,x+124,y-1,pen,1.6);line(x+1,y-2,x+121,y-3,'#aec1b6',.8)
    for(let k=0;k<9;k++)line(x+k*13+(j%2)*6,y,x+k*13+3+(j%2)*6,y-8,pen,.85)
   }
   line(-65,-128,61,-128,'#352931',4)
  }
  blooms(-55,-4,18,16,true);blooms(46,-1,33,18,false)
 }
 function sheep(){
  shade(36)
  for(let x of [-17,-10,12,19])line(x,-20,x+2,-2,pen,4)
  for(let k=0;k<8;k++)oval(C(k*pi/4)*21,-28+S(k*pi/4)*12,12,11,'#fcf2d5',1.4)
  oval(0,-29,26,17,'#fcf2d5')
  vClump(2,-16,25,5,'#c6b8a2')
  for(let i=0;i<22;i++){
   let x=r()*39-18,y=-37+r()*21
   a.beginPath();a.arc(x,y,r()*2+1,0,3.9);stroke(.8,'#91877b')
  }
  oval(-25,-23,10,14,pen,1);oval(-14,-29,6,3,pen);oval(-35,-28,6,3,pen)
  for(let x of [-30,-21])oval(x,-24,1.5,1.6,plaster)
  oval(-25,-34,11,6,plaster,1.2)
 }
 a.save()
 if(key==='oak'){if(zone===2&&room===0)oak();else regionalTree()}
 else if(key==='home'||key==='thatch')village()
 else if(key==='wall'){
  shade(60)
  for(let j=0;j<3;j++)for(let i=0;i<4;i++)rock(i*28-56+(j%2)*5,-j*13,29,13)
  for(let i=0;i<6;i++)rock(i*19-55,-38,18,13+r()*7)
  blooms(24,-1,23,13,true)
 }else if(key==='rock'){shade(37);rock(-37,-1,41,25);rock(-7,1,31,17);blooms(16,0,21,14,false)}
 else if(key==='sheep'&&dry){
 shade(38)
 for(let x of [-21,5,21]){
 let y=x===5?-26:-16
 oval(x,y,16,19,roof,1.6);vShade(x-17,y-20,34,41,4)
 box(x-11,y-22,22,10,wall);oval(x,y-23,13,4,ink,1)
 for(let i of [-6,0,6])line(x-14,y+i,x+14,y+i,i===0?accent:gold,2)
 }
 blooms(30,0,15,12,true)
 }
 else if(key==='sheep')sheep()
 else if(key.startsWith('sprig')){
  const n=+key.at(-1);oval(0,0,26,4,'#4e4b3336')
  for(let j=0;j<15;j++){
   let u=r()*47-24,v=-r()*22
   poly([u,-1,u+r()*20-10,v-5,u+3,-2],['#445232','#a8a74f','#838a44'][j%3],.48)
  }
  if(n===0||n===2)blooms(0,0,31,n===0?19:13,n===0)
  if(n===3)for(let k=0;k<4;k++){
   let x=-10+k*8,h=23+12*r();line(x,0,x-3,-h,'#586541',2)
   for(let i=0;i<9;i++)oval(x-3+2*C(i*3),-h+i*1.65,2.5,2.1,i%3?'#ae6580':'#e9b5b4')
  }
 }else if(key==='bush'||key==='gorse'){
  shade(56)
  for(let i=0;i<14;i++){
   let x=r()*72-36,y=-13-r()*31
   vClump(x,y,23,21,i%2?'#616b35':'#79833d',true);vShade(x-22,y-20,44,42,4)
   for(let j=0;j<15;j++)oval(x+r()*31-16,y-r()*18,2.25,2.6,key==='gorse'?'#ffcd49':'#abb149')
  }
 }else if(key==='tower'){regionalTree()
}else if(key==='sail'){
  line(-4,-93,-4,-11,pen,3)
  poly([-7,-89,-8,-24,-58,-22],'#ad6047');vShade(-60,-90,54,70,4)
  poly([1,-73,42,-25,0,-24],plaster)
  poly([-67,-19,60,-20,38,-1,-50,-1],slate)
  for(let i=0;i<12;i++){let x=r()*110-64;line(x,i*.8,x+r()*28,i*.8,'#fff1c8b3',1.5)}
 }else if(key==='post'||key==='light'){
  const high=key==='light',h=high?146:55
  shade(14);box(-5,-h,10,h,bark);line(-2,-h,-2,0,'#d49156',1)
  if(high){
   box(-23,-147,46,8,bark)
   for(let x of [-16,16]){line(x,-140,x,-129);oval(x,-118,10,15,'#f3a342',1.5);oval(x,-118,6,11,'#fffcac');vFlare(x,-118,40)}
   poly([-5,-151,-32,-167,-5,-178],'#b93832')
  }else for(let i=0;i<4;i++)line(-8,-50+i*3,8,-51+i*3,'#cdae70',2.4)
 }else if(key.startsWith('tent')){
  shade(94);let fabric=key==='tent'?'#923c39':'#266465'
  for(let x of [-68,68])box(x-3,-96,6,96,bark)
  poly([-66,-84,66,-84,66,-6,-66,-6],'#6c4243')
  for(let j=0;j<10;j++){
   let x=j*16-80,cl=j%2?plaster:fabric
   poly([x,-75,x*.39,-135,(x+16)*.39,-135,x+16,-75],cl,1.35)
   oval(x+8,-76,8,7.5,cl,1.2)
  }
  line(0,-133,0,-171,pen,2);poly([1,-171,36,-162,1,-153],fabric)
  for(let i=0;i<8;i++){let x=-54+i*15;box(x,-45,10,16,i%2?'#cba650':plaster)}
  box(-76,-33,152,32,fabric);vShade(-77,-34,154,35,3.6)
  for(let x of [-45,45]){oval(x,-63,8,10,'#ffd56d');vFlare(x,-64,40)}
 }
 a.restore();seed=old;return true
}
let vSky
function vDrawSky(){
 let w=W+128,h=Y*.35,day=room!==2,sea=room===1,q=Math.min(dpr,1.65),b=document.createElement('canvas')
 b.width=Math.ceil(q*w);b.height=Math.ceil(q*h)
 a=b.getContext('2d');a.scale(q,q);seed=85+room+zone*33
 box(0,0,w,h,vGrad(0,h*.76,...(day?[sky,'#e7e6cb','#ffedc5']:(zone===7?['#172441','#183858','#4a7790','#edaf93']:[accent,'#955b70','#ef9b6b','#ffcf80']))),0)
 let x=w*.66,y=h*.32,glow=a.createRadialGradient(x,y,0,x,y,115)
 glow.addColorStop(0,'#fff6bbc0');glow.addColorStop(1,'#fffaaf00')
 oval(x,y,115,115,glow);oval(x,y,h*.085,h*.085,day?'#fff5cd':'#ffdf87')
 for(let j=0;j<w/129;j++){
  let x=19+r()*w,y=r()*h*.31+h*.09
  for(let i=0;i<17;i++){
   let k=r()*145-73,u=11+r()*(62-Math.abs(k))*.36
   vClump(x+k,y-r()*u*.4,u*1.35,u*.72,day?'#fff7e595':'#ffa7795c')
  }
  for(let i=0;i<12;i++){
   let k=x+r()*125-60,v=y+13+r()*7
   line(k,v,k+r()*36,v-.75,'#64474a52',.8)
  }
 }
 if(!day&&zone===7)for(let i=0;i<w;i+=2){
 let y=40+24*S(i*.008)+8*S(i*.021)
 line(i,y-45,i+9,y+19+11*C(i*.04),'#79ffe764',2)
 }
 if(!day)for(let i=0;i<67;i++)oval(r()*w,r()*h*.325,r()*1.25+.3,.8,'#fff7d4be')
 const cut=h*(sea?.652:.776)
 function ridge(level){
  let c=level?(day?[sky,roof,soil,leaf]:['#78566a','#6b4c55','#734951','#544651'])[level-1]:(day?'#aab4ac':'#956678')
  let base=h*(.435+level*.084),off=level*3.4
  function height(x){return base+h*(.098*S(x/114+off)+.048*S(x/53-.42*off)+.017*C(x/14)+.008*C(x/6))}
  let pts=[-1,h]
  for(let x=0;x<w+10;x+=4)pts.push(x,height(x)+3*r())
  pts.push(w+10,h)
  poly(pts,c,.65)
  vShade(-180,0,w+300,h,4,'#35243824')
  a.save();a.clip()
  for(let x=0;x<w;x+=37+r()*59){
   let y=height(x),sign=C(x*.009+off)>0?-1:1
   poly([x,y-6,x+sign*65,y+h*.32,x+sign*23,y+h*.3],day?'#3d4d4825':'#3e2d442b',0)
   for(let j=0;j<7;j++){
    let u=x+r()*20,v=height(u)+5+r()*40
    line(u,v,u+sign*12,v+16,'#433a392b',.85)
   }
  }
  if(level>1)for(let j=0;j<19;j++){
   let x=r()*w,y=height(x)+r()*60
   poly([x,y,x+87,y+19,x+65,y+42,x-45,y+25],j%2?'#ffeb862b':'#29533027',0)
   for(let i=0;i<24;i++)oval(x+i*3.45,y+i*.8,r()*4+1,2.7,'#3f503b99')
  }
  a.restore()
  if(level>=2)for(let x=0;x<w;x+=4+r()*5){
   let y=height(x)+3,radius=2+r()*6
   if(r()<.48)vClump(x,y,radius,radius*1.25,day?'#5c694fcc':'#493747ac')
  }
 }
 for(let i=0;i<3;i++)ridge(i)
 if(!sea){
  ridge(3)
  let x=w*.53,y=h*.584,s=h/305
  a.save();a.translate(x,y);a.scale(s,s)
  landmark()
  a.restore()
  for(let x=0;x<w+40;x+=8){
   let y=h*.668+S(x*.016)*17
   vClump(x,y,15,12+r()*9,day?'#6d784a':'#5f4752')
  }
  box(0,h*.654,w,h*.4,vGrad(h*.654,h*.79,'#00000000',day?soil:'#8c6b59'),0)
 }else{
  box(0,h*.587,w,h*.5,vGrad(h*.59,h,'#89b4b1','#468491','#376682'),0)
  for(let i=0;i<w*.34;i++){
   let x=r()*w,y=h*(.6+r()*.4)
   line(x,y,x+5+36*r(),y,'#fefad4a4',r()*1.6+.5)
  }
  for(let [x,scale,sign] of [[w*.54,.65,1],[w*.93,1.06,-1],[w*.86,.85,1],[w*.39,1.2,-1]]){
   a.save();a.translate(x,h*.64);a.scale(sign*scale,scale)
   poly([0,5,21,-45,60,-53,93,-49,152,-26,195,9,147,11,101,6,58,8],'#717c79',1)
   vShade(0,-54,200,70,3.5)
   for(let j=0;j<14;j++){
    let u=15+r()*117,v=7+r()*35
    poly([u,5,u+2,-v,u+8,-v+3,u+10,5],j%2?'#a39c87':'#635b59',.6)
   }
   poly([17,-39,23,-50,60,-59,116,-43,177,-8,118,-19,78,-30,39,-39],'#939853',.7)
   for(let j=0;j<13;j++){let i=r()*175;line(i,6+r()*3,i+r()*37,9,'#ffecd3',1.8)}
   a.restore()
  }
 }
 a=g;vSky={room,b,w,h,q}
}
function vLanterns(){
 for(let side of [-1,1]){
  let x=side*4.05
  for(let z=0;z<33;z+=5){
   if(z-p.z<-5.1)continue
   let prev
   for(let j=0;j<=12;j++){
    let q=j/12,d=z+q*5
    if(d<p.z-3.66)continue
    let [u,v,f]=proj(x,d,(141-33*S(q*pi))*1.14/76)
    if(prev)line(...prev,u,v,'#34252d',1.2*f)
    if(j%2!==0&&u>-22&&u<W+22){
     line(u,v,u,v+5*f,'#432f2c',1.1*f)
     const lit=z<5+5*stage||stage===5
     if(lit)vFlare(u,v+8*f,(21+2*S(t*3+j))*f)
     oval(u,v+8*f,3.7*f,4.2*f,lit?(j%4===1?'#fff2a1':'#ff9163'):'#775240',lit?0:.8*f)
    }
    prev=[u,v]
   }
  }
 }
}
let vStill=null,vFrames=0
function vPaintGround(){
 let sea=room===1,dusk=room===2
 if(!vSky||vSky.room!==room||vSky.w!==W+128||vSky.h!==Y*.35||vSky.q!==Math.min(dpr,1.65)){const saved=a;vDrawSky();a=saved}
 a.drawImage(vSky.b,-64-p.x*9,0,vSky.w,vSky.h)
 const sy=Y*.24
 if(!sea)box(-1,sy,W+2,Y,vGrad(sy,Y,...(dusk?['#8c6b5900','#83604e','#584548']:[soil+'00',soil,leaf])),0)
 else{
  // Irish Sea seen from the ridge.
  box(-1,Y*.34,W+2,Y,vGrad(Y*.34,Y,'#376682','#1e4e67'),0)
  seed=537
  for(let j=0;j<W*.31;j++){
   let x=r()*W,y=Y*(.235+r()*.77)
   if(x<W*.35)continue
   line(x-4,y,x+r()*35+6,y,j%2?'#e1efc99c':'#2d617477',1.1+r()*.6)
  }
  let pts=[-8,Y,-8,sy-12,W*.15,sy-8,W*.22,sy-18,W*.37,sy-6]
  for(let j=46;j>=-4;j--)pts.push(...proj(4.94+S((p.z+j)*.7)*.32,p.z+j).slice(0,2))
  poly(pts,vGrad(sy,Y,soil,soil,leaf),1.8)
 }
 const pathColor=vGrad(sy,Y,...(dusk?['#b08762','#c98e53','#ae7657']:sea?['#c8af87','#dcc498','#d7af80']:[wall,'#f1dabb',wall]))
 function road(j,side,off=0){
  let z=j*.48
  let x=.29*S(z*.75)+.085*S(j*1.35)+side*(2.33+.21*S(z*.8+side)+.089*C(j*1.345)+.028*S(j*2.7)+off)
  return [x,z]
 }
 function plate(list,c,w=0){
  let arr=[]
  for(let k of list){let pt=proj(k[0],k[1]);arr.push(pt[0],pt[1])}
  poly(arr,c,w)
 }
 let lo=Math.floor(p.z/.48)-8,hi=lo+107
 const roadPts=[]
 for(let i=lo;i<=hi;i++)roadPts.push(road(i,-1))
 for(let i=hi;i>=lo;i--)roadPts.push(road(i,1))
 plate(roadPts,pathColor)
 for(let j=hi;j>=lo;j--){
  seed=(j+511)*739
  let z=j*.48,f=7.6/(7.6+z-p.z)
  if(f<.25&&j%2)continue
  for(let side of [-1,1]){
   const [x]=road(j,side)
   for(let i=0;i<6;i++){
    seed=20009+(j+100)*(i+13)*67+side*406
    let u=x+side*(r()*(sea&&side>0?1.55:7.6)-.08),v=z+r()*.6
    let [px,py]=proj(u,v)
    if(px<-12||px>W+12||(sea&&u>4.36))continue
    let w=(6+r()*12)*f
    oval(px,py,w*1.2,w*.31,i%2?'#50452a25':'#e6de753a')
    for(let k=0;k<4;k++){
     let h=(3+r()*7)*f
     line(px+r()*8*f,py,px+r()*11*f,py-h,k%2?'#413f2b94':'#faec9280',.85*f)
    }
   }
   if(j%3!==0){
    let [u,v]=proj(x-side*.03,z),[u1,v1]=proj(...road(j+1,side))
    line(u,v,u1,v1,'#594e384c',1.3*f)
    for(let i=0;i<4;i++){let px=u+side*i*5*f,py=v+(v1-v)*i*.25;line(px,py,px-6*f,py+5*f,'#49372459',.88*f)}
   }
  }
  seed=197+(j+1067)*5099
  for(let i=0;i<7;i++){
   let [x,y]=proj((r()-.5)*4.34,z+.48*r()),w=(2+12*r())*f
   if(x<0||x>W){r();continue}
   line(x,y,x+w,y+r()*2*f,i%2?'#75563766':'#fffae595',.92*f)
   if(i%2===0)oval(x+11*f,y-2*f,1.6*f,1*f,'#79513477')
  }
  if(r()<.87){
   let x=(r()-.5)*3.95,w=.16+r()*.57,h=w*.78
   let [x0,y0]=proj(x,z)
   if(x0<0||x0>W)continue
   let pts=[[x-w*.4,z],[x-w*.55,z+h*.5],[x-w*.17,z+h],[x+w*.37,z+h*.86],[x+w*.56,z+h*.36],[x+w*.2,z-h*.08]]
   plate(pts,dusk?'#82635c':'#b8a180')
   plate(pts.map(([u,v])=>[u,v+.061]),dusk?'#ba8162':r()<.4?'#d8c49f':'#e9dcb9')
   vShade(x0-w*55*f,y0-w*49*f,w*110*f,w*60*f,3.8,'#492d232d')
   let [u,v]=proj(x-w*.27,z+h*.6)
   line(u,v,u+w*26*f,v-1.6*f,'#fff7d760',1.4*f)
  }
 }
 }
function floor(){
 const old=vStill
 if(!old||old.room!==room||old.w!==W||old.h!==Y||old.d!==dpr||old.x!==p.x||old.z!==p.z){
  vFrames=0
  vStill={w:W,h:Y,d:dpr,room,x:p.x,z:p.z,b:old?.b}
 }
 if(++vFrames>3){
  if(vFrames===4){
   let b=vStill.b||document.createElement('canvas'),s=Math.min(dpr,1.5)
   b.width=Math.ceil(W*s);b.height=Math.ceil(Y*s)
   a=b.getContext('2d');a.scale(s,s)
   vPaintGround();a=g;vStill.b=b
  }
  g.drawImage(vStill.b,0,0,W,Y)
 }else vPaintGround()
 if(room===1){
  for(let i=0;i<44;i++){
   let x=W*(.69+.31*C(i*.1+35*i)),y=.261*Y+Y*.64*(1+S(i*9))*.5
   let f=(y/Y-.169)/.475
   if(x<W/2+(5.8-p.x)*76*f)continue
   let k=S(t*2+i)
   line(x+6*k,y,x+12+11*k,y,'#fff7baa4',1.35)
  }
 }
 if(zone===7){
 for(let j=0;j<90;j++){let v=(j*91+t*32)%Y; oval((j*79+14*S(t+v*.01))%W,v,1.5,1.6,'#ffffffaa')}
 }
 if(room===2){
  vLanterns()
  for(let i=0;i<26;i++){
   let x=W*(.5+.49*S(i*27+.081*t)),y=Y*(.475+.32*C(i*11+.26*t))
   oval(x,y,1.7,1.7,'#ffdf7bce');vFlare(x,y,7+2*S(t+i))
  }
 }else{
  for(let i=0;i<6;i++){
   let x=(53*i+t*14+W*.36)%(W+60)-30,y=Y*.104+9*S(i+t*.35)+C(i)*17
   for(let sign of [-1,1])line(x,y,x+sign*6,y-3.7*S(t*3.7+i),'#454347',1.3)
  }
 }
}
const travellerInk=new Map()
function actor(id,back,f=0){
 const me=id==='me', E=id==='lead0',N=id==='lead1',Cary=id==='lead2',G=id==='guide'
 back=!!back&&me
 const sep='#34232a',ox='#92334a',iv='#fff0c8',sage='#487347',brass='#ebb84b',leather='#9a5031',
 hair=me?'#442934':E?'#442934':N?'#b37446':Cary?'#75645a':'#693d27',
 skin=me?'#cf966b':E?'#d99269':N?'#f6ad79':Cary?'#e7ac82':'#ae633e',
 coat=me?'#ce8545':E?'#92334a':N?'#92334a':Cary?'#ce8545':'#547250',
 trim=me?'#baa483':E?'#58223b':N?'#213446':Cary?'#ad5d27':'#2f4d43'
 function path(d,c,w=1.6,s=sep){
  const q=new Path2D(d);if(c){a.fillStyle=c;a.fill(q)}
  if(w){a.lineWidth=w;a.strokeStyle=s;a.stroke(q)}
  return q
 }
 function scratch(q,x,y,w,h,bright=false){
  a.save();a.clip(q)
  for(let i=-h;i<w;i+=2.9)line(x+i,y+h,x+i+h*.74+S(i)*1.8,y,bright?'#ffe5b22d':'#3e21345d',.8)
  a.restore()
 }
 function trefoil(x,y,k){
  a.save();a.translate(x,y);a.scale(k,k)
  line(0,0,1.7,4.5,brass,1.3)
  for(let i=-1;i<2;i++){a.save();a.rotate(i*1.78);path('M0 0Q-5 -3 -2 -5Q-1 -5 0 -4Q2 -6 3 -4Q4 -2 0 0',brass,.3);a.restore()}
  a.restore()
 }
 function dragon(){oval(0,-29,9,9,accent,1);for(let i=0;i<zone+3;i++)oval(5*C(i*pi*2/(zone+3)),-29+5*S(i*pi*2/(zone+3)),1.6,1.6,gold)}
 function face(){
  if(E)for(let j=0;j<12;j++){let v=j*.524;oval(17*C(v),-58+15*S(v),6.5+(j%3),7.3,hair,1.5)}
  if(Cary||me||G){
   let q=path('M-16 -44Q-23 -43 -21 -52Q-24 -55 -20 -65C-18 -81 15 -86 20 -65Q23 -51 22 -44L18 -46L17 -41L14 -44Q7 -40 2 -43L0 -40L-5 -43L-11 -41L-12 -44L-15 -41Z',hair,1.9)
   scratch(q,-24,-71,45,33,!Cary)
  }
  if(!back){
   for(let j of [-1,1])oval(j*17,-54,4,4.2,skin,1.5)
   let q=path('M-18 -62C-18 -77 18 -77 18 -62L17 -53C17 -39 -16 -37 -17 -53Z',skin,1.7)
   scratch(q,-24,-72,9,26)
   path('M-15 -55L-16 -63Q-8 -61 -5 -64Q10 -59 17 -63L17 -56Q11 -64 5 -61L-3 -61L-11 -60Z','#7b343522',0)
   if(E)for(let j=-2;j<=2;j++)oval(j*7,-69+Math.abs(j)*1.7,6,6+S(j),hair,0)
   if(Cary)path('M-18 -54Q-20 -66 -12 -72Q3 -83 16 -69L18 -54Q11 -58 8 -67Q3 -60 -12 -60L-10 -64L-16 -58Z',hair,1.4)
   if(N){
    let beard=path('M-17 -58L-13 -50Q-7 -45 0 -50Q10 -46 15 -55L17 -60Q21 -45 13 -42L14 -39L9 -40L7 -36L3 -37L0 -34L-4 -37L-9 -36L-9 -39L-14 -39L-13 -42Q-19 -47 -17 -58Z',hair,1.6)
    scratch(beard,-18,-50,36,17);path('M-10 -46Q-4 -51 0 -49Q5 -51 10 -46Q5 -44 0 -47Q-4 -44 -10 -46','#d26637',1)
   }
   for(let j of [-1,1]){
    let x=j*7.7
    oval(x*1.47,-50,3.8,1.7,'#c2464364')
    for(let i=-1;i<=1;i++)oval(x*1.38+i*2,-50.5+(i%2),.53,.5,'#812f30aa')
    line(x-j*2.7,-59,x+j*2.9,-59.6,N?hair:sep,1.45)
    {oval(x,-54.4,1.95,2.85,sep);oval(x-.48,-55.65,.71,.78,'#fffada')}
    if(E){oval(x,-54.6,6.6,6.2,'#beebea22',1.45);line(x-4,-56,x-1,-59,'#fffdee',1.2)}
    if(Cary){line(x*1.39,-52.7,x*1.59,-53.6,'#a75942',.8);line(x*1.39,-52.1,x*1.6,-51.7,'#a75942',.8)}
   }
   if(E)line(-1.4,-55,1.4,-55)
   line(0,-51.5,1.3,-50.5,'#9b5039',1)
   let y=N?-45.5:-47.6
   a.beginPath();a.moveTo(-2.6,y);a.quadraticCurveTo(0,y+2.6,3,y-.3);stroke(1.42,sep)
  }
  if(me){
   if(!back)path('M-18 -63Q-19 -55 -14 -55L-11 -63Q-7 -58 0 -59L-1 -62L8 -60L10 -63L17 -56L18 -65Z',hair,1)
   const cap=path('M-20 -65Q-24 -75 -13 -83Q8 -95 22 -75L19 -66Z',accent,1.8)
   scratch(cap,-24,-94,50,33)
   if(zone===4)oval(0,-66,29,5,'#c2874a',1.8)
   if(zone===7)oval(-3,-90,6,6,'#fff1c8',1.5)
   path('M-21 -72 Q0 -66 21 -72 L21 -64 Q0 -58 -21 -64Z','#ce8545',1.4)
   for(let x=-16;x<=16;x+=8)poly([x-3,-67,x,-70,x+3,-67,x,-64],iv,.6)
   if(zone===1)for(let k=0;k<6;k++)oval(-18+k*3,-70-k*3,5,2,'#9baf55',.7)
   if(zone===5)path('M-20 -70Q3 -74 15 -85Q-3 -68 -20 -66Z',iv,1)
  }else if(N){
   let q=path('M-20 -65Q-23 -81 -7 -83L0 -86L6 -85Q21 -81 20 -64Z','#913656',2)
   scratch(q,-21,-87,42,23)
   q=path('M-21 -71Q0 -73 21 -70L21 -62L-21 -62Z',sage,1.9)
   for(let x=-18;x<=18;x+=4)line(x,-69.5,x-1,-64,'#243c38',1)
   box(8,-70,8,7,'#e6c188',.85)
  }else if(E){
   for(let i=0;i<8;i++){let x=i*4.8-16,y=-67-Math.abs(3.4-i)*.3;path('M'+x+' '+y+'q-5 -4 1 -6q5 -1 2 2',null,1.1,'#98604b')}
   path('M-21 -66Q-20 -83 -2 -83Q18 -84 22 -64Q12 -80 -3 -78Q-16 -77 -21 -66Z','#ce8545',1.2)
   for(let i=0;i<6;i++)oval(16+4*C(i*1.05),-72+4*S(i*1.05),2.6,2.2,'#ffd56e',.6)
   oval(16,-72,2,2,leather)
  }else if(Cary){
   path('M-20 -58Q-15 -85 14 -75',null,2.4,brass)
   oval(-18,-65,5,5,accent,1);oval(-18,-65,2,2,brass)
  }else{
   path('M-17 -66L-12 -81Q1 -84 13 -79L17 -66Z','#98a669',1.9)
   box(-16,-73,31,5,leather);oval(0,-66,26,4,'#8e9d53',1.7)
  }
 }
 function trunk(){
  let q=path('M-13 -43Q-1 -48 14 -42L16 -28L20 -17Q1 -11 -19 -17L-16 -27Z',coat,1.95)
  path('M-13 -39L-18 -17Q0 -12 19 -17L16 -25Q12 -19 10 -20L11 -26Q4 -18 -11 -20L-9 -26Z',trim,0)
  scratch(q,-18,-42,10,26)
  if(back)dragon()
  else{
   line(1,-37,1,-17,sep,1)
   for(let i of [22,28,34])oval(4,-i,1.6,1.6,brass,.9)
   if(N){line(-7,-37,-7,-18,'#8dafab',1);for(let i of [22,28,34])oval(-5,-i,1.6,1.6,brass,.9)}
  }
  if(me){
   path('M-18 -26Q0 -19 16 -22L18 -19Q1 -15 -19 -22Z',leather,1.2)
   a.save();a.translate(-16,-21);a.rotate(.2)
   box(-6,-4,12,12,leather,1.45);poly([-6,-5,6,-5,6,0,0,3,-6,0],'#c4824a',1)
   box(-1.8,0,3,3,brass,.6)
   a.restore()
  }
  if(E||G||Cary){
   path('M-13 -43Q-19 -39 -18 -31L-8 -34L0 -26L12 -34L18 -30L13 -42Z',E?'#cd5d67':G?'#b8b865':'#924832',1.5)
   line(-11,-37,0,-29,brass,1);line(10,-36,0,-29,brass,1)
   if(E){
    a.save();a.translate(-10,-25);a.rotate(-.27)
    box(-6,-7,14,17,'#3f6356',1.6);box(-5,-8,12,2,iv,.9)
    line(-3,-5,-3,8,brass,.85);oval(2,1,2.4,2.4,brass,.8);a.restore()
   }
   if(G){for(let j of [-1,1]){box(j*5-3,-32,7,9,'#35424a',1);oval(j*5,-23,4,2.8,'#90bdbf',1.4)}}
  }
  if(me||N){
   let q=path('M-17 -45Q-4 -40 15 -45L16 -38Q4 -33 -11 -36L-17 -37Z',me?sage:'#dc9739',1.6)
   scratch(q,-18,-45,34,10)
   path('M-12 -41Q-5 -38 7 -40',null,1.3,me?'#9eba60':iv)
   if(me)trefoil(11,-39,.8)
  }
  face()
 }
 function sleeve(j,lift){
  let x=j*(19+1.5*S(f)),y=-25+j*lift*5
  if(j===1&&me){
   x=23+2*S(f);y=-33+2*S(f)
   const top=x+2+C(f)*1.4
   line(top,-57,x-2,-2+Math.abs(S(f))*3,sep,5)
   line(top,-57,x-2,-2+Math.abs(S(f))*3,'#905539',2.2)
   oval(top,-57,3.5,5,'#965438',1.5)
   line(top-2,-58,top+1,-60,brass,1.1)
   line(x+1,-47,x+4,-46,sep,2.2)
   line(x+2,-47,x+6,-50,sep,2)
  }
  if(E&&j===-1){x=-13;y=-25}
  line(j*12,-38,j*17,-30,sep,12)
  line(j*17,-30,x,y,sep,11)
  line(j*12,-38,j*17,-30,coat,8.5)
  line(j*17,-30,x,y,coat,7)
  line(j*19,-32,j*15,-31,trim,1.8)
  line(x-3.6,y-2,x+3.6,y-3,trim,2)
  oval(x,y+1,4,4,skin,1.4)
  line(x-1,y,x+1,y+1,'#a76646',.8)
 }
 a.save();a.lineCap='round';a.lineJoin='round'
 const k=S(f),bob=-2.3*Math.abs(k)-.5*S(t*2.4+id.length)
 for(let j of [-1,1]){
  const lift=me?Math.max(0,j*k):0,x=j*7+(me?k*1.6:0),y=-5-6*lift
  line(j*7,-17+bob,x,y,sep,11);line(j*7,-16+bob,x,y,'#5d4434',7.4)
  a.save();a.translate(x,y);a.rotate(j*.09-lift*.25)
  let q=path('M-5 -6H4L5 0Q9 5 1 5H-5Z','#77402a',1.55)
  scratch(q,-5,-6,13,12);line(-5,-5,4,-5,'#ca8452',1.7);line(-4,3,4,3,sep,1.7)
  a.restore()
 }
 a.translate(0,bob);a.rotate(me?.034*k:.014*S(t*1.9))
 if(me){
  let wave=3.5*S(t*3.1)
  let tail=path('M-10 -43Q-23 '+(-49+wave)+' -31 '+(-40+wave)+'Q-37 -36 -43 '+(-42+wave)+'L-38 '+(-32+wave)+'L-40 '+(-29+wave)+'Q-33 '+(-27+wave)+' -25 -34Q-18 -38 -11 -33Z',sage,1.55)
  scratch(tail,-46,-46,32,21);trefoil(-31,-35+wave,.68)
 }
 const key=id+Number(back)
 if(!travellerInk.has(key)){
  const c=document.createElement('canvas'),out=a;c.width=180;c.height=306
  a=c.getContext('2d');a.scale(3,3);a.translate(30,97);a.lineCap='round';a.lineJoin='round'
  trunk();a=out;travellerInk.set(key,c)
 }
 a.drawImage(travellerInk.get(key),-30,-97,60,102)
 for(let side of [-1,1])sleeve(side,me?k:0)
 a.restore()
}
const sprites=new Map()
function prop(id){if(tile(id))return;
 if(id.startsWith('v-'))return valleySprite(id)
 if(id==='treasure'||id==='treasure-open')return drawChest(id==='treasure-open')
 const teal='#355f58',lake='#73a4ae',cream='#fff0c7',oak='#985c35',honey='#e3af5a',char='#433328',moss='#93a356',grey='#908c80',ruby='#b94732'
 function pen(d,c,w=1.8){let path=new Path2D(d);if(c){a.fillStyle=c;a.fill(path)}if(w){a.lineWidth=w;a.strokeStyle=char;a.lineJoin='round';a.lineCap='round';a.stroke(path)}}
 function board(x,y,w,h,c){box(x,y,w,h,c,1.9);hatch(x,y,w,h);line(x+1,y+2,x+w-2,y+2,'#ffecb586',1.8)}
 function withAt(x,y,k,id){a.save();a.translate(x,y);a.scale(k,k);prop(id);a.restore()}
 function paperSlip(x,y,k){
  a.save();a.translate(x,y);a.rotate(k);box(-12,-17,24,33,cream)
  for(let j=0;j<4;j++)line(-8,-11+j*5,7-j%2*4,-11+j*5,'#836548')
  oval(4,8,4,4,ruby,1);a.restore()
 }
 function light(x,y){
  line(x,y-18,x,y-10,ink,2);oval(x,y,9,13,'#ffcf60',2);line(x,y-11,x,y+12,'#fff5b9',3);box(x-5,y-14,10,4,oak);box(x-4,y+11,8,4,oak)
 }
 function table(){
  for(let x of [-45,33])board(x,-42,12,42,oak)
  board(-52,-45,104,14,oak);poly([-52,-45,-41,-62,41,-62,52,-45],honey)
  for(let y of [-56,-50])line(-42,y,42,y,'#75452caa')
 }
 if(['river','path','lake'].includes(id)){
  pen('M-41 -17 Q-48 -33 -30 -42 L-16 -57 0 -41 18 -61 42 -37 39 -12 7 -4 -21 -5Z','#b4c078')
  pen('M-36 -30 Q-15 -51 -1 -34 Q11 -50 39 -32 L38 -18 -31 -20Z','#7f995f',1.25)
  if(id==='lake'){oval(0,-23,41,14,lake,1.7);line(-20,-20,8,-20,cream,2);line(-1,-30,18,-30,cream,2)}
  else pen('M-5 -36 Q16 -32 -4 -27 Q-34 -21 -12 -15 Q2 -10 -12 -1 L18 -1 Q27 -14 -5 -21 Q35 -33 -5 -36Z',id==='river'?lake:'#f9dfa1')
  for(let x of [-27,30]){line(x,-31,x,-10,char,3);oval(x,-32,7,10,teal,1.5)}
  if(id==='river')for(let j of [6,12,22])line(-6,-j,5,-j,cream,1.5)
  return
 }
 if(id==='boat'||id==='boats'){
  if(id==='boats'){withAt(-23,-2,.56,'boat');withAt(20,-14,.62,'boat');return}
  line(0,-74,0,-13,char,3);poly([1,-73,21,-69,1,-63],ruby)
  pen('M-4 -64 Q-10 -38 -30 -29 L-4 -29Z',cream)
  pen('M4 -57 L4 -30 32 -30Z',cream)
  line(-4,-43,-16,-43,ruby,5);line(6,-38,18,-38,ruby,4)
  pen('M-43 -24 Q-8 -17 43 -24 L30 -8 Q-1 -2 -32 -8Z',teal)
  line(-35,-17,32,-17,honey,2)
  for(let x of [-31,-3,21])line(x-7,-3,x+14,-3,lake,2.4)
  return
 }
 if(id==='house'||id==='beacon'){
  if(id==='house'){
   box(-33,-39,66,38,cream);board(10,-63,12,26,grey);poly([-43,-34,-26,-62,22,-62,42,-34],'#54636a');hatch(-39,-62,80,30)
   board(-7,-27,14,26,ruby);for(let x of [-23,21]){box(x-5,-26,11,13,blue);line(x,-26,x,-13,cream);line(x-5,-20,x+5,-20,cream)}
  }else{
   poly([-20,-1,-10,-55,10,-55,20,-1],cream);poly([-16,-21,-14,-35,14,-35,16,-21],ruby)
   board(-6,-16,12,15,teal);box(-14,-72,28,16,gold);line(0,-72,0,-56);board(-19,-56,38,6,teal)
   poly([-18,-72,0,-84,18,-72],ruby)
   for(let x of [-1,1])poly([x*16,-65,x*43,-72,x*43,-59],'#f6c63f',0)
  }return
 }
 if(id==='bridge'){
  pen('M-48 -6 L-48 -30 Q0 -53 48 -30 L48 -6 25 -6 C20 -37 -20 -37 -25 -6Z','#aba18d')
  for(let x=-42;x<=42;x+=12){let y= -42+x*x*.006;line(x,y,x*.94,y+10,'#4a4034')}
  pen('M-50 -31 Q0 -57 50 -31',null,4)
  for(let i=0;i<4;i++)line(-16+i*7,-4-i%2*4,2+i*7,-4-i%2*4,lake,2.5)
  return
 }
 if(['blue','red','green'].includes(id)){
  const c={red:ruby,blue:'#3077a5',green:'#53823d'}[id]
  pen('M-33 -68 Q-10 -58 5 -67 T34 -65 L34 -1 16 -18 -3 -1 -19 -15 -33 -5Z',c)
  line(-29,-60,-29,-14,'#fff5d5aa',1.5);line(29,-59,29,-17,'#fff5d5aa',1.5)
  if(id==='blue'){for(let y of [-47,-39,-31]){a.beginPath();a.moveTo(-20,y);a.bezierCurveTo(-3,y-12,5,y+11,20,y-3);stroke(4,cream)}}
  if(id==='red'){oval(0,-40,9,9,cream,0);for(let j=0;j<8;j++)line(C(j*pi/4)*13,-40+S(j*pi/4)*13,C(j*pi/4)*19,-40+S(j*pi/4)*19,cream,3)}
  if(id==='green'){pen('M-10 -29 Q-23 -52 18 -55 Q21 -25 -10 -29Z',cream,0);line(-14,-24,8,-46,'#32543c',2)}
  return
 }
 if(id==='left'||id==='right'){
  a.save();if(id==='left')a.scale(-1,1)
  poly([-41,-48,9,-48,9,-64,43,-35,9,-8,9,-23,-41,-23],teal,2)
  line(-33,-36,25,-36,cream,3);line(25,-36,14,-27,cream,3);line(25,-36,14,-45,cream,3);a.restore();return
 }
 if(id==='key'){
  a.save();a.translate(-30,-9);a.rotate(-.75)
  board(0,-6,62,11,honey);box(2,5,8,9,honey,2);box(15,5,7,13,honey,2)
  oval(67,0,17,17,gold,2.5);oval(67,0,9,9,'#89512b',2);oval(67,0,6,6,cream)
  a.restore();return
 }
 if(id==='lock'){
  for(let w of [12,7]){a.beginPath();a.arc(0,-45,16,pi,2*pi);stroke(w,w===12?char:'#afb1a7')}
  board(-27,-46,54,44,honey);box(-24,-40,48,31,gold)
  oval(0,-27,6,6,char);poly([0,-26,5,-13,-5,-13],char);return
 }
 if(id==='post'){
  board(-6,-114,12,114,oak)
  for(let i of [1,-1]){
   a.save();a.translate(0,i===1?-96:-68);a.scale(i,1)
   poly([-31,-11,32,-11,48,0,32,12,-31,12],i===1?teal:ruby);hatch(-33,-12,82,24)
   line(12,0,33,0,cream,2.5);line(33,0,26,-6,cream,2);line(33,0,26,6,cream,2)
   oval(0,0,2,2,honey,1);a.restore()
  }
  oval(0,-119,8,8,honey,2);return
 }
 if(id==='lit-arch'){
  a.save();a.scale(1.34,1.34)
  for(let x of [-51,40]){board(x,-110,12,110,oak);light(x+6,-112)}
  pen('M-45 -108 Q0 -167 45 -108',null,7)
  for(let i=0;i<3;i++){let x=i*27-27;light(x,i===1?-130:-117);withAt(x,i===1?-58:-45,.39,studies[0][i][0])}
  a.restore();return
 }
 if(id==='cabinet'||id==='gate'){
  const gate=id==='gate';a.save();if(gate)a.scale(1.34,1.34)
  board(-43,-91,86,90,oak);for(let i=-38;i<40;i+=11)board(i,-86,10,85,'#ad7545')
  board(-43,-78,86,9,honey);board(-43,-22,86,9,honey)
  for(let x of [-51,40]){board(x,-106,12,106,gate?grey:oak);oval(x+6,-109,8,8,gate?honey:char,1.8)}
  if(gate){pen('M-45 -116 Q0 -157 45 -116',null,6);for(let x of [-28,0,28])light(x,-117+(x?11:0))}
  withAt(0,-23,.63,'lock');a.restore();return
 }
 if(id==='stall'||id==='radio'||id==='desk'){
  if(id!=='desk'){
   for(let x of [-49,40])board(x,-121,11,117,oak)
   for(let i=0;i<7;i++){
    let x=-59+17*i, c=i%2?cream:id==='radio'?teal:ruby
    poly([x,-104,(x+8)*.89-5,-132,(x+25)*.89-5,-132,x+17,-104],c)
    oval(x+8,-103,8.5,8,c,1.3)
   }
  }
  table()
  if(id==='radio'){
   board(-32,-85,64,35,'#9b5838');box(-26,-81,52,10,cream);line(4,-81,4,-72,ruby,2.2)
   for(let j=0;j<6;j++)line(-12,-68+j*2,12,-68+j*2,char)
   for(let x of [-21,21])oval(x,-62,6,6,teal,1.8)
   line(20,-86,39,-120,char,2);oval(39,-120,4,4,gold,1)
  }else{
   paperSlip(-12,-59,-.18);paperSlip(11,-55,.13);box(-37,-67,12,18,teal);line(-32,-66,-44,-90,ink,2);oval(-44,-89,4,8,cream,1.3)
   if(id==='stall')light(34,-87)
  }
  return
 }
 if(id==='notice'){
  board(-6,-112,12,112,oak);board(-51,-114,102,77,oak)
  for(let j=0;j<4;j++)line(-49,-104+j*18,49,-104+j*18,char)
  board(-58,-118,116,9,honey)
  paperSlip(0,-85,.13);paperSlip(-31,-71,-.09);paperSlip(31,-75,.1);withAt(0,-40,.35,room===1?'green':'red')
  return
 }
 if(id.startsWith('mark:')){
  board(-5,-64,10,63,oak);board(-44,-91,88,68,oak);box(-39,-86,78,58,cream)
  withAt(0,-32,.63,id.slice(5));return
 }
}
function draw(id,x,y,s){
 const key=room+'|'+id
 if(!sprites.has(key)){
  const b=document.createElement('canvas'),wide=id.startsWith('v-'),w=wide?148:94,h=wide?305:224
  b.width=w*4;b.height=(h+35)*2
  const old=a,prng=seed;seed=947+id.split('').reduce((sum,c)=>sum+c.charCodeAt(0),0)
  a=b.getContext('2d');a.scale(2,2);a.translate(w,h);prop(id);a=old;seed=prng
  sprites.set(key,{b,w,h})
 }
 const {b,w,h}=sprites.get(key)
 g.drawImage(b,x-w*s,y-h*s,w*s*2,(h+35)*s)
}
function drawChest(open){
 const br='#e7a24d',sun='#ffde82',sea='#205463',shade='#683633'
 a.save()
 for(let x of [-30,20])box(x,-7,10,6,shade,1.8)
 a.beginPath();a.roundRect(-37,open?-59:-48,74,32,[13,13,2,2]);paint(sea,2.4)
 if(open){
  a.beginPath();a.roundRect(-32,-54,64,23,[8,8,2,2]);paint('#432d36',1.6)
  poly([-36,-28,-31,-37,31,-37,36,-28],br)
  for(let i=0;i<11;i++){let x=i*5-25,y=-34-(i*7%10);oval(x,y,5,5,i%2?sun:br,1.2);line(x-1,y-2,x+1,y-2,paper,1.6)}
  for(let [x,y] of [[-19,-49],[3,-56],[25,-46]])poly([x,y-6,x+1,y-1,x+5,y,x+1,y+1,x,y+6,x-1,y+1,x-5,y,x-1,y-1],paper,.9)
 }else{
  line(-33,-39,33,-39,'#538388',3);line(-33,-34,33,-34,'#152f41',1.8)
  for(let x of [-29,21]){box(x,-47,8,18,br);box(x+1,-45,6,4,sun,0)}
 }
 box(-36,-30,72,25,shade,2)
 for(let y of [-27,-18]){
  box(-34,y,68,9,'#b55b33',1);line(-32,y+2,31,y+2,'#df8950',1.5)
  for(let x of [-19,11])line(x,y+5,x+6,y+5,shade,1)
 }
 for(let x of [-29,21]){box(x,-27,8,22,br);for(let y of [-20,-10])oval(x+4,y,1.4,1.4,sun,1)}
 for(let y of [-31,-9]){box(-37,y,74,5,br,1.7);line(-35,y+1,35,y+1,sun,1)}
 if(!open){
  poly([-10,-34,10,-34,10,-21,0,-15,-10,-21],sun,2)
  oval(0,-27,3,3,ink);poly([0,-27,3,-21,-3,-21],ink,0)
 }
 a.restore()
}
const grain=document.createElement('canvas');grain.width=grain.height=240;a=grain.getContext('2d')
for(let i=0;i<16500;i++){let x=r()*240,y=r()*240;line(x,y,x+2,y+(i%2?3:-3),i%3?'#3f251516':'#ffffff44',.8)}
a=g;const texture=g.createPattern(grain,'repeat')
function proj(x,z,h=0){let f=7.6/(7.6+z-p.z);return [W/2+(x-p.x)*76*f,Y*(.169+.475*f)-h*76*f,f]}

function tag(x,y,s,on,o){
 const k=Math.max(1,Math.min(1.46,cv.height/(Y*Math.min(2,devicePixelRatio))<1?Y/cv.clientHeight:1))
 g.font='bold '+15*k+'px Georgia';g.textAlign='center'
 let w=g.measureText(s).width+21*k
 x=Math.max(w/2+3,Math.min(W-w/2-3,x))
 g.beginPath();g.roundRect(x-w/2,y-20*k,w,28*k,10*k);paint(on?'#ffcf60':'#fff4d8',1.8*k)
 g.fillStyle='#192e35';g.fillText(s,x,y)
 if(on)poly([x-6*k,y+8*k,x+6*k,y+8*k,x,y+15*k],'#ffcf60')
 hits.push({o,x,y:y+10*k,y0:y-24*k,w:w/2+7})
}
function render(){
 floor();hits=[];
 for(let j=2;j<way.length;j+=3){let [x,y,f]=proj(way[j].x,way[j].z);oval(x,y,5*f,3*f,'#ffdc68',1)}
 let labels=[]
 near=closest(objs.filter(o=>o.role&&distance(o)<1.86))
 let hint=closest(targets)
 if(hint&&distance(hint)<1.85&&(!near||distance(near)>.97||!near.role))near=hint
 for(let o of [...objs,{x:p.x,z:p.z,id:'me',scale:1.24}].sort((a,b)=>b.z-a.z)){
  if(o.z<p.z-3.66)continue
  let [x,y,f]=proj(o.x,o.z),s=f*o.scale
  if(x<-150*s||x>W+150*s)continue
  g.save()
  if(o.z<p.z-.1&&Math.abs(o.x-p.x)<.84)g.globalAlpha=.26
  if(['ferry','boat','skiff'].includes(o.id)&&room!=1)y+=2.2*S(t*1.6+o.z)
  let on=targets.includes(o)
  if(o.role==='chest')o.id=p.chests?.includes(room)?'treasure-open':'treasure'
  if(on){oval(x,y,(40+3*S(t*4))*s,11*s,'#ffdc62aa');stroke(1.7,'#fff3b1')}
  if(!o.id.startsWith('v-'))oval(x,y,28*s,7.5*s,'#34273940')
  if(['me','npc'].includes(o.id)){
   g.translate(x,y);g.scale(s,s);seed=21
   if(o.id=='me'){g.rotate(moving?.05*S(phase):0);g.scale(face,1);actor('me',dz>-.15,moving?phase:0);g.save();g.translate(39+2*S(t),-52+4*S(t*2.7));g.scale(.85,.85);bird(t*10);g.restore()
    
   }else actor(o.role==='lead'?'lead'+room:'guide',false,S(t*1.8)*.16)
  }else draw(o.id,x,y,s)
  g.restore()
  if(o.role&&y<Y*1.03&&x>=0&&x<W){
   let y0=y-o.height*s
   hits.push({o,x,y,y0,w:Math.max(22,39*s)})
   if((on||o===near&&o.z>=p.z&&focus.role!=='candidate'||o.role==='chest'&&distance(o)<6)&&y<Y*.81)labels.push({x,y:y0-(on?4+2*S(t*3):0),s:o.name,on,o})
  }
 }
 g.save();g.globalAlpha=.45;g.fillStyle=texture;g.fillRect(0,0,W,Y);g.restore()
 let used=[]
 for(let b of labels.sort((u,v)=>v.on-u.on)){
  if(!b.on&&used.some(c=>Math.abs(c.x-b.x)<110&&Math.abs(c.y-b.y)<37))continue
  if(b.on)while(used.some(c=>Math.abs(c.x-b.x)<135&&Math.abs(c.y-b.y)<45))b.y-=46
  if(b.y<Y*.19||b.y>Y*.75)continue
  tag(b.x,b.y,b.s,b.on,b.o);used.push(b)
 }

 return hits
}
 const distance=o=>Math.hypot(p.x-o.x,p.z-o.z); const closest=list=>list.slice().sort((a,b)=>distance(a)-distance(b))[0];return {
 scene(n){room=n;objs.length=0;landscape();},
 frame(now,marker){
  if(!size())return;
  t=now;targets=[marker];focus=marker;
  dz=physics.dz;face=physics.face;phase=physics.phase;moving=physics.moving;
  render();
 },
 pick(x,y){
  x=x*W/cv.clientWidth;y=y*Y/cv.clientHeight;
  return [...hits].reverse().find(b=>Math.abs(x-b.x)<b.w&&y>=b.y0&&y<=b.y)?.o
 }
 }
}