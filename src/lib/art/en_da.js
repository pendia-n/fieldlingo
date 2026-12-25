export function portrait(n){
 const jo=n===0,carp=n===1,sea=n===2
 const ink='#302434',cream='#fff2ce',gold='#ffce61',navy='#183549',teal='#276173',ruby='#c73e34',rust='#872538',dark='#4c2b2d',hair='#7f4132',honey='#eca454',sun='#ffda89',pale='#fff4c2'
 const skin=jo?'#f7b37f':carp?'#de8f61':'#ffce99', blush=jo?'#e78262':carp?'#bd5e46':'#e68d6e',shade=jo?'#c16b51':carp?'#a34937':'#cf7155'
 let art=''
 const path=(d,c='none',s=ink,w=2)=>{art+='<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'}
 const fill=(d,c)=>path(d,c,'none',0), pen=(d,c=ink,w=1.6)=>path(d,'none',c,w)
 const dot=(x,y,r,c,h=r,s='none',w=1.5)=>{art+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'}
 function brass(x,y,r=5){dot(x,y,r,'#c68236',r,ink);dot(x,y-1,r*.78,gold);dot(x-1,y-2,r*.33,pale)}
 function eye(x,y,k,tilt){
  art+='<g transform="translate('+x+' '+y+') rotate('+tilt+') scale('+k+' '+(carp?k*.75:k)+')">'
  fill('M-16 -2 Q-6 -17 10 -8 L14 0 Q7 -7 -12 1Z',blush)
  path('M-12 -1 Q-3 -13 11 -1 Q7 7 -3 6 Q-9 5 -12 -1Z','#fffbe7',ink,1)
  dot(3,0,6.6,carp?'#944f28':sea?'#3878a0':'#28736d',6.9,ink,1)
  dot(3,-1,4.7,ink);dot(.5,-3.1,2.1,'white');dot(6,2.6,.9,pale)
  fill('M-15 -7 Q-11 -3 -9 -5 Q1 -12 12 0 Q2 -7 -6 -3 L-11 0Z',ink)
  pen('M-7 7 Q-5 8 -1 8',shade,1)
  art+='</g>'
 }
 function anchor(x,y,r){
  art+='<g transform="translate('+x+' '+y+') scale('+r+')" stroke-linecap="round">'
  dot(0,-7,2.6,navy,2.6,gold,2)
  pen('M0 -4V9M-5 -2H5M-8 3Q-6 7 0 9Q6 7 8 3',gold,2.3)
  fill('M-10 6L-9 0L-4 4ZM10 6L9 0L4 4Z',gold)
  art+='</g>'
 }
 if(jo){
  path('M51 53C25 70 52 106 23 119Q24 124 35 124Q24 135 15 134Q31 159 56 151Q55 157 47 159Q71 169 89 143L128 148Q164 151 174 124Q163 128 157 117Q151 106 152 77Z',dark)
  fill('M42 101Q40 124 29 128Q45 125 48 118L45 128Q57 127 61 118Q56 142 30 142Q47 152 66 138Q66 142 61 149L78 143Z',hair)
  pen('M40 118Q46 110 45 100M39 136Q45 136 50 131M151 123Q154 130 160 131','#bf6942')
 }else if(sea){
  path('M57 47Q42 55 38 84C35 97 25 99 19 96Q21 108 33 109Q14 111 19 128Q22 122 28 123Q22 144 52 146Q79 161 100 130L147 137Q169 126 165 102L156 61Z',honey)
  fill('M38 94Q36 115 24 115Q32 116 39 113Q29 133 45 136Q39 122 53 108L47 109Z',sun)
 }
 // Shoulder silhouettes and neck
 if(carp){
  path('M3 221Q2 170 36 157L74 142L132 141L171 158Q197 167 198 221Z','#395666')
  fill('M6 221Q6 177 35 163L55 162Q24 171 23 203L25 221ZM184 221Q178 189 186 177Q198 191 197 221Z','#558281')
  path('M27 169L41 158Q65 162 71 185L146 182L155 153L171 160L165 184Q176 198 177 221H36Q43 205 51 193Q52 176 27 169Z','#a25734')
  fill('M33 168L41 161Q65 167 67 193L148 186L157 157L164 161L156 189L54 198Q56 177 33 168Z','#cd8245')
  pen('M51 200L161 192M48 204L58 203M62 202L73 201M76 201L86 200M91 200L100 199M104 198L114 197M118 197L128 196M132 196L142 195M146 195L157 194','#f1b067',1.2)
  brass(61,188);brass(156,183)
  path('M119 221L118 205L156 203L158 221','#713d33')
  pen('M18 219Q19 204 26 192M27 220L37 204M169 180L178 189')
 }else{
  path('M12 222Q16 186 45 174L76 157L76 125L125 124L130 155L164 173Q183 180 190 222Z',sea?navy:ruby)
  path('M74 126L127 124L127 155L144 167L111 198L58 167L75 153Z',skin)
  fill('M76 125L125 122L126 145L88 163L76 155Z',shade)
  if(jo){
   fill('M17 221Q19 188 52 173L86 222ZM151 221L161 178Q182 190 187 222Z',rust)
   path('M60 167L31 167L50 198L37 201L55 222H103Z',ruby)
   path('M144 163L170 172L156 192L169 195L155 222H121Z',ruby)
   pen('M40 173L56 196M161 175L150 191M70 207L81 218','#ff9c6a',2)
   path('M45 145Q52 134 76 137Q80 147 111 153Q125 151 134 140L149 153L143 174L118 202Q87 196 50 170Z','#d58d35')
   fill('M47 147Q77 145 99 159L137 147L113 170Q90 159 56 159L99 176Q65 174 48 160Z',gold)
   pen('M65 159Q80 170 112 172L136 158M86 181Q111 186 123 180',dark,1.3)
   path('M95 182L124 171L151 217L136 214L132 222Z',gold)
   pen('M116 185L130 207','#ad6330')
   path('M89 178Q110 166 121 171L126 187L109 198L95 190Z',gold)
   path('M23 189L36 177L90 222H63Z','#864337')
   pen('M28 188L68 221','#e4a95c');brass(47,197,4);brass(159,205,4)
  }else{
   fill('M27 188L79 154L141 155L172 181L148 221H58Z',cream)
   path('M73 151Q98 166 129 149L144 154L123 185L104 191L62 161Z',ruby)
   path('M104 183L117 182L136 221H116L110 197L105 221H92Z',ruby)
   path('M102 179L120 173L126 185L112 196L100 190Z','#e76445')
   path('M62 138L23 155L48 189L31 194L70 222H101L87 168Z',teal)
   path('M136 139L168 155L151 185L170 192L147 222H121L141 167Z',teal)
   pen('M33 157L58 190L44 195L77 220M159 157L143 187L159 195L139 220','#80bcaf',3)
   brass(78,203);brass(139,201)
  }
 }
 if(carp){
  path('M53 62Q72 20 123 31Q163 40 158 85L158 98Q164 116 147 137L101 156L51 121Z',skin)
  fill('M59 66L100 49L155 43L157 60Q107 47 84 80L75 109L61 112Z',shade)
  path('M45 77Q35 72 33 85Q30 99 52 107L61 102L58 89Z',skin)
  pen('M39 88Q40 77 51 96L47 95',shade,3)
  path('M44 76Q33 40 67 34L88 43Q66 57 70 82Q67 100 90 106L144 110L154 106L158 89Q170 130 154 151L155 146Q153 162 122 173L128 166Q112 181 94 174L99 171Q61 169 51 134Q44 119 50 98L55 103L54 81Z','#63342e')
  fill('M54 95Q50 122 71 141L65 125Q79 155 102 160Q80 159 66 148Q75 159 87 164Q59 156 53 131L60 139Q50 120 54 95ZM106 155Q120 152 125 142Q129 156 122 162L122 157L108 169Z','#a95432')
  pen('M52 119L63 142M75 143Q85 154 93 155M112 163L117 158M60 71L68 54','#d38d59',2)
  fill('M70 121Q107 143 154 113Q150 139 133 145L138 139Q115 149 96 138L100 144Q77 139 70 121Z',dark)
  fill('M93 125Q112 133 142 122Q119 149 93 125Z',cream)
  path('M122 99Q109 97 95 107Q78 120 69 110Q71 127 89 128L84 130Q106 135 125 115Q139 131 156 123L153 121Q166 123 167 107Q160 114 150 106Q136 96 122 99Z','#a75532')
  fill('M84 118Q94 116 109 106L124 103Q110 121 97 122L103 116ZM141 106L159 116L153 117L156 120Q147 118 141 106Z','#d58a48')
  pen('M87 126Q99 125 109 117M136 114Q143 120 150 121',dark)
  dot(88,97,13,blush,6);dot(149,94,8,blush,5)
  eye(99,85,1,-2);eye(143,82,.85,-2)
  path('M78 77Q85 59 111 66L114 74Q103 76 94 72L86 76L87 73Z',hair)
  path('M132 71L134 64Q148 56 155 70L152 67L153 72Q145 67 132 71Z',hair)
  pen('M83 88L78 91M83 91L80 96M155 85L158 87M109 56Q121 60 136 55',shade)
  path('M121 82Q121 92 114 96C106 94 104 109 117 107Q136 119 141 99Q138 96 132 95L129 83',blush)
  fill('M122 86L128 83L134 99L119 99Z',skin);dot(131,99,5,'#ffb87e',2.4)
  pen('M112 104L118 106M134 106L137 104',dark,2.1)
  path('M43 69L32 44Q31 20 74 15Q98 -2 127 12Q151 13 158 49Z','#86452f')
  fill('M38 52Q35 23 72 21L59 42Q84 7 110 11L98 31Q121 10 136 21L150 40Z','#b96a35')
  path('M40 52Q85 24 152 35Q164 38 159 57Q93 46 48 73Q38 72 40 52Z','#b46735')
  pen('M48 54Q84 33 144 37','#e69d4c',3)
  for(let i=0;i<16;i++){let x=i*7+47,y=51-i*2.35+i*i*.088;pen('M'+x+' '+y+'l2 13','#71382e',2)}
  path('M39 84L17 43L16 32L25 39L46 80Z',gold)
  pen('M21 45L37 74',ruby,3);dot(17,35,2,ink)
 }else{
  path(sea?'M46 69Q51 29 113 31Q148 30 152 69Q149 78 151 85Q160 103 146 117Q129 139 112 144Q96 146 66 121L52 104Z':'M40 66Q51 25 110 23Q154 27 151 62Q149 81 153 89Q161 107 141 124L126 139Q113 149 96 141Q74 130 56 107Z',skin)
  fill(sea?'M62 105L62 76L80 40L142 44L148 69Q137 70 119 62Q113 72 92 75L102 64Q71 75 78 107L68 109L90 135L66 119Z':'M65 107L48 71L140 33L151 67Q134 70 122 58Q104 74 94 74L99 68Q78 71 78 108L68 113L88 134Z',shade)
  fill('M114 81L123 94L128 98L118 103Z',blush)
  pen('M122 87Q123 93 128 97L121 102M114 102L116 103',dark,1.4)
  dot(86,102,13,blush,6);dot(145,99,7,blush,5)
  if(jo){
   for(let [x,y] of [[81,100],[88,103],[93,99],[105,99],[112,96],[136,98],[142,101],[146,96]])dot(x,y,1.1,'#9b4536')
   eye(95,87,1.16,-1);eye(139,84,.87,2)
   fill('M75 77Q89 61 108 72L107 75Q91 69 75 77ZM128 72Q140 60 149 71Q138 67 129 75Z',dark)
   path('M100 113Q116 119 135 109Q124 132 100 113Z','#963e42',dark,1.3)
   fill('M103 115Q119 120 132 112Q121 124 103 115Z',cream)
  }else{
   eye(95,86,1.12,-6);eye(138,83,.93,-1)
   fill('M76 77Q87 62 108 71L107 74Q88 68 76 77ZM127 70Q142 59 149 70Q140 66 128 74Z','#935032')
   pen('M86 100L83 105M92 101L89 106M144 98L141 102M149 97L146 102','#c97058',1)
   fill('M100 114Q116 111 119 113L130 110Q118 127 100 114Z','#bc5450')
   pen('M101 113Q115 118 131 109',dark)
  }
  pen('M114 126L121 125',shade,1.2)
  path('M64 88C44 68 37 96 57 107Q62 111 69 106',skin)
  pen('M51 92Q54 86 61 98L57 97',shade,2.5)
  if(jo){
   path('M40 80Q33 49 67 32L130 38Q150 37 154 76Q138 71 125 56Q111 71 95 70Q105 64 106 59Q89 70 76 68Q64 88 77 100Q62 97 57 79L50 83Z',hair)
   fill('M71 58Q57 69 65 84Q49 70 58 54ZM81 49Q88 55 113 44Q102 60 80 61ZM109 64L122 48Q128 55 109 64Z','#c46b3c')
   pen('M61 91Q72 105 63 121M124 54Q132 72 135 71',dark)
   dot(62,111,5,gold,6,ink);dot(63,111,2,shade,3)
   path('M35 69Q17 51 35 33Q47 11 89 9L92 6Q103 3 107 9Q143 10 159 35L143 45L61 74Z',ruby)
   fill('M32 54Q23 40 54 23L44 36Q77 10 99 12Q78 17 58 41Q50 49 32 54Z','#f97347')
   pen('M92 10Q65 26 58 49M107 10Q133 18 139 32M100 16Q118 28 115 45',rust,2)
   path('M32 59Q94 23 155 32L153 49Q80 45 45 76Q35 77 32 59Z',rust)
   pen('M36 60Q90 31 152 35','#ffa657',2)
   path('M62 55Q112 28 160 37Q188 41 166 53Q156 60 115 55Q94 58 68 65Z',ruby)
   fill('M80 60Q121 45 171 46Q160 56 120 52Z',rust)
   pen('M89 46Q129 35 161 40','#ff975c',2)
   dot(54,58,12,navy,12,gold,2);anchor(54,58,.77)
  }else{
   path('M52 112Q41 111 38 122Q23 125 24 140Q14 146 25 161Q18 178 31 185Q29 203 44 206L43 221H71L60 199Q68 183 57 176Q65 162 55 155Q68 139 57 134Q68 120 52 112Z',honey)
   fill('M47 117L39 132Q45 125 57 124L44 138L54 148L48 157L39 144L34 151L45 162L38 171L25 157L29 149Q25 133 47 117ZM27 165L48 185L37 186L50 202Q31 196 34 182Q24 179 27 165ZM57 180L58 191L48 199L48 189Z',sun)
   pen('M23 140Q39 144 44 157M59 134Q46 135 34 145M25 161L36 169Q40 157 55 155M31 185Q34 177 57 176M36 169L42 180M50 187L44 196','#894a2d',1.8)
   path('M39 201L61 194L64 201L42 209Z',ruby)
   path('M48 85Q29 61 61 37L126 37Q155 38 159 81Q144 79 135 57Q111 74 87 65L95 62L77 63Q64 78 71 103Q55 96 58 81Z',sun)
   fill('M49 73L58 47L116 54Q89 61 70 55L63 86Q53 73 49 73Z',honey)
   pen('M77 55Q106 67 127 52M62 58L60 72M145 58L155 72',pale,3)
   brass(60,109,4);dot(60,117,3,cream,5,ink)
   path('M45 71Q14 56 35 29Q56 10 123 9Q173 12 168 39L150 53Z',teal)
   fill('M33 53Q24 28 74 20L149 16Q114 18 84 28Q56 33 33 53Z','#5197a5')
   path('M42 54Q108 23 159 35L156 52Q93 48 51 76Z',navy)
   pen('M47 55Q96 32 154 36M51 66Q97 44 154 46',gold,2.5)
   path('M74 54Q125 37 159 45Q181 53 157 60Q124 66 74 54Z',navy)
   pen('M95 56Q152 63 165 54','#579796',2)
   dot(105,35,15,navy,15,gold,2.5);anchor(105,35,1.08)
  }
 }
 return '<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">'+art+'</svg>'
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
function prop(id){
 if(coastSprite(id))return
 if(id==='treasure'||id==='treasure-open')return drawChest(id==='treasure-open')
 if(extraProp(id))return;
 if(id==='desk'||id==='nails'){for(let x of [-30,25])box(x,-30,6,30,wood);box(-39,-42,78,15,wood);poly([-39,-42,-26,-60,26,-60,39,-42],paper);if(id==='desk'){box(-17,-72,34,26,paper);for(let i=0;i<4;i++)line(-11,-68+i*5,10,-68+i*5,blue)}else for(let x of [-9,9]){line(x,-75,x,-50,ink,5);line(x-6,-76,x+6,-76,blue,6)}return}
 if(id==='rope'){for(let i=0;i<3;i++){oval(0,-10-i*13,33,12,gold,2);oval(0,-10-i*13,19,5,wood,1)}return}
 if(id==='bags'){for(let i=0;i<4;i++){let x=i%2*34-34,y=-25-28*Math.floor(i/2);box(x+10,y-5,11,7,wood);box(x,y,32,24,i%2?red:blue);box(x+6,y,4,24,gold)}return}
 if(id==='clock'){box(-4,-75,8,75,wood);oval(0,-75,30,30,paper,3);for(let j=0;j<12;j++)oval(24*C(j*pi/6),-75+24*S(j*pi/6),2,2,ink);line(0,-75,15,-79,ink,3);line(0,-75,0,-55,ink,3);return}

 if(id=='beacon'){
poly([-33,0,-18,-190,18,-190,33,0],paper);hatch(-36,-200,40,200)
for(let j of [50,120])poly([-30+j*.05,-j,30-j*.05,-j,26-j*.05,-j-32,-26+j*.05,-j-32],red)
box(-24,-218,48,30,gold);box(-32,-193,64,7,blue);poly([-33,-218,0,-247,33,-218],red);box(-8,-28,16,28,blue)
}else if(id=='tree'){box(-6,-75,12,75,wood);for(let i=0;i<45;i++){let b=r()*6.28,h=r()*40,x=C(b)*h,y=-89+S(b)*h;oval(x,y,18,24,['#779348','#95ab51','#b7bc57','#d0b152'][Math.floor(r()*4)],1);hatch(x-18,y-25,30,50)}}
 else if(id=='house'||id=='office'||id=='shop'||id=='cafe'){
 box(-65,-105,130,105,paper);box(28,-158,18,66,wood);poly([-80,-98,-46,-156,44,-156,80,-98],red);hatch(-80,-156,160,60)
 for(let j=0;j<4;j++)line(-50-j*7,-150+j*14,49+j*7,-150+j*14,'#713936')
 box(-18,-61,36,61,blue);oval(11,-27,2,2,gold)
 for(let i of [-45,45]){box(i-11,-64,22,31,'#ffcc6d');line(i,-64,i,-33);line(i-11,-49,i+11,-49);box(i-15,-31,30,6,wood)}
 box(-42,-94,84,21,wood);a.fillStyle=paper;a.font='bold 12px Georgia';a.textAlign='center';a.fillText(({office:'SHIPYARD',shop:'FERRY',cafe:'CAFÉ'})[id]||'BAGERI',0,-79)}
 else if(id=='boat'||id=='sail'){line(0,-120,0,-12,ink,4);poly([4,-113,52,-35,4,-35],paper);hatch(4,-110,40,80);poly([-4,-87,-42,-35,-4,-35],paper);poly([-65,-28,63,-28,40,-2,-45,-2],blue);line(-57,-20,53,-20,paper,3);poly([0,-120,28,-111,0,-105],red)}
 else if(id=='lamp'){box(-3,-90,6,90,blue);box(-12,-113,24,28,gold);poly([-16,-111,0,-128,16,-111],blue);line(0,-110,0,-86)}
 else if(id=='flowers'){for(let i=0;i<20;i++){let x=r()*44-22,y=-r()*26;line(x,0,x+r()*6-3,y,'#506336',2);if(i%3==0)oval(x,y,3,3,i%2?paper:gold,1)}}
 else if(id=='shelf'){box(-46,-118,92,118,wood);for(let j=0;j<4;j++){for(let i=0;i<9;i++)box(i*9-40,-29*j-25,8,21,[blue,red,paper,'#779448'][i%4]);box(-45,-29*j-5,90,5,wood)}}
 else if(id=='bell'){oval(0,-49,7,9,gold,2);oval(0,-7,7,7,ink);poly([-25,-9,-18,-19,-13,-43,12,-43,18,-19,25,-9],gold,2);hatch(-26,-46,42,37);line(-20,-15,20,-15)}
 else {box(-32,-46,64,46,'#db9955',2);hatch(-32,-46,64,46);for(let i=1;i<4;i++)line(-32,-i*11,32,-i*11,'#753f26');poly([-32,-46,-24,-58,26,-58,32,-46],paper);if(id!='open'){line(-20,-54,-20,0,red,5);line(-31,-47,30,-47,red,4);poly([-9,-34,5,-27,23,-38,14,-23,23,-14,8,-20,-7,-13,0,-25],blue,1)}else oval(0,-51,26,6,ink)}
}
let sprites={}
function draw(id,x,y,s){if(!sprites[id]){let b=document.createElement('canvas');b.width=400;b.height=700;a=b.getContext('2d');a.scale(2,2);a.translate(100,320);if(id.startsWith('item:')){a.translate(0,-6);item(id.slice(5))}else prop(id);sprites[id]=b;a=g}g.drawImage(sprites[id],x-100*s,y-320*s,200*s,350*s)}
function extraProp(id){
  const sea='#236772',sky='#a2d4d7',shadow='#643d33',copper='#d79350',brass='#f2bd5e',
        cream='#fff4d8',sage='#8a9548',glow='#fff4a8',scarlet='#cf3637',iron='#78888c'
  const TAU=Math.PI*2, fills=[red,cream,red,cream,red,cream,red]
  const move=(x,y,k,fn,angle=0)=>{a.save();a.translate(x,y);a.rotate(angle);a.scale(k,k);fn();a.restore()}
  const pen=(x,y,u,v,c=ink,w=1)=>line(x,y,u,v,c,w)
  const grain=(x,y,w,h,step=5)=>{
    a.save();a.clip()
    for(let i=-h;i<w;i+=step){pen(x+i,y+h,x+i+h*.82,y,'#2c24394c',.85)}
    a.restore()
  }
  const dot=(x,y,c=brass,r=1.6)=>oval(x,y,r,r,c,.8)
  const beam=(x,y,w,h,b=copper)=>{
    box(x,y,w,h,b,1.8);grain(x,y+h*.54,w,h*.46,4)
    if(w>h){pen(x+2,y+2,x+w-2,y+2,'#ffdea777');if(w>18){dot(x+4,y+h/2);dot(x+w-4,y+h/2)}}
    else pen(x+2,y+2,x+2,y+h-2,'#ffdea777')
  }
  const rim=(x,y,r,b,inside)=>{oval(x,y,r,r,b,2);oval(x,y,r-4,r-4,inside,1.3)}
  const pill=(x,y,w,h,c,t=3,s=1.6)=>{a.beginPath();a.roundRect(x,y,w,h,t);paint(c,s)}
  function waveFlag(x,y,scale=1){move(x,y,scale,()=>{
    poly([0,0,13,-2,31,2,43,0,43,26,32,28,12,24,0,26],scarlet,1.8)
    poly([0,11,13,9,32,13,43,11,43,15,32,17,13,13,0,15],cream,0)
    poly([12,-1,16,-.5,16,24,12,23],cream,0)
  })}
  function lifeRing(x,y,r=12){
    rim(x,y,r,cream,sea)
    for(let i=0;i<4;i++)move(x,y,1,()=>{a.beginPath();a.arc(0,0,r-2,-.33,.33);stroke(4,scarlet)},i*TAU/4)
  }
  function ropeWheel(x,y,k=1){move(x,y,k,()=>{
    rim(0,0,17,brass,shadow)
    for(let i of [12,8])oval(0,0,i,i,'#e9b46b',1.2)
    oval(0,0,4,4,shadow,1)
    for(let i=0;i<18;i++)move(0,0,1,()=>pen(-1,13,1.5,16,wood,1.1),i*TAU/18)
    pen(8,13,16,21,ink,4);pen(8,13,16,21,brass,2.4)
  })}
  function satchel(x,y,c,size=1,angle=0){move(x,y,size,()=>{
    pill(-7,-32,14,9,wood,3);box(-4,-29,8,6,shadow,.8)
    pill(-21,-25,42,25,c,4,1.9);grain(-21,-8,42,9,4)
    pen(-18,-22,17,-22,'#fff2bb99',1.2)
    for(const i of [-14,10]){box(i,-24,4,23,brass,1);box(i-1,-14,6,5,copper,1)}
    box(-3,-17,6,5,brass,1);dot(0,-15,ink,.5)
    poly([3,-7,7,-10,11,-4,6,-2],paper,.7)
  },angle)}
  function taskTable(){
    box(-44,-36,88,17,shadow);for(const x of [-43,33])beam(x,-36,10,35,wood)
    beam(-53,-42,106,13);poly([-53,-42,-40,-60,40,-60,53,-42],copper,2)
    for(let j=0;j<2;j++)pen(-44-j*4,-54+6*j,43+j*4,-54+6*j,shadow,.8)
    pen(-51,-42,51,-42,brass,1)
  }
  function awning(w,y){
    for(let i=0;i<7;i++){
      let left=-w/2+i*w/7,right=left+w/7
      poly([left*.83,y-23,right*.83,y-23,right,y,left,y],fills[i],1.2)
      a.beginPath();a.moveTo(left,y);a.lineTo(right,y);a.lineTo(right,y+4);a.quadraticCurveTo((left+right)*.5,y+15,left,y+4);a.closePath();paint(fills[i],1.3)
    }
  }
  function buildingFrame(){
    for(const x of [-54,44])beam(x,-116,10,115,wood)
    box(-49,-116,98,94,shadow,1.7)
    for(let x=-46;x<46;x+=12)pen(x,-115,x,-22,'#4e3028',1.2)
    beam(-59,-119,118,10,copper);beam(-57,-23,114,10,wood)
  }
  function boatSail(){
    poly([-3,-70,-3,-30,-44,-30],cream,1.5);grain(-40,-63,40,34,4)
    a.beginPath();a.moveTo(3,-91);a.quadraticCurveTo(39,-67,45,-30);a.lineTo(3,-32);a.closePath();paint(paper,1.6)
    grain(4,-91,21,60,4);pen(8,-79,32,-36,copper,.7)
  }
  function waves(w){
    for(let i=0;i<13;i++){
      let x=-w+i*w/7,y=-2-(i*7%5)
      pen(x,y,x+w/10,y,sky,1.8)
    }
  }
  a.save()
  switch(id){
    case 'directory':
      buildingFrame()
      poly([-65,-115,0,-139,65,-115],sea,2);grain(-62,-139,124,24,4)
      dot(0,-126,gold,5)
      for(let j=0;j<4;j++)move(j%2?23:-23,j<2?-87:-45,1,()=>{
        pill(-20,-19,40,38,paper,1);dot(0,-16,red,1.7)
        let col=[blue,wood,sea,red][j]
        poly([-13,10,-11,5,0,0,11,5,13,10],col,1)
        oval(0,-3,8.5,8.5,'#e7af75',1.3)
        dot(-3,-4,ink,.8);dot(3,-4,ink,.8)
        if(j!=1){pill(-9,-12,18,6,j==2?cream:col,1);pen(-10,-7,10,-7,ink,2)}
        if(j==1){for(let i of [-4,4])oval(i,-4,3,3,'#cef1ea',1);pen(-1,-4,1,-4)}
        if(j==3){box(-8,2,16,9,cream,1);pen(-8,2,0,8);pen(8,2,0,8)}
        pen(-13,15,8,15,wood,1)
      },j%2?.035:-.035)
      break
    case 'basket':
      for(let x of [-45,40])beam(x,-116,6,110,wood)
      awning(117,-100);taskTable()
      for(let j=0;j<3;j++)move(-33+j*33,-41,1,()=>{
        for(let i=0;i<=j;i++){
          let x=(i-j/2)*10,y=-18-(i==1&&j==2?3:0)
          oval(x,y,6,6,scarlet,1.3);pen(x-2,y-2,x-1,y-4,paper,1.5);pen(x,y-5,x+1,y-11,shadow,1.4)
          oval(x+3,y-9,3,1.3,sage,.6)
        }
        poly([-16,-17,16,-17,12,0,-12,0],brass,1.6);grain(-17,-18,35,19,4)
        for(let i=1;i<=3;i++)pen(-15+i,-16+i*4,15-i,-16+i*4,wood)
        pill(-17,-18,34,4,wood,1,1)
      })
      break
    case 'dial':
      pill(-35,-12,70,12,sea,4,2);box(-12,-34,24,23,wood)
      rim(0,-53,34,copper,brass);oval(0,-53,25,25,cream,1.5)
      for(let j=-7;j<=7;j++)move(0,-53,1,()=>pen(0,-22,0,j%2?-18:-16,ink,1.5),j*.31)
      poly([-2,-50,13,-69,2,-49],red,1);dot(0,-53,brass,4)
      for(let x of [-39,39]){pen(x,-57,x,-15,ink,3);dot(x,-60,gold,4)}
      box(-20,-23,40,8,sea);pen(-22,-7,22,-7,brass,1.6)
      break
    case 'racks':
      buildingFrame();beam(-55,-71,110,7)
      satchel(-24,-72,'#b74938',.94)
      for(let j=0;j<2;j++){
        oval(23,-81-j*12,18,7.5,brass,1.5)
        for(let i=0;i<3;i++)pen(17+i*7,-84-j*12,13+i*7,-78-j*12,paper,2)
      }
      move(-24,-23,.37,()=>{pen(0,0,0,-97,ink,5);boatSail();poly([-54,-23,58,-23,36,-4,-34,-4],blue,3)})
      ropeWheel(24,-44,.96)
      break
    case 'stamp':
      taskTable()
      move(-12,-51,1,()=>{box(-22,-9,45,20,paper);for(let i=0;i<3;i++)pen(-17,-5+i*5,4,-5+i*5,blue,1)
        oval(13,3,6,5,scarlet,1);dot(13,3,brass,1.5)},-.08)
      pill(12,-54,28,9,red,2)
      box(14,-59,24,7,brass);box(22,-72,8,13,wood)
      oval(26,-73,8,7,red,1.5);pen(22,-75,25,-77,paper,1.7)
      break
    case 'coils':
      pen(39,-29,68,-56,ink,7);pen(39,-29,68,-56,copper,4)
      for(let i=-1;i<=1;i++)ropeWheel(i*33,-49-(i==0?11:0),.99)
      beam(-53,-44,106,22);beam(-56,-46,112,5,wood)
      for(let x of [-35,35]){
        rim(x,-17,16,shadow,paper)
        for(let i=0;i<4;i++)move(x,-17,1,()=>pen(0,-11,0,11,wood,2),i*TAU/8)
        dot(x,-17,brass,4)
      }
      break
    case 'bench':
      taskTable()
      move(9,-51,1,()=>{pill(-26,-3,49,6,brass);poly([15,-13,28,-13,28,-7,25,-5,25,5,31,12,22,10,15,3],iron,1.7);pen(17,-10,25,-10,cream)},-.26)
      box(-44,-42,16,16,blue);pen(-36,-41,-36,-13,ink,3);dot(-36,-14,brass,2)
      for(let j=0;j<2;j++)move(-14+j*15,-11,1,()=>{pen(-7,0,9,0,ink,3.8);pen(-7,0,8,0,sky,1.5);pen(-7,-4,-7,4,ink,4);pen(-7,-3,-7,3,sky,1.4)},j?.3:-.19)
      break
    case 'tools':
      buildingFrame()
      for(let j=0;j<3;j++)for(let i=0;i<10;i++)dot(-39+i*9,-96+j*25,shadow,1.2)
      move(-25,-80,1,()=>{pill(-6,-18,12,61,copper,4,1.8);box(-17,-21,34,12,iron);grain(-17,-21,34,12);pen(-12,-18,15,-18,paper)},.24)
      move(19,-45,1,()=>{
        let edge=[-4,-58,7,-58,12,-2]
        for(let i=0;i<8;i++)edge.push(-10+i*.9,-i*7,-6+i*.9,-4-i*7)
        poly(edge,iron);grain(-6,-57,16,50)
        pill(-14,-4,29,17,brass);pill(-8,1,16,6,shadow)
      },.13)
      break
    case 'skiff':
      pen(0,-110,0,-10,ink,4);waveFlag(2,-110,.52);boatSail()
      pen(-67,-24,0,-94,shadow,1);pen(0,-102,65,-28,shadow,1)
      poly([-72,-31,-45,-26,39,-25,70,-34,45,-6,-51,-7],sea,2.2);grain(-68,-22,134,18,5)
      pen(-63,-24,-48,-21,cream,2);pen(-48,-21,42,-20,cream,2);pen(42,-20,60,-26,cream,2)
      ropeWheel(-29,-22,.49);lifeRing(19,-19,9);waves(68)
      break
    case 'tickets':
      box(-46,-118,92,116,sea,2);grain(-45,-119,23,117)
      awning(118,-121);pill(-42,-158,84,20,brass,6)
      for(let x of [-31,31])dot(x,-148,cream,2.4)
      a.fillStyle=ink;a.textAlign='center';a.font='bold 11px Georgia';a.fillText('BILLET',0,-144)
      box(-35,-98,70,46,shadow);box(-32,-95,64,40,sky)
      for(let i of [-31,-12,14])pen(i,-57,i+16,-93,'#fffddd99',4)
      pen(0,-96,0,-54,ink,2);beam(-53,-53,106,9)
      box(-33,-39,66,29,blue);lifeRing(0,-24,12)
      break
    case 'baggage':
      satchel(-22,-3,blue,1.11);satchel(23,-3,red,1.01)
      satchel(0,-31,brass,1.15,.08);satchel(-4,-60,sea,.95,-.1)
      break
    case 'journal':
      taskTable()
      poly([-39,-81,-3,-77,39,-86,43,-46,0,-39,-44,-45],red,2)
      poly([-37,-84,-12,-87,0,-81,14,-88,37,-87,40,-50,13,-51,0,-45,-12,-49,-41,-48],cream)
      pen(0,-81,0,-46,wood,2);for(let i=0;i<5;i++){pen(-33,-80+i*6,-7,-78+i*6,blue,1);pen(7,-78+i*6,31,-81+i*6,blue,1)}
      poly([8,-58,14,-58,12,-35,9,-38,6,-36],scarlet,1)
      break
    case 'arch':
      for(let j of [-1,1])move(60*j,0,1,()=>{
        beam(-9,-136,18,133,wood);beam(-14,-12,28,11,sea)
        pill(-12,-141,24,13,sea);dot(0,-145,gold,7)
        for(let y of [-37,-90])box(-10,y,20,7,iron)
        pen(0,-89,-36*j,-129,ink,9);pen(0,-89,-36*j,-129,copper,6)
      })
      beam(-73,-138,146,14)
      poly([-81,-136,-55,-159,57,-159,81,-136],red,2);grain(-79,-159,154,22)
      rim(0,-134,19,brass,sea);dot(0,-143,cream,3);pen(0,-140,0,-123,cream,3)
      pen(-6,-137,6,-137,cream,2)
      a.beginPath();a.arc(0,-135,12,.45,Math.PI-.45);stroke(2.5,cream)
      break
    case 'flags':
      beam(-3,-148,6,144,wood);dot(0,-150,brass,5);box(-10,-9,20,8,sea)
      waveFlag(4,-143,1.15)
      for(let i=0;i<5;i++){
        let x=2+i*14,y=-96+6*Math.sin(i*.65),z=-96+6*Math.sin((i+1)*.65)
        poly([x,y,x+14,z,x+9,y+19],[red,brass,sea,cream,scarlet][i],1.1)
      }
      break
    case 'ferry':
      pen(-55,-103,-55,-35,ink,3);waveFlag(-53,-103,.76)
      pen(36,-128,36,-30,ink,3);dot(36,-128,brass,3)
      pen(36,-122,80,-44,shadow,1);pen(-56,-99,36,-117,shadow,1)
      for(let j=0;j<5;j++)poly([-43+j*14,-101-j*2.7,-32+j*14,-104-j*2.7,-39+j*14,-91-j*2.7],j%2?brass:red,.9)
      box(-16,-107,17,40,red,1.9);box(-18,-109,21,7,ink,1);box(-15,-96,15,7,cream,.8)
      box(4,-85,41,21,cream);beam(0,-88,50,5,sea)
      for(let j=0;j<3;j++)box(9+j*12,-80,8,11,blue,1)
      box(-54,-61,112,25,cream);beam(-59,-67,120,6,red)
      for(let j=0;j<8;j++){box(-49+j*13,-56,9,12,sea,1);pen(-46+j*13,-49,-43+j*13,-54,sky,1.5)}
      for(let j of [-73,67]){pen(j,-57,j,-34,ink,2);pen(j,-57,j<0?-54:58,-57)}
      poly([-86,-41,-47,-37,55,-38,86,-49,55,-6,-58,-7],blue,2.5)
      grain(-78,-25,150,18);pen(-74,-33,55,-32,cream,2);pen(55,-32,76,-40,cream,2)
      for(let j=-2;j<3;j++)dot(j*13,-21,glow,3)
      for(let j of [-48,48])lifeRing(j,-31,10)
      pen(-59,-9,55,-8,red,3);waves(86)
      break
    default:a.restore();return false
  }
  a.restore()
  return true
}
function landscape(){
 seed=91+room
 const scene=(x,z,id,s=1)=>add(x,z,id,'','','',140,s)
 if(room===1){
  for(let i=0;i<8;i++){
   scene(-5.4,1+i*3.6,['tools','shelf','kegs','bench'][i%4],1.28)
   scene(5.35,1+i*3.6,['bench','kegs','open','shelf'][i%4],1.3)
   scene(i%2?-6.65:6.65,2.4+i*3.6,'kegs',1.25)
  }
  scene(-6.3,25.9,'tools',1.8);scene(5,25.9,'shelf',1.7)
  return
 }
 for(let i=0;i<8;i++){
  const z=room===2&&i===7?25:-2+i*4
  if(!room){
   scene(-6.42,z,['linden','quay2','quay0','cherry','quay1','quay3','linden','quay2'][i],1.5)
   scene(-10.2,z+2,['quay1','linden','quay3','cherry'][i%4],1.8)
   scene(-4.75,z+.8,i%2?'tuft':'kegs',.87)
   for(let j=0;j<7;j++)scene(-4-r()*1.8,z+r()*4,'tuft',.5+r()*.65)
  }else{
   scene(-8-r()*3,z+2,i%3?'skiff':'boat',1.25)
   if(i%2)scene(-3.92,z,'lamp')
   else scene(-3.8,z,'bollard')
  }
  scene(3.88,z,i%2?'lamp':'bollard',1.06)
  if(i%3===0)scene(9+r()*2,z+1,'boat',1.28)
  if(i%3===2)scene(13+r()*3,z-1,'skiff',1.3)
 }
 if(!room)for(let i=0;i<30;i++)scene(-13-r()*15,i*1.35-2,i%4?'linden':'quay0',1.8)
 scene(7.5,31,'beacon',1.65);scene(3.86,16,'flags');scene(-3.86,13,'flags')
 if(!room){
  for(let i=0;i<6;i++){
   scene(-5.3,30+4*i,i%2?'quay3':'linden',1.65)
   scene(-9,33+4*i,i%2?'cherry':'quay2',1.65)
   scene(3.88,30+4*i,i%2?'bollard':'lamp',1.05)
  }
  scene(7.6,6,'skiff',1.55);scene(-4.7,20,'arch');scene(-4.43,8,'basket')}
 else{scene(7.5,14,'ferry',2.45);scene(6.7,5,'skiff');scene(-3.4,20,'kegs');scene(-6,29,'boat',1.48)}
}
function coastSprite(id){
 const teal='#226067',dark='#254951',slate='#346e76',butter='#ffda78',ivory='#fff3d4'
 if(id==='linden'||id==='cherry'||id==='tuft'){
  const bloom=id==='cherry',low=id==='tuft'
  const leaves=bloom?['#a14c51','#d96566','#f18b77','#f8aa85','#ffcb9c','#ffead1']:['#20544c','#2e7053','#5b904f','#8ab257','#b5cc64','#e1df77']
  if(!low){
   poly([-16,0,-8,-14,-6,-51,-25,-72,-23,-76,-4,-59,4,-94,8,-60,32,-85,35,-80,9,-45,10,-11,19,0],wood)
   line(0,-5,2,-44,'#e5a667',3);line(-5,-11,-4,-45,'#834237',3)
  }
  for(const [x,y,b] of low?[[0,-11,15],[-21,-9,10],[14,-7,11]]:[[-33,-86,32],[31,-81,35],[-9,-90,42],[20,-119,34],[-20,-130,37]]){
   oval(x,y,b,b*.85,leaves[0])
   for(let i=0;i<110;i++){
    let u=r()*6.28,d=Math.sqrt(r()),v=C(u)*d,w=S(u)*d,rad=b*(.13+r()*.16)
    oval(x+v*b,y+w*b*.82,rad,rad*.86,leaves[Math.max(0,Math.min(5,Math.round((1-w+v*.45)*1.95+r()-.5)))])
   }
   for(let i=0;i<40;i++){
    let q=x+(r()-.47)*b*2,h=y+(r()-.65)*b*1.5
    line(q,h,q+3,h-2,leaves[i%3?5:1]+'aa',1.5)
    if(low&&i%5===0)oval(q,h,2.7,2.6,[ivory,'#ffb347','#eb8063'][i%3])
   }
  }
  return true
 }
 if(id.startsWith('quay')){
  const n=+id.slice(-1),wall=['#f8cf78','#66a19d','#edac81',ivory][n],roof=[red,dark,'#b64433','#c95340'][n]
  const h=[100,126,116,94][n]
  box(-66,-h,132,h,wall,2)
  box(-67,-10,134,10,teal);box(-65,-h,14,h-10,'#77342a33',0)
  for(let i=0;i<8;i++)box(-65,-h+12*i,11,7,ivory,.45)
  box(-49,-h-58,17,50,'#bf644b');box(-52,-h-60,23,7,roof)
  poly([-77,-h,-45,-h-48,53,-h-48,76,-h],roof,2)
  for(let j=0;j<5;j++){
   let l=-45-6*j,v=-h-47+j*9
   line(l,v,52+j*4,v,'#37293488')
   for(let i=l+5;i<49+j*4;i+=9)line(i,v,i-2,v+7,'#fff2c43b',.9)
  }
  box(-73,-h,146,7,ivory);box(-64,-h+7,130,6,'#6a28274a',0)
  function pane(x,y){
   box(x-12,y,24,28,ivory,1);box(x-10,y+2,20,24,slate,.8)
   line(x+3,y+3,x-8,y+18,'#b3e1cf99',3)
   line(x,y,x,y+26,ivory,2);line(x-10,y+14,x+10,y+14,ivory,2)
   box(x-15,y+27,30,4,wood)
  }
  if(n%2===0){
   box(-23,-h-31,46,30,wall)
   poly([-30,-h-29,0,-h-55,31,-h-29],roof)
   pane(0,-h-31)
  }else{for(let x of [-34,34])pane(x,-h+17)}
  for(let x of [-43,43]){
   pane(x,-56)
   box(x-13,-25,26,8,wood)
   for(let j=0;j<17;j++)oval(x+r()*24-12,-26-r()*6,3,3,[teal,'#658343','#ffd65a','#e0553f'][j%4])
  }
  box(-19,-56,38,56,ivory);box(-15,-53,30,53,teal)
  box(-12,-47,24,17,'#ffdd8f')
  line(0,-47,0,-30,ivory,2);oval(10,-19,2,2,butter)
  box(-22,-4,44,5,'#bc9d79')
  if(n%2===0){
   for(let j=0;j<9;j++){
    let x=-54+j*12,c=j%2?ivory:roof
    poly([x,-h+16,x+12,-h+16,x+12,-h+30,x,-h+30],c,.8)
    oval(x+6,-h+30,6,6,c,.7)
   }
  }else{box(-22,-77,44,15,dark);for(let x of [-14,-7,0,7,14])oval(x,-70,2,2,butter)}
  return true
 }
 if(id==='lamp'||id==='bollard'){
  let lamp=id==='lamp',b=lamp?7:13
  box(-b,-34,b*2,36,dark);oval(0,-34,b,4,slate,1.3);oval(0,0,b+4,4,dark,1.3)
  for(let y of [-27,-22,-9])line(-b,y,b,y,butter,2)
  if(lamp){
   box(-3,-111,6,82,teal);oval(0,-102,11,4,dark,1)
   poly([-14,-132,14,-132,9,-104,-9,-104],'#ffc452')
   oval(0,-117,6,10,'#fff695');poly([-17,-132,0,-150,17,-132],teal)
   oval(0,-150,3,3,butter,1);line(0,-131,0,-104,dark,1.8)
   let haze=a.createRadialGradient(0,-117,6,0,-117,38)
   haze.addColorStop(0,'#ffdb6e66');haze.addColorStop(1,'#ffdb6e00');oval(0,-117,39,39,haze)
  }
  return true
 }
 if(id==='kegs'){
  for(let x of [-22,22,0]){
   let y=x?0:-49
   poly([x-17,y,x-21,y-20,x-17,y-49,x+17,y-49,x+21,y-20,x+17,y],wood)
   oval(x,y-48,17,5,'#de9d67',1)
   for(let u=-13;u<16;u+=6)line(x+u,y-42,x+u,y-2,'#76372d',1)
   for(let v of [-10,-35])box(x-19,y+v,38,5,dark,1)
   if(x===0)for(let u of [-12,0,12])oval(x+u,y-49,6,6,'#ed7445',1)
  }
  return true
 }
 return false
}
function person(col,back,f,id){
 const k=S(f),player=!id,beard=id&&col===wood,jo=id&&col===red,freja=id&&col===blue,
  hair=freja?'#e7ab58':beard?'#7b422c':'#583333',skin='#ffca94',edge='#341f2a'
 a.save()
 for(let i of [-1,1]){
  let x=i*6+i*k*3,y=-4-Math.max(0,i*k)*6
  line(i*6,-23,x,y,edge,8);line(i*6,-20,x,y-3,'#334d58',5)
  a.beginPath();a.roundRect(x-5,y-4,10,7,2);paint('#904528',1.5);line(x-3,y-2,x+2,y-2,'#d38440',1.3)
 }
 a.translate(0,-Math.abs(k)*2.1)
 if(!back&&(jo||freja)){for(let i of [-1,1]){oval(i*14,-42,7,13,hair,1.6);oval(i*16,-34,5,6,hair,1.2)}}
 poly([-11,-40,11,-40,17,-15,0,-12,-17,-15],col,2)
 poly([-11,-39,-7,-37,-11,-18,12,-16,0,-13,-16,-15],'#8c372b66',0)
 line(-9,-16,13,-16,'#ffe9b680',1.7)
 for(let i of [-1,1]){
  let u=i*(16-k*3),y=-23-i*k*5
  line(i*10,-34,u,y,ink,10);line(i*10,-34,u,y,col,7);oval(u,y+2,3.8,4,skin,1.2)
  line(u-2,y-4,u+2,y-4,paper,1.5)
 }
 if(back){
  a.beginPath();a.roundRect(-11,-37,22,21,5);paint('#a8582c',1.8)
  a.beginPath();a.roundRect(-12,-37,24,11,3);paint('#d37b35',1.6)
  line(-7,-29,-7,-19,'#67352b',3);line(7,-29,7,-19,'#67352b',3)
  box(-2.5,-29,5,6,'#ffe48a',1)
  line(-13,-32,13,-32,paper,4);oval(13,-32,2.5,2.5,wood,1)
 }else{
  if(beard)poly([-8,-34,8,-34,12,-15,-12,-15],'#724130')
  line(-10,-36,10,-18,ink,5);line(-10,-36,10,-18,'#d08447',3)
  box(6,-25,11,9,wood,1);oval(11,-21,1.5,1.5,gold)
 }
 if(player){
  line(20,-54,23,-4,edge,3);oval(20,-55,3.2,3.2,gold,1)
  let lift=2.7*S(t*4)
  poly([-9,-41,-30,-35+lift,-25,-32+lift,-27,-29+lift,-6,-36],red,1.3)
  line(-12,-38,12,-38,'#9b3429',6);line(-12,-39,12,-39,red,4)
 }
 oval(0,-53,18,16.5,hair,1.8)
 if(!back){
  for(let i of [-1,1])oval(i*16,-50,3,4,skin,1)
  oval(0,-51,15.7,14,skin,1)
  for(let i of [-1,1]){
   oval(i*10,-46,3.5,1.9,'#ed9276')
   oval(i*7,-50,2.1,3.2,edge);oval(i*7+.55,-51,.85,.85,'#fff4d8')
   line(i*5,-55,i*9,-55.7,hair,1.3)
  }
  if(beard){poly([-15,-49,-8,-43,0,-45,8,-43,15,-49,12,-38,2,-33,-10,-37],hair,1);line(-2,-41,2,-41,paper)}
  else{a.beginPath();a.arc(0,-46,3,.65,2.5);stroke(1.3,edge)}
  for(let i of [-1,1])oval(i*13,-59,4.5,6,hair)
 }else for(let i of [-12,0,11])line(i,-56,i+1,-44,'#894535',1.5)
 if(player){
  oval(0,-63,19,14.5,col,2);oval(0,-60,19,5,'#954324',1.5)
  oval(0,-58,24,4.5,col,1.8)
  line(-11,-72,-4,-74,'#fff4aa',2);line(5,-72,9,-70,'#fff4aa',2)
  oval(12,-61,3,3,paper,1)
 }else{
  oval(0,-65,18,11,col,1.8)
  for(let x of [-10,-5,0,5,10])line(x*.83,-73,x,-64,'#36243a55',1)
  a.beginPath();a.roundRect(-20,-65,40,8,4);paint(col,1.6)
  line(-14,-63,12,-63,'#fff0bb66',1.4);oval(11,-61,2.6,2.6,gold,1)
 }
 a.restore()
}
let coastSky=null
function coastGradient(top,bottom,...cs){
 const c=a.createLinearGradient(0,top,0,bottom)
 cs.forEach((v,i)=>c.addColorStop(i/(cs.length-1),v))
 return c
}
function paintCoastSky(){
 const b=document.createElement('canvas'),s=Math.min(dpr,1.5),w=W+120,h=Y*.245,late=room===2
 b.width=w*s;b.height=h*s;a=b.getContext('2d');a.scale(s,s);seed=182
 const sun=w*.77,deck=h*.93
 box(0,0,w,h,coastGradient(0,h,...(late?['#705a8c','#db7c87','#ffb47c','#ffdf94']:['#63b4cc','#88d3d9','#c9eee1','#fff0c1'])),0)
 let halo=a.createRadialGradient(sun,h*.46,9,sun,h*.46,180)
 halo.addColorStop(0,'#ffec9baf');halo.addColorStop(1,'#ffdf7900')
 oval(sun,h*.46,180,180,halo);oval(sun,h*.46,32,32,'#fff6bd')
 for(let i=0;i<w/75;i++){
  const x=r()*w,y=h*(.12+r()*.58),sz=r()*.9+.55
  for(let j=0;j<20;j++){
   let u=r()*134-67,q=r()*(60-Math.abs(u))*.6
   oval(x+u*sz,y-q*sz,(13+r()*18)*sz,(6+q*.5)*sz,late?'#ffd49488':'#fff7ddaa')
  }
  for(let j=0;j<8;j++)oval(x+(r()-.5)*95,y-r()*6,30,4,late?'#fdafa398':'#fff3d4aa')
 }
 for(let i=0;i<2;i++){
  a.beginPath();a.moveTo(0,h)
  for(let x=0;x<w+10;x+=5)a.lineTo(x,deck-26+i*13+11*S(x/111+i*2)+7*S(x/54)+r()*3)
  a.lineTo(w,h);paint(late?['#b27884','#855f79'][i]:['#8db6a4','#659c8e'][i])
 }
 for(let x=0;x<w;){
  const u=12+r()*24,y=deck-r()*19-12
  const c=late?['#ba7271','#e59270','#b7786b','#976876']:['#f5d795','#c99570','#e6e2ba','#a2c2aa']
  box(x,y,u,deck-y,c[Math.floor(r()*4)],0)
  poly([x-2,y,x+u*.48,y-u*r()*.7-4,x+u+2,y],late?'#754d5c':'#a16459',0)
  for(let j=x+3;j<x+u-2;j+=7)for(let k=y+3;k<deck-3;k+=9)box(j,k,3,5,late?'#ffd497':'#5f8279',0)
  x+=u+2
 }
 for(let i=0;i<3;i++){
  let x=w*(.16+i*.35),y=deck-[51,32,43][i]
  box(x-8,y,16,51,late?'#ac6b65':'#f9d999',0)
  poly([x-11,y,x,y-[37,17,26][i],x+11,y],late?'#734a5a':'#396b6e',0)
  oval(x,y+9,5,5,'#fff1c5')
  line(x,y+9,x+2,y+7,blue);line(x,y+9,x-3,y+8,blue)
 }
 box(0,deck-1,w,18,late?'#85556b':'#699698',0)
 a=g;coastSky={b,w,h,room,s}
}
function floor(){
 const indoor=room===1,late=room===2,edge=Y*.227
 if(!indoor){
  if(!coastSky||coastSky.w!==W+120||coastSky.h!==Y*.245||coastSky.room!==room||coastSky.s!==Math.min(dpr,1.5))paintCoastSky()
  g.drawImage(coastSky.b,-60-p.x*9,0,coastSky.w,coastSky.h)
  box(0,edge,W,Y,coastGradient(edge,Y,...(late?['#aa7981','#446384','#254964']:['#68baba','#258f99','#1d6378'])),0)
  if(!late){
   let [x,y]=proj(-3.45,p.z-3.85)
   poly([0,edge,proj(-3.45,p.z+55)[0],edge,x,y,0,y],coastGradient(edge,Y,'#b3c374','#81ac52','#588548'),0)
  }
  seed=160
  for(let j=0;j<565;j++){
   let v=r()**2,x=r()*W+6*S(t+v*5),y=edge+v*(Y-edge),k=.27+v*1.6
   if(!late&&x<W/2)continue
   const warm=Math.abs(x-W*.77+p.x*9)<30+r()*65+v*54
   line(x,y,x+(7+r()*40)*k,y,warm?'#ffeb9e9c':j%3?'#fbffd56b':'#0c404955',(.9+S(j+t*2)*.6)*k+.4)
  }
  for(let o of objs){
   if(!['ferry','boat','skiff','beacon'].includes(o.id)||o.z<p.z-3.8)continue
   const [x,y,f]=proj(o.x,o.z),size=f*o.scale
   for(let j=0;j<7;j++){
    let u=x+S(t*2+j)*6*size,v=y+(j*6+5)*size,d=(57-j*6)*size
    line(u-d,v,u+d,v,j%2?'#153b5247':'#ffc6984a',2.5*size)
   }
  }
  for(let i=0;i<7;i++){
   let x=(i*144+t*19)%(W+70)-35,y=Y*.11+S(t+i)*10+i*7
   for(let j of [-1,1]){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+j*4,y-5,x+j*9,y+3*S(t*4+i));stroke(1.7,'#32515e')}
  }
 }else{
  box(0,0,W,Y,coastGradient(0,Y,'#342335','#9b5b40','#dda055'),0)
  const v=145,shift=-p.x*18
  for(let i=-1;i<W/v+1;i++){
   let x=shift+v*i,y=Y*.072
   box(x,y-48,11,Y*.5,'#4e302d')
   box(x+17,y,111,Y*.19,'#713a30',2)
   box(x+23,y+5,99,Y*.174,coastGradient(0,Y*.25,'#92c4c6','#ffe8a4'),1)
   for(let j=0;j<3;j++)line(x+37+j*28,y+12,x+24+j*28,y+41,'#fff4c977',7)
   for(let j=1;j<3;j++){line(x+23+j*33,y,x+23+j*33,y+Y*.18,'#704233',5);line(x+22,y+Y*.06*j,x+124,y+Y*.06*j,'#704233',6)}
   box(x+11,y+Y*.183,125,11,'#974d34')
   poly([x+20,y+Y*.193,x+122,y+Y*.193,x-6,Y*.72,x-255,Y*.72],'#ffda6f19',0)
  }
  box(0,0,W,Y*.04,'#4c2c2b')
 }
 function tile(x,z,w,d,c,b){
  const [l,h]=proj(x,z),[u,v,f]=proj(x,z+d)
  poly([l,h,proj(x+w,z)[0],h,u+w*76*f,v,u,v],c,0)
  if(b)stroke(.74,b)
 }
 const nearest=Math.floor((p.z-3.85)/.67),last=late?37:Math.floor((indoor?p.z+31:p.z+54)/.67)
 for(let j=last;j>=nearest;j--){
  seed=j+77
  let z=j*.67
  if(!room){
   tile(-3.65,z,7.23,.68,'#b49779')
   for(let i=0;i<7;i++){
    let left=-3.43+(j%2?.16:0)+i*.96
    tile(left,z,.96,.668,['#e7c696','#f0d7b1','#eacfa4','#ebc999'][Math.floor(r()*4)],'#9063446b')
    if(z<p.z+15){
     tile(left+.01,z+.61,.93,.046,'#fff2c58a')
     if(i!==3)tile(left+.2+S(j+i*2)*.15,z+.35+C(j+2*i)*.12,.24,.025,'#9b69474a')
    }
   }
   for(let x of [-3.75,3.38])tile(x,z,.4,.67,j%2?'#aa7853':'#bf8659','#64382f')
  }else if(late){
   tile(-3.72,z,7.45,.678,j%3?'#ca885a':'#d69d64','#673d2f')
   for(let x of [-3.5,3.35])tile(x,z+.24,.07,.07,ink)
   for(let x of [-4.16,3.69])tile(x,z,.46,.68,wood,'#59352d')
   if(z<p.z+15)for(let k=0;k<8;k++)tile(r()*6-3.5,z+r()*.62,.4+r()*.6,.023,k%2?'#f8bc74':'#6d332648')
  }else{
   tile(-90,z,180,.68,j%2?'#c08c5b':'#ce995f','#714239')
   for(let i=-5;i<5;i++){
    let left=3*i+(j%2)*1.5
    tile(left,z,3,.67,['#c68b51','#d1a26d','#d5a779'][Math.floor(r()*3)],'#54342c88')
    tile(left+.06,z+.56,2.88,.035,'#ffdc9b70')
   }
  }
 }
 if(!indoor){
  for(let x of late?[-4.12,3.77]:[3.77])tile(x,p.z-3.85,.37,late?29.31-p.z:57.8,'#77452f','#523632')
 }else{
  for(let i=0;i<6;i++){
   let x=i*280-p.x*18
   poly([x,edge+24,x+75,edge+24,x-306,Y,x-590,Y],'#ffe7a729',0)
  }
  for(let j=0;j<65;j++)oval((j*79+t*8)%W,Y*.08+j*9%Y+S(j+t)*6,1.3,1.3,'#fff7b799')
 }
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
  if(x<-100*s||x>W+100*s)continue
  g.save()
  if(o.z<p.z-.1&&Math.abs(o.x-p.x)<.84)g.globalAlpha=.26
  if(['ferry','boat','skiff'].includes(o.id)&&room!=1)y+=2.2*S(t*1.6+o.z)
  let on=targets.includes(o)
  if(o.role==='chest')o.id=p.chests?.includes(room)?'treasure-open':'treasure'
  if(on){oval(x,y,(40+3*S(t*4))*s,11*s,'#ffdc62aa');stroke(1.7,'#fff3b1')}
  oval(x,y,28*s,7.5*s,'#34273940')
  if(['me','npc'].includes(o.id)){
   g.translate(x,y);g.scale(s,s);seed=21
   if(o.id=='me'){g.rotate(moving?.05*S(phase):0);g.scale(face,1);person(gold,dz>-.15,moving?phase:0,false)
    
   }else person([red,wood,blue,'#699050'][o.value],false,S(t*1.8)*.16,true)
  }else draw(o.id,x,y,s)
  g.restore()
  if(o.role&&y<Y*1.03&&x>=0&&x<W){
   let y0=y-o.height*s
   hits.push({o,x,y,y0,w:Math.max(22,39*s)})
   if((on||o===near&&o.z>=p.z&&focus.role!=='candidate'||o.role==='chest'&&distance(o)<6)&&y<Y*.81)labels.push({x,y:y0-(on?4+2*S(t*3):0),s:o.name,on,o})
  }
 }
 g.save();g.globalAlpha=.3;g.fillStyle=texture;g.fillRect(0,0,W,Y);g.restore()
 let used=[]
 for(let b of labels.sort((u,v)=>v.on-u.on)){
  if(!b.on&&used.some(c=>Math.abs(c.x-b.x)<110&&Math.abs(c.y-b.y)<37))continue
  if(b.on)while(used.some(c=>Math.abs(c.x-b.x)<90&&Math.abs(c.y-b.y)<33))b.y-=34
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