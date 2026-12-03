const cooling=`
<g class="mat-body">
 <path d="m190 170 125-70 160 90-125 70Z" fill="url(#mat235-metal)" stroke="url(#mat235-edge)"/>
 <path d="m190 170v18l160 90v-18Zm160 90 125-70v18l-125 70Z" fill="url(#mat235-side)" stroke="#99d8ef" stroke-opacity=".65"/>
 <g transform="matrix(1 .56 -1 .56 315 100)" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M20 20H140V38H20V56H140V74H20V92H140V108" stroke="#77c6e5" stroke-width="4" stroke-opacity=".36"/>
  <path class="mat-flow" pathLength="1" d="M20 20H140V38H20V56H140V74H20V92H140V108" stroke="url(#mat235-energy)" stroke-width="3"/>
 </g>
 <path d="m208 189-44 25m57-8-44 25" stroke="#669ebf" stroke-width="11"/>
 <path d="m208 186-44 25m57-8-44 25" stroke="#b5eaff" stroke-width="6"/>
 <ellipse cx="164" cy="212" rx="5" ry="7" fill="#142f52" stroke="#d2f4ff"/>
 <ellipse cx="177" cy="230" rx="5" ry="7" fill="#142f52" stroke="#d2f4ff"/>
 <g class="mat-cooling-cover"><path class="mat-outline" pathLength="1" d="m190 120 125-70 160 90-125 70Z" fill="url(#mat235-glass)" stroke="url(#mat235-edge)" stroke-width="1.2"/><path d="m207 120 108-60 143 80-108 60Z" fill="url(#mat235-grid)" stroke="#b4e5ff" stroke-opacity=".23"/></g>
 <path d="M190 120v50m125-120v50m160 40v50m-125 20v50" stroke="#8fbcd5" stroke-dasharray="3 7" stroke-opacity=".4"/>
 <path d="m283 287 39-23 40 23-39 23Z" fill="#f3b076" fill-opacity=".38" stroke="#ffcc9f" stroke-opacity=".7"/>
 <path class="mat-heat" d="M304 287q-8-13 0-25t0-25m19 59q-8-13 0-25t0-25m19 20q-8-13 0-25t0-25" fill="none" stroke="url(#mat235-heat)" stroke-width="1.5"/>
</g>`;
const thermal=`
<g class="mat-body">
 <path d="m130 265 175-100 190 108-175 100Z" fill="#406591" fill-opacity=".16" stroke="#8dbadf" stroke-opacity=".42"/>
 <path d="m158 264 147-84 160 91-146 84Z" fill="url(#mat235-grid)" stroke="#729fc8" stroke-opacity=".28"/>
 <path d="m259 261 60-34 62 35-60 35Z" fill="#e9a87b" fill-opacity=".65" stroke="#ffd5b4"/>
 <path d="m259 261v14l62 35v-13l60-35v14l-60 34" fill="url(#mat235-side)" stroke="#baceeb" stroke-opacity=".6"/>
 <path d="m185 288 32-19 25 14m159-27 31 18 25-14m-242 48 32-18m130 31 34-20" fill="none" stroke="#91c4e8" stroke-opacity=".45"/>
 <g class="mat-pad-layer">
  <path d="m213 212 105-60 110 63-105 60Z" fill="#85e6f1" fill-opacity=".45" stroke="#c5fbff" stroke-width="1.3"/>
  <path d="m213 212v19l110 63v-19l105-60v19l-105 60" fill="url(#mat235-glass)" stroke="#a0e7f1" stroke-opacity=".7"/>
  <path d="m228 213 90-51 95 54-90 51Z" fill="url(#mat235-grid)"/>
 </g>
 <g class="mat-spreader"><path class="mat-outline" pathLength="1" d="m173 153 146-83 150 85-147 83Z" fill="url(#mat235-metal)" stroke="url(#mat235-edge)" stroke-width="1.2"/>
 ${Array.from({length:9},(_,i)=>{const x=192+i*16,y=150+i*9;return `<path d="m${x} ${y} 112-64v-15l-112 64Z" fill="url(#mat235-glass)" stroke="#c4ebff" stroke-opacity=".45" stroke-width=".7"/>`;}).join('')}
 </g>
 <path class="mat-heat" d="M285 258v-30q-9-12 0-24v-33m34 101v-32q-9-12 0-24v-33m34 75v-30q-9-12 0-24v-33" stroke="url(#mat235-heat)" stroke-width="1.7" fill="none"/>
</g>`;
const emi=`
<g class="mat-body">
 <path d="m115 260 190-109 200 114-190 109Z" fill="#4a729d" fill-opacity=".14" stroke="#83b4d7" stroke-opacity=".4"/>
 <path d="m157 260 148-84 158 89-148 84Z" fill="url(#mat235-grid)"/>
 <path d="m272 253 49-28 52 30-49 28Z" fill="#83d7f1" fill-opacity=".45" stroke="#c2f3ff"/>
 <path d="m272 253v14l52 29v-13l49-28v14l-49 28" fill="url(#mat235-side)" stroke="#6ec5ed"/>
 <g fill="none" stroke="#80c0de" stroke-opacity=".6"><path d="m253 261-33 19-45-26m175 41 36 20 51-29M300 225v-15l-38-22m102 66 47-27 49 27"/><path class="mat-flow" pathLength="1" d="m175 254 45 26 33-19m97 34 36 20 51-29" stroke="#b0f4ff" stroke-width="1.4"/></g>
 <path d="m205 165 120-69 124 70-120 70Z" fill="url(#mat235-glass)" stroke="url(#mat235-edge)"/>
 <path d="m205 165v94l124 71v-94Zm124 71 120-70v94l-120 70Z" fill="url(#mat235-grid)" stroke="#a6d3f4" stroke-opacity=".65"/>
 <path d="m205 165v94l124 71v-94Zm124 71 120-70v94l-120 70Z" fill="url(#mat235-glass)" stroke="#9cd9f4" stroke-opacity=".38"/>
 <path class="mat-outline" pathLength="1" d="m205 165 120-69 124 70v94l-120 70-124-71v-94m124 71 120-70M325 96v94" fill="none" stroke="url(#mat235-edge)" stroke-width="1.2"/>
 <g class="mat-field-waves" fill="none" stroke="#b4a6ff" stroke-width="1.5"><path d="M62 145q-15 16 0 32t0 32 0 32"/><path d="M89 152q-15 16 0 32t0 32 0 32" opacity=".75"/><path d="M116 159q-15 16 0 32t0 32 0 32" opacity=".45"/></g>
 <path class="mat-shield-glint" d="m205 187 124 71 120-70" fill="none" stroke="#b8f8ff" stroke-width="2"/>
</g>`;
const film=`
<g class="mat-body">
 <path d="m151 266 186-107 166 95-186 107Z" fill="url(#mat235-metal)" stroke="url(#mat235-edge)"/>
 <path d="m151 266v9l166 95 186-107v-9L317 361Z" fill="url(#mat235-side)" stroke="#9ebde5" stroke-opacity=".6"/>
 <path d="m190 267 147-84 126 72-146 84Z" fill="url(#mat235-grid)" stroke="#b9ddf8" stroke-dasharray="4 5" stroke-opacity=".45"/>
 <path d="m250 270 83-47 65 37-82 47Z" fill="#132f50" stroke="#9bd8ef"/>
 <path d="m157 245 180-103 159 91-180 104Z" fill="#98c4f1" fill-opacity=".11" stroke="#b5dcff" stroke-dasharray="3 5" stroke-opacity=".65"/>
 <g class="mat-film-peel">
  <path class="mat-outline" pathLength="1" d="M164 219 326 126c33-19 42-64 76-64l105 61c-35-1-49 47-76 64l-117 67Z" fill="url(#mat235-glass)" stroke="url(#mat235-edge)" stroke-width="1.2"/>
  <path d="M326 126c33-19 42-64 76-64l105 61c-35-1-49 47-76 64Z" fill="#b6dcff" fill-opacity=".13" stroke="#b5dcff" stroke-opacity=".25"/>
  <path d="M342 117c29-23 40-47 60-46l87 50c-27 7-36 33-61 54" fill="none" stroke="#e3f8ff" stroke-opacity=".65"/>
  <path d="m184 217 139-79m-120 90 137-79m-116 91 136-78" stroke="#b1d6f0" stroke-opacity=".15"/>
 </g>
 <path class="mat-flow" pathLength="1" d="m164 219 162-93c33-19 42-64 76-64l105 61" fill="none" stroke="#c3edff" stroke-width="2"/>
 <g fill="none" stroke="#8cb8dc" stroke-opacity=".65"><path d="m150 268-38 22v31m390-67 36 21v-52"/><circle cx="112" cy="327" r="3"/><circle cx="538" cy="217" r="3"/></g>
</g>`;
let cells='';
for(let row=0;row<4;row++)for(let col=0;col<7;col++){const x=13+col*23+(row%2?11.5:0),y=17+row*25;const points=Array.from({length:6},(_,i)=>{const a=(i*60+30)*Math.PI/180;return (x+11*Math.cos(a)).toFixed(1)+','+(y+11*Math.sin(a)).toFixed(1)}).join(' ');cells+=`<polygon points="${points}" fill="#85b9dc" fill-opacity=".08" stroke="#adddef" stroke-opacity=".65" stroke-width=".8"/>`;}
const cushion=`
<g class="mat-body">
 <path d="m165 194 150-84 180 101-150 84Z" fill="url(#mat235-glass)" stroke="url(#mat235-edge)"/>
 <path d="m165 194v48l180 102v-49Zm180 101 150-84v48l-150 85Z" fill="url(#mat235-side)" stroke="#9dd7ec" stroke-opacity=".65"/>
 <g transform="matrix(1 .56 -1 .56 315 110)">${cells}</g>
 <g stroke="#b0e1ef" stroke-opacity=".35" fill="none" stroke-width=".8">${Array.from({length:10},(_,i)=>{const x=180+i*16,y=205+i*9;return `<path d="m${x} ${y} 6 16-6 10 6 16"/>`;}).join('')}<path d="m365 292 17-10 11 8 17-10 10 8 17-10 10 8m-82 21 17-10 11 8 17-10 10 8 17-10 10 8"/></g>
 <g class="mat-compression-cap"><path class="mat-outline" pathLength="1" d="m165 127 150-84 180 101-150 84Z" fill="url(#mat235-metal)" fill-opacity=".6" stroke="url(#mat235-edge)"/><path d="m179 127 136-76 166 93-136 76Z" fill="url(#mat235-grid)"/></g>
 <path d="M165 127v67m150-151v67m180 34v67m-150 17v67" stroke="#8fbcd5" stroke-dasharray="3 7" stroke-opacity=".4"/>
 <g class="mat-field-waves" fill="none" stroke="#a9c7ff" stroke-width="1.5"><path d="M107 187q-26 26 0 52"/><path d="M84 175q-38 38 0 76" opacity=".65"/><path d="M62 164q-49 49 0 98" opacity=".32"/></g>
</g>`;
const arts={cooling,thermal,emi,film,cushion};
export function materialBlueprint(category='cooling'){
 const content=arts[category]||arts.cooling;
 return `<svg class="material-blueprint" data-blueprint="${category}" viewBox="0 0 600 400" fill="none" aria-hidden="true" focusable="false"><defs>
 <linearGradient id="mat235-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d4f5ff" stop-opacity=".44"/><stop offset=".5" stop-color="#76b8eb" stop-opacity=".13"/><stop offset="1" stop-color="#82a5ec" stop-opacity=".26"/></linearGradient>
 <linearGradient id="mat235-metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b6def6" stop-opacity=".4"/><stop offset=".5" stop-color="#3d6f9f" stop-opacity=".34"/><stop offset="1" stop-color="#88c7e3" stop-opacity=".19"/></linearGradient>
 <linearGradient id="mat235-side"><stop stop-color="#4f7fa5" stop-opacity=".6"/><stop offset="1" stop-color="#142c4c" stop-opacity=".7"/></linearGradient>
 <linearGradient id="mat235-edge"><stop stop-color="#def9ff"/><stop offset=".5" stop-color="#8bcaee" stop-opacity=".65"/><stop offset="1" stop-color="#9db6f1" stop-opacity=".38"/></linearGradient>
 <linearGradient id="mat235-energy"><stop stop-color="#d6ffff" stop-opacity=".2"/><stop offset=".6" stop-color="#c2faff"/><stop offset="1" stop-color="#fff"/></linearGradient>
 <linearGradient id="mat235-heat" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#ffc58d"/><stop offset=".45" stop-color="#ffc58d" stop-opacity=".7"/><stop offset="1" stop-color="#9deaff" stop-opacity=".15"/></linearGradient>
 <radialGradient id="mat235-aura"><stop stop-color="#81b8ee" stop-opacity=".2"/><stop offset="1" stop-color="#64b9ea" stop-opacity="0"/></radialGradient>
 <pattern id="mat235-grid" width="15" height="15" patternUnits="userSpaceOnUse"><path d="M15 0H0v15" stroke="#c6ecff" stroke-opacity=".22" stroke-width=".55"/></pattern>
 </defs><ellipse cx="315" cy="211" rx="255" ry="180" fill="url(#mat235-aura)"/>
 <g stroke="#8cbce6" stroke-opacity=".15" stroke-width=".7"><path d="m76 285 238-137 238 137-238 137Z"/><path d="m115 308 238-137m-195 162 238-137m-195 162 238-137m-324 33 238 137m-195-162 238 137m-195-162 238 137"/></g>
 ${content}<g fill="none" stroke="#aad8f5" stroke-opacity=".4" stroke-width=".8"><path d="M92 116V85h39m378 203v34h-40"/><path d="M101 350h29m-14-14v28M511 80h18m-9-9v18" opacity=".45"/></g></svg>`;
}
