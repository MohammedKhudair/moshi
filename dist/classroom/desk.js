// Student's point of view. Keep the pencil and notebook outside the interactive surface.
const classDesk = `<div class="deskBand"><svg viewBox="0 0 500 132" aria-hidden="true" class="deskBook" stroke-linejoin="round" stroke-linecap="round">
 <defs>
  <linearGradient id="sheetTone">
   <stop stop-color="#fff3d6"/><stop offset=".35" stop-color="#fffdf1"/><stop offset=".5" stop-color="#edc9a1"/><stop offset=".56" stop-color="#fff8dd"/><stop offset=".82" stop-color="#fffef6"/><stop offset="1" stop-color="#ffedcc"/>
  </linearGradient>
  <linearGradient id="peach" x2=".3" y2="1"><stop stop-color="#ffdcaf"/><stop offset=".6" stop-color="#ffb780"/><stop offset="1" stop-color="#ed8659"/></linearGradient>
  <linearGradient id="skyCuff" x2=".3" y2="1"><stop stop-color="#a5f6ff"/><stop offset=".5" stop-color="#3fc2dc"/><stop offset="1" stop-color="#2786bc"/></linearGradient>
  <path id="ruled" d="M-171 0Q-68 -10 0 2Q68 -10 171 0" fill="none" stroke="#8cb5cf" stroke-width="1.6"/>
 </defs>
 <ellipse cx="250" cy="119" rx="230" ry="18" fill="#783e2938"/>
 <path fill="#8960cf" stroke="#553377" stroke-width="5" d="M86 22Q161 8 250 23Q333 8 414 22L456 121Q455 128 446 128L267 129Q250 139 233 129L51 128Q38 127 43 117Z"/>
 <path fill="#ffe1b4" stroke="#ab683d" stroke-width="3" d="M89 14H411L443 110V119Q330 108 250 125Q165 108 57 119V110Z"/>
 <path fill="url(#sheetTone)" stroke="#b87646" stroke-width="3" d="M92 11Q177 -2 250 16Q327 -2 408 11L444 111Q337 101 250 117Q164 101 56 111Z"/>
 <path d="M250 18V115" stroke="#cca472" stroke-width="3"/>
 <g transform="translate(250 0)">
  <use href="#ruled" transform="translate(0 32) scale(.91 1)"/><use href="#ruled" transform="translate(0 51) scale(.95 1)"/>
  <use href="#ruled" transform="translate(0 70)"/><use href="#ruled" transform="translate(0 89) scale(1.05 1)"/>
 </g>
 <path d="M122 12L95 105M379 12L406 105" stroke="#ee9795" stroke-width="2"/>
 <path d="M198 25L203 36L215 37L206 46L208 58L197 51L186 56L189 44L181 35L193 35Z" fill="#ffd766" stroke="#d39130" stroke-width="3"/>
 <g fill="none" stroke="#665291" stroke-width="5" class="pageMark">
  <path class="age8" d="M300 52C274 42 289 25 300 29C319 33 308 49 300 52C270 65 291 83 305 75Q325 63 300 52"/>
  <path class="age9" d="M311 47C305 63 282 57 286 40C291 22 315 26 311 47Q310 64 294 77"/>
  <path class="love" d="M299 44C281 20 261 49 299 73C341 43 314 21 299 44Z" fill="#f36765" stroke="#c83546"/>
  <path class="wellDone" d="M300 28L308 44L327 47L314 59L317 77L300 68L283 77L286 59L273 47L292 44Z" stroke="#dd8927" fill="#ffda4f"/>
 </g>
 <g stroke="#a85b38" stroke-width="3.4" fill="url(#peach)">
  <path d="M16 135L54 91Q65 80 73 59L83 41C87 35 96 41 94 47L88 62L106 28C111 20 122 24 119 33L107 59L131 21C137 12 149 19 144 29L124 61L146 36C152 29 163 36 157 46L133 80L155 69C168 63 173 77 161 85Q137 101 126 111Q118 118 95 121L80 142Z"/>
  <path d="M112 90Q120 83 134 80" stroke="#db895b" fill="none"/>
  <path d="M-4 140L38 94Q78 98 100 142" fill="url(#skyCuff)" stroke="#266992"/>
  <path d="M38 95L51 82Q88 84 111 125L98 139Q78 105 38 95" fill="url(#skyCuff)" stroke="#266992"/>
 </g>
 <g class="pencilGrip" fill="url(#peach)" stroke="#a85b38" stroke-width="3.4">
  <path d="M430 146L396 115Q372 113 354 99L340 87Q335 76 347 74Q336 63 351 58L376 34Q386 26 402 34Q431 49 440 79L487 136Z"/>
  <path d="M354 75L371 87M365 62L382 73" fill="none" stroke="#ce7048"/>
  <g transform="translate(322 78) rotate(-32)" stroke-width="2.5">
   <path d="M0 0L23 -9H129V9H23Z" fill="#ffbd22" stroke="#9b572c"/>
   <path d="M24 -4H116" stroke="#fff391" stroke-width="5"/>
   <path d="M0 0L23 -9V9Z" fill="#ffdc9c"/><path d="M0 0L8 -3V3Z" fill="#403450" stroke="#403450"/>
   <rect x="118" y="-9" width="21" height="18" rx="5" fill="#fc7a77"/>
   <path d="M111 -10H123V10H111Z" fill="#c8e6ed" stroke="#62748d"/>
  </g>
  <path d="M423 63Q405 39 390 34Q375 28 361 40L345 61C339 72 350 79 360 72L377 58L392 74" />
  <path d="M393 99Q373 100 354 84C338 72 348 57 361 63L387 74" />
  <path d="M402 142Q412 103 461 94L507 141" fill="url(#skyCuff)" stroke="#266992"/>
  <path d="M388 125Q408 87 449 83L463 99Q427 103 402 141Z" fill="url(#skyCuff)" stroke="#266992"/>
 </g>
</svg></div>`;
