import type { Tool } from '../Home'

function Smile({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#42385a">
    <ellipse cx="-9" cy="0" rx="2.2" ry="3.3" />
    <ellipse cx="9" cy="0" rx="2.2" ry="3.3" />
    <path d="M-4 4Q0 10 4 4" stroke="#42385a" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
    <g fill="#f47674" opacity=".8">
      <ellipse cx="-14" cy="4" rx="3.2" ry="2.2" />
      <ellipse cx="14" cy="4" rx="3.2" ry="2.2" />
    </g>
  </g>
}

export function Sun() {
  return <svg viewBox="-32 -32 64 64" aria-hidden="true" width="52" height="52">
    {Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M0 -30v5" stroke="#ffaf35" strokeWidth="4.6" strokeLinecap="round" />)}
    <circle r="21" fill="#ffc948" />
    <Smile x={0} y={-1} />
  </svg>
}

function Spark({ x, y, fill, size = 1 }: { x: number; y: number; fill: string; size?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${size})`} fill={fill}
    d="M0-13Q2-2 11 0Q2 2 0 13Q-2 2-11 0Q-2-2 0-13" />
}

export function BookFox({ compact = false }: { compact?: boolean }) {
  return <svg aria-hidden="true" className={compact ? 'mini-fox' : 'book-fox'} viewBox={compact ? '106 1 255 211' : '0 0 450 224'}>
    {!compact && <>
      <path d="M12 154C90 222 111 86 56 115C12 139 105 192 138 64M316 52Q353 109 395 64" stroke="#c5b5ed" strokeWidth="2.5" strokeDasharray="5 8" strokeLinecap="round" fill="none"/>
      <g transform="translate(389 48) rotate(-26)">
        <path fill="#a18aea" d="M0 0L56 9L18 29L15 13Z" />
        <path fill="#765acd" d="M15 13L56 9L23 18L18 29Z" />
        <path fill="#c7b6ff" d="M20 17L56 9L35 33Z" />
      </g>
      <Spark x={74} y={53} fill="#ffbf4d" size={1.3}/>
      <Spark x={344} y={23} fill="#fa9488" size={.84}/>
      <Spark x={116} y={93} fill="#9d89e1" size={.7}/>
      <Spark x={391} y={117} fill="#ffbf4d" size={1.1}/>
      <path d="M61 203Q111 185 145 191Q200 178 303 191Q399 189 427 204Q227 227 61 203Z" fill="#d3e9c5"/>
      <path d="M136 198Q73 189 92 171Q103 162 119 184Q92 133 117 140Q136 142 136 198M349 198Q356 134 380 150Q393 161 368 182Q397 158 404 176Q411 194 349 198" fill="#75c4a2"/>
      <path d="M109 195Q85 165 74 183Q68 197 109 195M378 197Q400 170 415 180Q428 195 378 197" fill="#aacc64"/>
    </>}
    <path fill="#ee7436" d="M247 194Q350 223 359 164Q368 119 325 105Q335 139 282 146Z"/>
    <path fill="#fff4dc" d="M325 105Q349 111 358 139L346 132L344 145L333 136L324 144L319 129Q329 120 325 105"/>
    <path fill="#f78739" d="M146 196Q146 107 225 108Q294 115 300 197Z"/>
    <g transform="rotate(-5 220 88)">
      <path fill="#fb8c40" d="M143 85Q128 43 146 11Q154 -2 197 45H244Q281 3 295 10Q311 24 298 86Q330 115 285 140Q224 169 153 141Q113 126 143 85"/>
      <path fill="#c55542" d="M151 69Q144 42 152 25Q164 26 184 52ZM258 53Q272 32 289 24Q296 49 286 72Z"/>
      <path fill="#ff9a45" d="M134 96Q149 36 207 38L199 26Q218 25 230 40L237 30L246 43Q283 44 303 95L273 119H159Z"/>
      <path fill="#fff5de" d="M132 94Q167 74 219 110Q266 77 305 94L317 110L307 110L317 121Q307 155 218 158Q147 157 123 120L133 114L123 111Z" />
      <g fill="#3d324c">
        <ellipse cx="179" cy="93" rx="6" ry="8"/><ellipse cx="259" cy="93" rx="6" ry="8"/>
        <path d="M208 106Q206 98 219 98Q233 98 230 106Q219 121 208 106"/>
      </g>
      <path d="M209 116Q219 128 229 116" stroke="#573347" fill="none" strokeWidth="3.4" strokeLinecap="round"/>
      <ellipse fill="#ffaaa0" cx="162" cy="108" rx="12" ry="6"/><ellipse fill="#ffaaa0" cx="276" cy="108" rx="12" ry="6"/>
    </g>
    <path fill="#fff" stroke="#d1b9fb" strokeWidth="3" d="M157 127Q186 121 221 144Q246 122 286 127V171H157Z"/>
    <path fill="#9477e9" d="M146 132Q182 128 221 146V208Q180 192 150 194Z"/>
    <path fill="#7456c8" d="M221 146Q257 129 296 132L291 194Q257 192 221 208Z"/>
    <path fill="#ffcb50" d="M257 149L262 158L272 159L265 166L266 177L257 172L248 178L249 168L241 162L252 159Z"/>
    <path d="M173 153l30 6m-29 5 19 4" stroke="#c8b4fc" strokeWidth="4" strokeLinecap="round"/>
    <path fill="#bd583b" d="M139 158Q154 146 165 157Q170 168 155 177Q137 184 139 158M305 158Q289 146 278 157Q273 168 288 177Q304 184 305 158"/>
  </svg>
}

function Block({ text, x, y, color, angle }: { text: string; x: number; y: number; color: string; angle: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <rect x="-24" y="-20" width="48" height="48" rx="9" fill={color} />
    <rect x="-24" y="-20" width="48" height="48" rx="9" fill="#402650" opacity=".18" />
    <rect x="-24" y="-25" width="48" height="47" rx="9" fill={color} />
    <text y="11" fontSize="36" fontWeight="600" fill="#fff" textAnchor="middle">{text}</text>
  </g>
}

function Picture({ id }: { id: Tool['id'] }) {
  switch (id) {
    case 'draw':
      return <>
        <path d="M15 80Q28 49 42 78T63 69" stroke="#f26a60" strokeWidth="6" strokeLinecap="round" fill="none"/>
        <g transform="translate(62 79) rotate(38) scale(.91)">
          <path d="M0 0L-15 -24H15Z" fill="#f3bf85"/><path d="M0 2L-6 -8H6Z" fill="#463858"/>
          <rect x="-15" y="-100" width="30" height="78" rx="4" fill="#ffbb38"/>
          <path d="M-15-96Q-15-108 0-108T15-96V-86H-15Z" fill="#f27482"/>
          <path d="M-15-85H15" stroke="#a899dc" strokeWidth="10"/>
          <path d="M-9-77V-28" stroke="#ffdd75" strokeWidth="5" strokeLinecap="round"/>
          <Smile x={0} y={-51} scale={.7}/>
        </g>
      </>
    case 'color':
      return <>
        <path d="M77 17C15 6 3 76 48 88Q68 92 65 74Q64 57 84 64C116 80 119 24 77 17" fill="#f6b770"/>
        <path d="M77 11C15 0 3 70 48 82Q68 86 65 68Q64 51 84 58C116 74 119 18 77 11" fill="#ffe1ad"/>
        {['#eb6663','#6bace6','#6bc5a0','#a381df'].map((fill,i) =>
          <circle key={fill} r="9" cx={[45,37,52,78][i]} cy={[64,41,25,27][i]} fill={fill}/>)}
        <g transform="translate(78 87) rotate(35)">
          <rect x="-6" y="-55" width="12" height="60" rx="6" fill="#694eba"/>
          <path d="M0-49Q-22-60 -3-83Q-2-76 7-71Q22-57 0-49" fill="#ef678c" />
          <path d="M-8 -53H8" stroke="#a1caf1" strokeWidth="11"/>
        </g>
      </>
    case 'shapes':
      return <>
        <path d="M56 11Q62 0 68 11L92 55H32Z" fill="#fdaf31"/>
        <rect x="20" y="41" width="49" height="48" rx="9" fill="#8d7be0" transform="rotate(-9 45 65)"/>
        <circle cx="90" cy="65" r="26" fill="#fa8173"/>
        <Smile x={91} y={64}/><Smile x={44} y={62} scale={.85}/>
      </>
    case 'patterns':
      return <>
        <path d="M14 31Q64 117 121 29" fill="none" strokeWidth="5" strokeLinecap="round" stroke="#ad7358"/>
        {['#ee6f65','#6aafe2','#ee6f65','#6aafe2','#ee6f65'].map((c,i) =>
          <g key={i} transform={`translate(${[22,40,67,94,112][i]} ${[39,61,70,61,39][i]})`}>
            {i%2 ? <rect x="-13" y="-13" width="26" height="26" rx="6" fill={c} transform={`rotate(${i===1?30:-30})`}/> : <circle r="14" fill={c}/>}
            <circle cx="-5" cy="-5" r="4" fill="#fff" opacity=".5"/>
          </g>)}
      </>
    case 'letters':
    case 'numbers':
      return <>
        <Block x={65} y={28} angle={-7} text={id==='letters'?'A':'1'} color="#f47762"/>
        <Block x={39} y={68} angle={6} text={id==='letters'?'B':'2'} color="#68b798"/>
        <Block x={91} y={66} angle={-9} text={id==='letters'?'C':'3'} color="#8c74df"/>
      </>
    case 'words':
      return <>
        <path fill="#fa9f44" d="M31 49V11L54 23Q65 19 77 23L99 11V53Q96 79 65 78Q29 75 31 49"/>
        <path fill="#f27568" d="M37 22L48 29L37 36ZM93 22L82 29L93 36Z"/>
        <Smile x={65} y={45} scale={1.45}/>
        <Block x={31} y={74} angle={-6} text="M" color="#866ede"/>
        <Block x={86} y={74} angle={6} text="m" color="#58b4b2"/>
      </>
    case 'bonds':
      return <g transform="rotate(-8 65 50)">
        <rect x="8" y="24" width="116" height="58" rx="10" fill="#679bbd"/>
        <rect x="8" y="19" width="116" height="58" rx="10" fill="#fff"/>
        {Array.from({length:10},(_,i) => <circle key={i} cx={22+i%5*22} cy={36+Math.floor(i/5)*24} r="9.4" fill={i<6?'#8a76dc':'#ff9763'}/>)}
      </g>
    case 'stories':
      return <>
        <path d="M12 24Q43 18 65 32Q87 18 118 24V85Q89 78 65 92Q39 80 12 85Z" fill="#7262c9"/>
        <path d="M17 16Q45 10 65 25Q85 10 113 16V77Q87 70 65 84Q45 70 17 77Z" fill="#fffdf7"/>
        <path stroke="#e6dfea" strokeWidth="4" d="M65 25V84M27 33L54 36M27 45L54 48M27 57L44 59"/>
        <path d="M94 56L117 85" stroke="#e58744" strokeLinecap="round" strokeWidth="12"/>
        <circle cx="85" cy="40" r="24" fill="#bcf0f6" stroke="#56488f" strokeWidth="7"/>
        <path d="M71 39Q72 28 84 26" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round"/>
      </>
    case 'hops':
      return <>
        <path d="M15 78Q70-40 116 78" fill="none" stroke="#7159c5" strokeWidth="4" strokeDasharray="6 5"/>
        <path d="M8 79H122M18 67V90M114 67V90M66 70V87M42 74V83M90 74V83" stroke="#478f7d" strokeWidth="6" strokeLinecap="round"/>
        <Block text="+" x={64} y={34} color="#f99b46" angle={9}/>
      </>
    case 'garden':
      return <>
        <path d="M33 80V44M66 80V28M99 80V44" stroke="#469775" strokeWidth="6"/>
        {[33,66,99].map((x,i)=><g key={x} transform={`translate(${x} ${i===1?25:49})`}>
          {[0,72,144,216,288].map(a => <circle key={a} transform={`rotate(${a})`} cy="-13" r="10" fill={i===1?'#f49b31':'#ee6b79'} />)}
          <circle r="10" fill="#ffe989"/>
        </g>)}
        <path d="M18 73L23 93H110L115 73" fill="#9e6e4e"/>
        <rect x="14" y="71" width="105" height="10" rx="4" fill="#ce8958" />
      </>
    case 'clock':
      return <>
        <path d="M43 74L31 91M89 74L101 91" stroke="#54486a" strokeLinecap="round" strokeWidth="9"/>
        <path d="M14 35Q14-2 51 8ZM81 8Q118-2 118 35Z" fill="#f57b69"/>
        <circle cx="66" cy="51" r="39" stroke="#9580dc" strokeWidth="9" fill="white"/>
        <path d="M66 24V51L85 61" stroke="#504468" strokeWidth="6" strokeLinecap="round" fill="none"/>
        <circle cx="66" cy="51" r="6" fill="#fa9a46"/>
      </>
  }
}

export function Sticker({ id }: { id: Tool['id'] }) {
  return <svg className="sticker" viewBox="-8 -4 148 110" aria-hidden="true">
    <Spark x={8} y={15} fill="white" size={.7}/>
    <Spark x={127} y={64} fill="white" size={.52}/>
    <Picture id={id}/>
  </svg>
}
