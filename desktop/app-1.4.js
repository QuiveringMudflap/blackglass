(() => {
'use strict';
const CSS_TEXT = "/* BlackGlass for the computer */\n.bg-back{position:fixed;inset:0;width:100vw;height:100vh;z-index:-1;pointer-events:none;display:none}\n.bg-on .bg-back{display:block}\n.bg-lenses{position:absolute;width:0;height:0}\n/* the background lies under everything, and the page keeps the place Spotify gave it: raised above it, it covered every dialog and dropdown */\nhtml.bg-on{background:#050507!important}.bg-on body,.bg-on body>#main,.bg-on body>div:has([data-testid=\"root\"]){background:none!important}\n.bg-on [data-testid=\"root\"],.bg-on :is(.Root__top-container,.PbMBx95owTmQYYdfnp3j),.bg-on .Root{background:none!important;--panel-gap:10px}\n.bg-on,.bg-on.encore-dark-theme,.bg-on .encore-dark-theme{--spice-button:var(--bg-accent)!important;--spice-button-active:var(--bg-accent)!important;--spice-rgb-button:var(--bg-accent-rgb)!important;--text-bright-accent:var(--bg-accent)!important;--essential-bright-accent:var(--bg-accent)!important;--text-positive:var(--bg-accent)!important;--essential-positive:var(--bg-accent)!important;\n--background-base:transparent;--background-highlight:rgba(255,255,255,.09);--background-press:rgba(255,255,255,.05);--background-elevated-base:rgba(255,255,255,.09);--background-elevated-highlight:rgba(255,255,255,.14);--background-elevated-press:rgba(255,255,255,.07);--background-tinted-base:rgba(255,255,255,.1);--background-tinted-highlight:rgba(255,255,255,.15);--background-tinted-press:rgba(255,255,255,.2);--text-subdued:rgba(255,255,255,.7);--essential-subdued:rgba(255,255,255,.52);--decorative-subdued:rgba(255,255,255,.14)}\n.bg-on .encore-bright-accent-set{--background-base:var(--bg-accent)!important;--background-highlight:var(--bg-accent)!important;--background-press:var(--bg-accent)!important;--text-base:var(--bg-on-accent)!important;--essential-base:var(--bg-on-accent)!important}\n/* the panels */\n.bg-on :is(.Root__nav-bar,.nWqHVdNL4CdxyvxYNFI8)>*,.bg-on :is(.Root__nav-bar,.nWqHVdNL4CdxyvxYNFI8) :is(.main-yourLibraryX-libraryContainer,.z6ZLhF0EmhEF2bN197k5),.bg-on :is(.Root__nav-bar,.nWqHVdNL4CdxyvxYNFI8) :is(.main-yourLibraryX-library,.U8pWs66XaNepy9_eLqLk),.bg-on :is(.Root__nav-bar,.nWqHVdNL4CdxyvxYNFI8) :is(.main-yourLibraryX-entryPoints,.yAneh8mS1FolwrgwEr9D){background:none!important}\n.bg-on :is(.Root__nav-bar,.nWqHVdNL4CdxyvxYNFI8),.bg-on :is(.Root__main-view,.BPRPH_jrStQIw2m2qfDl),.bg-on :is(.Root__right-sidebar,.dMf_PkfPVTEuSmc11MZp){background:var(--bg-panel)!important;border-radius:18px!important;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.09),inset 0 1px 0 rgba(255,255,255,.12)}\n.bg-on:not(.bg-glass) :is(.Root__nav-bar,.nWqHVdNL4CdxyvxYNFI8),.bg-on:not(.bg-glass) :is(.Root__main-view,.BPRPH_jrStQIw2m2qfDl),.bg-on:not(.bg-glass) :is(.Root__right-sidebar,.dMf_PkfPVTEuSmc11MZp){background:#0d0d11!important;box-shadow:none}\n.bg-on :is(.Root__right-sidebar,.dMf_PkfPVTEuSmc11MZp):empty,.bg-on :is(.Root__right-sidebar,.dMf_PkfPVTEuSmc11MZp)[aria-hidden=\"true\"]{box-shadow:none;background:none!important}\n.bg-on :is(.Root__main-view,.BPRPH_jrStQIw2m2qfDl)>*,.bg-on :is(.Root__right-sidebar,.dMf_PkfPVTEuSmc11MZp) aside,.bg-on :is(.Root__right-sidebar,.dMf_PkfPVTEuSmc11MZp)>div,.bg-on :is(.main-nowPlayingView-container,.IZcjIS3GveeQ1JB2E7EF),.bg-on .main-nowPlayingView-content{background-color:transparent!important}\n.bg-on :is(.Root__globalNav,.EmXZMILXH0bP7U461Va6){background:none!important;z-index:var(--above-everything-grid-area-z-index,20)}\n/* glass keeps what's in it on its own level, and the list under the search box ended up below the page: so the whole bar goes above it */\n.bg-on [data-testid=\"user-widget-link\"] *,.bg-on [data-testid=\"user-widget-avatar\"] *{color:#fff}.bg-on [data-testid=\"user-widget-avatar\"]{background:rgba(255,255,255,.12)!important}\n.bg-on .main-home-filterChipsSection,.bg-on :is(.main-entityHeader-backgroundColor,.N6W22Ky7W6I93tr3vrqE),.bg-on :is(.main-actionBarBackground-background,.T2XRKvkWneSSMSOCEo40),.bg-on :is(.main-topBar-background,.dtiw0OaK6989RIhzPa0d),.bg-on .main-entityHeader-gradient{background:none!important;background-image:none!important}\n.bg-on :is(.main-topBar-overlay,.KOM1bGTDuHGSNj1s_lAa){background:none!important}\n.bg-on .bg-clear,.bg-on .bg-clear::before,.bg-on .bg-clear::after{background:none!important;background-color:transparent!important}\n/* bars that songs run under: they show the background itself */\n.bg-on .bg-bar{background:none!important;box-shadow:none!important;overflow:visible!important}.bg-on .bg-bar::before,.bg-on .bg-bar::after{background:none!important}\n.bg-strip{position:absolute;inset:0 1px;z-index:-1;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .16s;background:#0b0b10}.bg-strip.on{opacity:1}\n.bg-strip.top,.bg-strip.panel{border-radius:17px 17px 0 0}.bg-strip.top::after,.bg-strip.panel::after{box-shadow:inset 0 1px 0 rgba(255,255,255,.2)}\n.bg-strip.soft{bottom:-18px;-webkit-mask-image:linear-gradient(#000 calc(100% - 18px),transparent);mask-image:linear-gradient(#000 calc(100% - 18px),transparent)}\n.bg-strip canvas{position:absolute;display:block;max-width:none}.bg-strip::after{content:\"\";position:absolute;inset:0;background:var(--bg-panel)}\n.bg-on:not(.bg-glass) .bg-strip{background:#0d0d11}.bg-on:not(.bg-glass) .bg-strip canvas,.bg-on:not(.bg-glass) .bg-strip::after,.bg-here:not(.bg-on) .bg-strip{display:none}\n.bg-corner{position:fixed;top:0;right:0;z-index:2147483000;pointer-events:none;-webkit-backdrop-filter:brightness(2.1);backdrop-filter:brightness(2.1)}.bg-here:not(.bg-on) .bg-corner,.bg-corner[hidden]{display:none}\n/* the panel on the right: the moving picture runs out into the glass, and the words get a glass card */\n.bg-on [data-npv-root]{background:none!important}.bg-on [data-npv-root]::before{background:none!important}\n.bg-on [data-canvas-surface] video,.bg-on [data-canvas-surface] img{-webkit-mask-image:linear-gradient(#000 48%,transparent 95%);mask-image:linear-gradient(#000 48%,transparent 95%)}\n.bg-on [data-canvas-surface] [aria-hidden=\"true\"]>div:nth-child(1){background:linear-gradient(rgba(8,8,12,.6),transparent 32%)!important}\n.bg-on [data-canvas-surface] [aria-hidden=\"true\"]>div:nth-child(2){background:linear-gradient(transparent 40%,rgba(8,8,12,.5) 80%,transparent)!important}\n.bg-on [data-canvas-surface] [aria-hidden=\"true\"]>div:nth-child(3){background:linear-gradient(rgba(8,8,12,.32),rgba(8,8,12,.28) 65%,transparent 96%)!important}\n.bg-on [style*=\"--lyrics-color-background\"]{--lyrics-color-background:transparent!important;--lyrics-color-active:#fff!important;--lyrics-color-inactive:rgba(255,255,255,.45)!important;--lyrics-color-passed:rgba(255,255,255,.72)!important}\n.bg-on [data-npv-root] [style*=\"--lyrics-color-background\"]{--lyrics-color-background:rgba(255,255,255,.09)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.09),inset 0 1px 0 rgba(255,255,255,.16)}\n.bg-on :is(.Root__main-view,.BPRPH_jrStQIw2m2qfDl) [style*=\"--scrollAnimationRangeStart\"]::before,.bg-on :is(.Root__main-view,.BPRPH_jrStQIw2m2qfDl) [style*=\"--scrollAnimationRangeStart\"]::after{background:none!important}\n.bg-on [data-testid=\"footer-div\"]{background:none!important}\n/* glass that bends */\n.bg-glass .bg-bent{-webkit-backdrop-filter:var(--bg-lens,none);backdrop-filter:var(--bg-lens,none)}\n.bg-on :is(.main-nowPlayingBar-container,.TDRmHQO0LVotUz4Mzi2d),.bg-on [data-testid=\"now-playing-bar\"]{background:rgba(16,16,22,.34)!important;border-radius:22px!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),inset 0 1px 0 rgba(255,255,255,.22),0 8px 30px rgba(0,0,0,.35)}\n.bg-on :is(.Root__now-playing-bar,.G0r21Xb5HbCgpzJwqiev){background:none!important}\n.bg-on :is(.main-nowPlayingBar-nowPlayingBar,.dhrE1Mg11rVzWEJ5Xy84){background:none!important}\n.bg-on :is(.main-globalNav-searchInputContainer,.xLC8OrWuExkkvVyzV00Y),.bg-on :is(.main-globalNav-searchInputContainer,.xLC8OrWuExkkvVyzV00Y)>div{background:rgba(255,255,255,.09)!important;border-radius:500px}\n.bg-on :is(.main-globalNav-searchInputContainer,.xLC8OrWuExkkvVyzV00Y)>div{background:none!important}\n.bg-on :is(.main-globalNav-searchInputContainer,.xLC8OrWuExkkvVyzV00Y){box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),inset 0 1px 0 rgba(255,255,255,.2)}\n.bg-on :is(.main-globalNav-navLink,.qxmESh112XlM9plvFzlP){background:rgba(255,255,255,.1)!important}\n.bg-on :is(.main-contextMenu-menu,.joj9Wg79Z_TvNI5sSlYg){background:rgba(20,20,27,.80)!important;border-radius:16px!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.13),inset 0 1px 0 rgba(255,255,255,.24),0 16px 48px rgba(0,0,0,.55)!important;padding:6px!important;overflow:hidden auto}\n.bg-on :is(.main-contextMenu-menu,.joj9Wg79Z_TvNI5sSlYg) :is(.main-contextMenu-menuItemButton,.ir_KyIMxEuMV4M8MYqzA){border-radius:10px;background-color:transparent}\n.bg-on :is(.main-contextMenu-menu,.joj9Wg79Z_TvNI5sSlYg) :is(.main-contextMenu-menuItemButton,.ir_KyIMxEuMV4M8MYqzA):hover{background-color:rgba(255,255,255,.12)!important}\n.bg-on [role=\"dialog\"]:not(.bg-big):not(.bg-card),.bg-on .GenericModal>*{--background-base:#15151b;--background-elevated-base:#1a1a21}\n/* songs */\n.bg-on :is(.main-trackList-trackListRow,.OJ5cWLDrUtmvvt79mGNM){border-radius:10px}\n.bg-on :is(.main-trackList-trackListRow,.OJ5cWLDrUtmvvt79mGNM):hover{background:rgba(255,255,255,.08)!important}\n.bg-on :is(.main-trackList-trackListRow,.OJ5cWLDrUtmvvt79mGNM)[aria-selected=\"true\"]{background:rgba(255,255,255,.14)!important}\n.bg-on :is(.main-card-card,.eO_TtjpETEJ3VwmJEn0S):hover,.bg-on :is(.main-card-cardContainer,.BkbPmoBnlSxePcoqz0m_):hover{background:rgba(255,255,255,.08)!important}\n.bg-ring{display:inline-flex;flex:none;align-items:center;justify-content:center;line-height:0;margin-inline-end:10px;font-variant-numeric:tabular-nums}\n.bg-ring[hidden]{display:none}\n.bg-ring text{font-family:inherit}\n:is(.main-trackList-trackListRow,.OJ5cWLDrUtmvvt79mGNM) .bg-ring{width:36px;height:36px}:is(.main-trackList-trackListRow,.OJ5cWLDrUtmvvt79mGNM) .bg-ring svg{width:36px;height:36px}\n.bg-plays{margin-inline-start:8px;font-size:.8125rem;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}\n/* at the top */\n.bg-chips{display:flex;align-items:center;gap:8px;margin-inline-end:10px;-webkit-app-region:no-drag}\n.bg-chip{position:relative;display:inline-flex;align-items:center;gap:5px;height:34px;padding:0 13px;border:0;border-radius:17px;color:#fff;font-weight:700;font-size:14px;line-height:1;font-family:inherit;font-variant-numeric:tabular-nums;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),inset 0 1px 0 rgba(255,255,255,.22);cursor:pointer;white-space:nowrap}\n.bg-chip[hidden]{display:none}.bg-chip b{font-weight:700}\n.bg-chip:hover,.bg-open:hover{background-color:rgba(255,255,255,.18)}\n.bg-chip svg{color:rgba(255,255,255,.55)}.bg-chip.lit svg,.bg-gear svg{color:var(--bg-accent,#fff)}\n.bg-gear{width:34px;padding:0;justify-content:center}\n.bg-chip:focus-visible,.bg-open:focus-visible,.bg-big button:focus-visible,.bg-sheet button:focus-visible{outline:2px solid #fff;outline-offset:2px}\n.bg-open{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;margin-inline-start:4px;border:0;border-radius:50%;background:none;color:rgba(255,255,255,.75);cursor:pointer}\n.bg-open:hover{color:#fff}\n/* the big player */\n.bg-big{position:fixed;inset:0;z-index:9990;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(24px,5vw,90px);align-items:center;padding:clamp(48px,7vh,84px) clamp(28px,6vw,110px);color:#fff;opacity:0;visibility:hidden;transform:translateY(26px);transition:opacity .28s,transform .38s cubic-bezier(.2,.9,.25,1),visibility 0s .3s;outline:0;-webkit-app-region:no-drag}\n.bg-big.open{opacity:1;visibility:visible;transform:none;transition:opacity .28s,transform .38s cubic-bezier(.2,.9,.25,1)}\n.bg-big.nowords{grid-template-columns:minmax(0,1fr)}.bg-big.nowords .bg-words{display:none}\n.bg-bigon body>*:not(.bg-back):not(.bg-big):not(.bg-lenses):not(.bg-sheet){opacity:0;pointer-events:none;transition:opacity .28s}\n.bg-here:not(.bg-on) .bg-big{background:#0a0a0d}\n.bg-paper{position:absolute;inset:0;overflow:hidden;z-index:-1}.bg-big.paper .bg-paper{background:#050507}\n.bg-sheets{position:absolute;inset:-4%;animation:bg-in .8s both}.bg-sheets canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:bg-drift calc(26s + var(--i)*7s) ease-in-out infinite alternate}\n@keyframes bg-in{from{opacity:0}}@keyframes bg-drift{from{transform:translate(calc(var(--i)*-.35%),calc(var(--i)*.3%))}to{transform:translate(calc(var(--i)*.35%),calc(var(--i)*-.3%))}}\n.bg-side{width:100%;max-width:min(520px,58vh);margin-inline:auto}\n.bg-stage{perspective:1100px}\n.bg-cover{position:relative;aspect-ratio:1;border-radius:22px;overflow:hidden;background:rgba(255,255,255,.08);box-shadow:0 30px 70px rgba(0,0,0,.5);transform:rotateY(calc(var(--x,0)*9deg)) rotateX(calc(var(--y,0)*-9deg));transition:transform .25s ease-out,scale .45s cubic-bezier(.2,.9,.25,1)}\n.bg-cover.still{scale:.92}.bg-cover img{width:100%;height:100%;object-fit:cover;display:block}.bg-cover img[hidden]{display:none}\n.bg-cover i{position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);background:radial-gradient(circle at calc(50% + var(--x,0)*50%) calc(50% + var(--y,0)*50%),rgba(255,255,255,.16),transparent 55%)}\n.bg-name{display:flex;align-items:center;gap:14px;margin:26px 0 14px}.bg-name>div{flex:1;min-width:0}\n.bg-name h1{margin:0;font-size:clamp(22px,2.3vw,34px);font-weight:800;line-height:1.15;letter-spacing:-.01em;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#fff}\n.bg-name p{margin:4px 0 0;font-size:17px;color:rgba(255,255,255,.72);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bg-name .bg-ring{margin:0}\n.bg-line{position:relative;height:22px;cursor:pointer;touch-action:none;outline:0}\n.bg-line::before,.bg-line i{content:\"\";position:absolute;left:0;top:50%;height:4px;margin-top:-2px;border-radius:9px;transition:height .15s,margin .15s}\n.bg-line::before{right:0;background:rgba(255,255,255,.22)}.bg-line i{width:calc(var(--at,0)*100%);background:#fff}\n.bg-line b{position:absolute;left:calc(var(--at,0)*100%);top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:#fff;scale:0;transition:scale .15s}\n.bg-line:hover b,.bg-line.held b,.bg-line:focus-visible b{scale:1}.bg-line:hover::before,.bg-line:hover i,.bg-line.held::before,.bg-line.held i{height:6px;margin-top:-3px}\n.bg-times{display:flex;justify-content:space-between;font-size:13px;color:rgba(255,255,255,.65);font-variant-numeric:tabular-nums}\n.bg-keys{display:flex;align-items:center;justify-content:space-between;margin-top:14px}\n.bg-keys button{display:grid;place-items:center;width:48px;height:48px;padding:0;border:0;border-radius:50%;background:none;color:#fff;cursor:pointer;transition:scale .15s,color .15s}\n.bg-keys button:hover{scale:1.08}.bg-keys button:active{scale:.93}\n.bg-keys [data-bg=play]{width:74px;height:74px;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2),inset 0 1px 0 rgba(255,255,255,.35)}\n.bg-keys .on{color:var(--bg-accent)}.bg-keys [data-one=\"1\"]{position:relative}.bg-keys [data-one=\"1\"]::after{content:\"1\";position:absolute;font:800 9px/1 sans-serif}\n.bg-words{height:78vh;overflow-y:auto;scrollbar-width:none;-webkit-mask:linear-gradient(transparent,#000 16%,#000 78%,transparent);mask:linear-gradient(transparent,#000 16%,#000 78%,transparent)}\n.bg-words::-webkit-scrollbar{display:none}.bg-words>div{padding:30vh 0 44vh}\n.bg-words p{margin:0;padding:.28em 0;font-size:clamp(24px,2.7vw,42px);font-weight:800;line-height:1.2;letter-spacing:-.01em;color:#fff;opacity:.85;transform-origin:left;transition:opacity .35s,transform .35s;text-wrap:balance}\n.bg-words.timed p{opacity:.34;cursor:pointer}.bg-words.timed p.past{opacity:.22}.bg-words.timed p:hover{opacity:.6}.bg-words.timed p.on{opacity:1;transform:scale(1.03)}\n.bg-x{display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;color:#fff;background:rgba(255,255,255,.1);cursor:pointer}.bg-x:hover{background:rgba(255,255,255,.2)}\n.bg-big>.bg-x{position:absolute;top:calc(20px + env(titlebar-area-height,18px));right:26px}\n@media(max-width:900px){.bg-big{grid-template-columns:minmax(0,1fr)}.bg-words{display:none}}\n/* our own pages */\n.bg-sheet{position:fixed;inset:0;z-index:9995;display:grid;place-items:center;padding:56px 24px 24px;background:rgba(0,0,0,.42);opacity:0;transition:opacity .2s;color:#fff;-webkit-app-region:no-drag}\n.bg-sheet.open{opacity:1}\n.bg-card{display:flex;flex-direction:column;width:min(860px,100%);max-height:100%;border-radius:28px;overflow:hidden;background:rgba(17,17,23,.975);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),inset 0 1px 0 rgba(255,255,255,.22),0 30px 90px rgba(0,0,0,.6);transform:scale(.97);transition:transform .28s cubic-bezier(.2,.9,.25,1)}\n.bg-sheet.open .bg-card{transform:none}\n.bg-card header{display:flex;gap:4px;align-items:center;padding:18px 18px 8px 24px}\n.bg-card header [data-page]{border:0;background:none;color:rgba(255,255,255,.5);font-weight:800;font-size:26px;line-height:1.2;font-family:inherit;padding:4px 14px 4px 0;cursor:pointer}.bg-card header [data-page].on,.bg-card header [data-page]:hover{color:#fff}\n.bg-card header .bg-x{margin-inline-start:auto}\n.bg-card main{overflow-y:auto;padding:4px 24px 30px;scrollbar-color:rgba(255,255,255,.25) transparent}\n.bg-card section{margin-top:26px}.bg-card h2{margin:0 0 4px;font-size:18px;font-weight:800;color:#fff}.bg-card .note{margin:0 0 10px;font-size:14px;line-height:1.45;color:rgba(255,255,255,.62);max-width:64ch}\n.bg-row{display:flex;align-items:center;gap:16px;min-height:54px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08);cursor:pointer}\n.bg-row>span{flex:1;min-width:0}.bg-row b{display:block;font-size:15px;font-weight:600}.bg-row small{font-size:13px;color:rgba(255,255,255,.6)}\n.bg-row input[type=checkbox]{position:absolute;opacity:0;width:1px;height:1px}\n.bg-row em{flex:none;width:46px;height:28px;border-radius:14px;background:rgba(255,255,255,.18);position:relative;transition:background .2s}.bg-row em::after{content:\"\";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .22s cubic-bezier(.2,.9,.25,1)}\n.bg-row input:checked+em{background:var(--bg-accent)}.bg-row input:checked+em::after{transform:translateX(18px);background:var(--bg-on-accent)}.bg-row input:focus-visible+em{outline:2px solid #fff;outline-offset:2px}\n.bg-slide b{width:140px;flex:none}.bg-slide input{flex:1;min-width:0;appearance:none;height:28px;background:linear-gradient(to right,var(--bg-accent) calc(var(--at)*100%),rgba(255,255,255,.18) 0) center/100% 5px no-repeat;border-radius:9px;cursor:pointer}\n.bg-slide input::-webkit-slider-thumb{appearance:none;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.4)}.bg-slide .v{width:54px;text-align:end;font-variant-numeric:tabular-nums}\n.bg-looks{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px;margin:10px 0}\n.bg-look{position:relative;padding:0;border:0;border-radius:16px;overflow:hidden;aspect-ratio:1.5;background:#111;color:#fff;cursor:pointer;transition:scale .15s}.bg-look:hover{scale:1.03}\n.bg-look canvas{width:100%;height:100%;object-fit:cover;display:block}.bg-look span{position:absolute;left:12px;bottom:9px;font-size:14px;font-weight:700;text-shadow:0 1px 6px rgba(0,0,0,.8)}\n.bg-look::after{content:\"\";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}.bg-look[aria-pressed=true]::after{box-shadow:inset 0 0 0 3px var(--bg-accent)}\n.bg-pick{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.bg-pick button,.bg-btn{height:38px;padding:0 16px;border:0;border-radius:19px;background:rgba(255,255,255,.1);color:#fff;font-weight:600;font-size:14px;line-height:1;font-family:inherit;cursor:pointer}.bg-pick button:hover,.bg-btn:hover{background:rgba(255,255,255,.18)}.bg-pick button[aria-pressed=true]{background:var(--bg-accent);color:var(--bg-on-accent)}\n.bg-btn{margin:12px 10px 6px 0}.bg-btn~.note{margin-top:6px}\n.bg-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:18px 12px;margin-top:14px}.bg-facts b{display:block;font-size:28px;font-weight:800;line-height:1.15;font-variant-numeric:tabular-nums}.bg-facts span{font-size:14px;color:rgba(255,255,255,.62)}\n.bg-bars{display:flex;align-items:flex-end;gap:4px;height:120px;margin-top:10px}.bg-bars i{flex:1;height:max(3px,calc(var(--h)*100%));border-radius:4px 4px 2px 2px;background:rgba(255,255,255,.26)}.bg-bars i.full{background:var(--bg-accent)}.bg-bars i:hover{background:#fff}\n.bg-two{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:0 34px}@media(max-width:760px){.bg-two{grid-template-columns:minmax(0,1fr)}}\n.bg-song{display:flex;align-items:center;gap:12px;width:calc(100% + 16px);margin:0 -8px;padding:6px 8px;border:0;border-radius:12px;background:none;color:#fff;text-align:start;cursor:pointer;font-family:inherit;min-height:48px}.bg-song:hover{background:rgba(255,255,255,.08)}\n.bg-song u{width:22px;text-decoration:none;font-size:14px;color:rgba(255,255,255,.5);font-variant-numeric:tabular-nums}.bg-song span{flex:1;min-width:0}.bg-song b,.bg-song small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bg-song b{font-size:15px;font-weight:600}.bg-song small{font-size:13px;color:rgba(255,255,255,.62)}.bg-song em{font-weight:700;font-size:14px;line-height:1;font-family:inherit;font-variant-numeric:tabular-nums}.bg-song i{line-height:0}.bg-song i,.bg-song em,.bg-song u,.bg-row em{font-style:normal}\n@media(prefers-reduced-motion:reduce){.bg-big,.bg-card,.bg-cover,.bg-words p{transition:none}.bg-sheets canvas{animation:none}}\n";
// Made by wasm/mood.py out of the phone version. Not for editing.
const HEAT = `uint ht_hash(int x, int y, uint s) {
uint h = uint(x & 4095) * 374761393u + uint(y & 4095) * 668265263u + s * 2246822519u;
h = (h ^ (h >> 13)) * 1274126177u;
h = (h ^ (h >> 15)) * 2654435761u;
return h ^ (h >> 16);
}
float ht_rand(int x, int y, uint s) { return float(ht_hash(x, y, s) & 65535u) / 65535.0; }
float ht_step(float a, float b, float x) { float k = clamp((x - a) / (b - a), 0.0, 1.0); return k * k * (3.0 - 2.0 * k); }
float ht_finger(vec2 p, vec4 f) {
if (f.z < 0.004) { return 0.0; }
float dx = p.x - f.x; float dy = p.y - f.y; float d = sqrt(dx * dx + dy * dy) / f.w;
return f.z * (exp(-d * d * 2.2) + 0.45 * exp(-(d - 1.5) * (d - 1.5) * 9.0));
}
vec2 ht_stir(vec2 p, vec4 f, vec4 g) {
vec2 o; o.x = 0.0; o.y = 0.0;
if (abs(g.x) + abs(g.y) + abs(g.z) + abs(g.w) < 0.002) { return o; }
float dx = p.x - f.x; float dy = p.y - f.y;
float k = exp(-(dx * dx + dy * dy) * 9.5);
float a = g.z * k; float c = cos(a) * (1.0 - g.w * k); float s = sin(a);
o.x = dx * c - dy * s - dx - g.x * k; o.y = dx * s + dy * c - dy - g.y * k;
return o;
}
float ht_field(vec2 p, float t, float s, float zoom) {
float u = p.x * 1.9 * zoom + s * 3.7; float v = p.y * 1.55 * zoom - s * 2.3;
float a = u + 0.75 * sin(v * 1.35 + t * 0.23 + s); float b = v + 0.62 * sin(u * 1.25 - t * 0.19 + 1.1 + s * 1.7);
u = a + 0.55 * sin(b * 1.7 - t * 0.17 + 2.4); v = b + 0.50 * sin(a * 1.6 + t * 0.21 + 3.9);
a = u + 0.34 * sin(v * 2.3 + t * 0.31 + 0.7); b = v + 0.30 * sin(u * 2.1 - t * 0.27);
float w = 0.5 + 0.5 * sin(a * 1.55 + b * 1.15 + t * 0.11);
return w * w * (3.0 - 2.0 * w);
}
float ht_moon(vec2 p, vec2 c, float r, float t, float within, float around) {
float dx = p.x - c.x; float dy = p.y - c.y;
float d = sqrt(dx * dx + dy * dy) - r;
float turn = atan(dy, dx);
float k = 0.5 + 0.5 * sin(turn + t * 0.13 + 0.6);
float soft = r * (0.035 + 0.62 * k * k);
return within + (around - within) * ht_step(-soft * 0.25, soft, d);
}
vec3 ht_colour(float v, vec3 c0, vec3 c1, vec3 c2, vec3 c3, vec3 c4, vec3 c5) {
vec3 c = c0 + (c1 - c0) * ht_step(0.02, 0.20, v);
c = c + (c2 - c) * ht_step(0.24, 0.47, v);
c = c + (c3 - c) * ht_step(0.49, 0.63, v);
c = c + (c4 - c) * ht_step(0.64, 0.79, v);
return c + (c5 - c) * ht_step(0.78, 0.96, v);
}`;
const FLOW = `vec2 fl_2(float x, float y) { vec2 o; o.x = x; o.y = y; return o; }
vec3 fl_3(float x, float y, float z) { vec3 o; o.x = x; o.y = y; o.z = z; return o; }
float fl_ss(float a, float b, float x) { float k = clamp((x - a) / (b - a), 0.0, 1.0); return k * k * (3.0 - 2.0 * k); }
float fl_dot(int x, int y, uint s, float dx, float dy) {
uint h = ht_hash(x, y, s);
return (float(h & 255u) / 127.5 - 1.0) * dx + (float((h >> 8) & 255u) / 127.5 - 1.0) * dy;
}
float fl_noise(vec2 p, uint s) {
float fx = floor(p.x); float fy = floor(p.y);
float x = p.x - fx; float y = p.y - fy;
int i = int(fx) + 2048; int j = int(fy) + 2048;
float u = x * x * x * (x * (x * 6.0 - 15.0) + 10.0); float v = y * y * y * (y * (y * 6.0 - 15.0) + 10.0);
float a = fl_dot(i, j, s, x, y); float b = fl_dot(i + 1, j, s, x - 1.0, y);
float c = fl_dot(i, j + 1, s, x, y - 1.0); float d = fl_dot(i + 1, j + 1, s, x - 1.0, y - 1.0);
a = a + (b - a) * u; c = c + (d - c) * u;
return a + (c - a) * v;
}
float fl_bell(float x, float w) { return exp(-x * x / (w * w)); }
vec2 fl_warp(vec2 q, float t, float much) {
vec2 w;
w.x = fl_noise(fl_2(q.x * 0.8 + 3.1, q.y * 0.8 - t * 0.050), 11u);
w.y = fl_noise(fl_2(q.x * 0.8 - 7.7, q.y * 0.8 + t * 0.040), 23u);
q.x += w.x * much; q.y += w.y * much;
w.x = fl_noise(fl_2(q.x * 1.3 - t * 0.045, q.y * 1.3 + 9.2), 31u);
w.y = fl_noise(fl_2(q.x * 1.3 + t * 0.038, q.y * 1.3 - 4.4), 47u);
q.x += w.x * much * 0.55; q.y += w.y * much * 0.55;
return q;
}
float fl_leak(vec2 p, float t) {
vec2 q = fl_warp(fl_2(p.x * 1.05, p.y * 0.80 + t * 0.014), t * 1.2, 1.05);
float a = fl_noise(fl_2(q.x * 1.5 + 2.0, q.y * 1.3), 111u);
float b = fl_noise(fl_2(q.x * 1.9 - t * 0.05, q.y * 1.5 + 8.0), 113u);
vec2 s; s.x = p.x * 0.80 - p.y * 0.60; s.y = p.x * 0.60 + p.y * 0.80;
float lines = fl_noise(fl_2(s.x * 70.0, s.y * 3.0), 117u);
float soft = fl_ss(-0.35, 0.40, fl_noise(fl_2(p.x * 1.4, p.y * 1.4 + t * 0.03), 119u));
float glow = fl_ss(0.14, 0.52, a); glow = glow * glow * 1.5;
float pool = fl_bell(a - 0.02, 0.10) * fl_ss(0.10, 0.42, b) * 0.95;
float wide = 0.055 + 0.110 * soft;
float edge = fl_bell(b, wide) * fl_ss(-0.30, 0.15, a) * (0.30 + 0.030 / wide);
float sheet = fl_ss(-0.02, 0.03 + 0.10 * soft, b) * fl_ss(-0.20, 0.35, a) * 0.13;
return (glow + pool) * (1.0 + 0.22 * lines) + edge + sheet * (1.0 + 0.5 * lines);
}
vec3 fl_prism(vec2 p, float t) {
t = t * 1.6;
float a = 0.9 + 0.7 * sin(t * 0.04) + 1.6 * fl_noise(fl_2(p.x * 1.1, p.y * 1.1 - t * 0.03), 121u);
vec2 d; d.x = cos(a) * 0.021; d.y = sin(a) * 0.021;
vec3 c;
c.x = fl_leak(p - d, t); c.y = fl_leak(p, t); c.z = fl_leak(p + d, t);
float y = (c.x + c.z) * 0.5;
c.y = c.y * 0.8 + y * 0.2;
return c * fl_3(1.0, 0.95, 1.05) + fl_3(0.022, 0.025, 0.036);
}
vec3 fl_song(vec3 c, vec3 a, vec3 b, float much) {
float l = c.x * 0.3 + c.y * 0.55 + c.z * 0.15;
vec3 m = a * (1.5 * l); m = m + (b * (1.35 * l) - m) * fl_ss(0.18, 0.62, l);
m = m + (c - m) * (0.10 + 0.75 * fl_ss(0.70, 1.35, l));
return c + (m - c) * much;
}
vec3 fl_shown(vec3 c, float dim, float calm, float warm, float g, float grain) {
c = c * (1.0 + 0.9 * warm) + fl_3(0.050, 0.054, 0.066) * warm;
c = c * dim;
float l = c.x * 0.3 + c.y * 0.6 + c.z * 0.1;
c = c * (1.0 / (1.0 + (0.35 + calm) * l));
l = l / (1.0 + (0.35 + calm) * l);
float k = g * grain * (0.013 + 0.130 * sqrt(l) * (1.0 - 0.6 * l));
return fl_3(clamp(c.x + k, 0.0, 1.0), clamp(c.y + k, 0.0, 1.0), clamp(c.z + k, 0.0, 1.0));
}`;
const MOODS = [{"id": "eclipse", "name": "Eclipse", "c": ["#010b12", "#064e52", "#3f7d6c", "#ffa31e", "#ff1f05", "#140c0d"], "accent": "#ff8a3d", "light": 1.0, "prism": 0}, {"id": "melon", "name": "Watermelon", "c": ["#a3305e", "#ff6c9c", "#ffb4ce", "#fff0dc", "#b4f07c", "#559a38"], "accent": "#d2f7a6", "light": 1.45, "prism": 0}, {"id": "infrared", "name": "Infrared", "c": ["#0a0103", "#4a0418", "#a8142a", "#ffd23f", "#ff5a0a", "#160504"], "accent": "#ffb340", "light": 1.0, "prism": 0}, {"id": "violet", "name": "Ultraviolet", "c": ["#05020f", "#2a0e78", "#6b3fd6", "#ff8ad8", "#f0146e", "#14050f"], "accent": "#ff7acb", "light": 1.0, "prism": 0}, {"id": "deepsea", "name": "Deep sea", "c": ["#00060f", "#052a66", "#2476c4", "#7cf2ff", "#0fb4d6", "#02101a"], "accent": "#66d9ff", "light": 1.0, "prism": 0}, {"id": "aurora", "name": "Aurora", "c": ["#030817", "#1b2a78", "#1f8f86", "#beff55", "#22e08a", "#04120e"], "accent": "#7df2a8", "light": 1.0, "prism": 0}, {"id": "acid", "name": "Acid", "c": ["#050803", "#2c4708", "#7f9a12", "#f8ff4a", "#4df02a", "#0a1205"], "accent": "#d9ff45", "light": 1.0, "prism": 0}, {"id": "peony", "name": "Peony", "c": ["#12040b", "#5e1637", "#c25e7c", "#ffc68f", "#ff5a66", "#1c080e"], "accent": "#ffa6ac", "light": 1.0, "prism": 0}, {"id": "moonlight", "name": "Moonlight", "c": ["#04050a", "#1e2436", "#5f6a86", "#ffdfa3", "#8fa0d0", "#0a0b12"], "accent": "#e9ecf8", "light": 1.0, "prism": 0}, {"id": "prism", "name": "Prism", "c": ["#050609", "#2b3040", "#7d86a0", "#f4f1ff", "#9fb2ff", "#0b0908"], "accent": "#e8ebff", "light": 1.12, "prism": 1}];
const PIC = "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";

// BlackGlass for the computer. Everything here runs inside Spotify's own window; nothing you play leaves it.
const VERSION = '1.4';
const $ = (s, in_ = document) => in_.querySelector(s), $$ = (s, in_ = document) => [...in_.querySelectorAll(s)];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const S = window.Spicetify || {};
// Everything that has to be undone when a newer version takes over while Spotify is open.
const undo = [];
let alive = true;
const listen = (t, n, f, o) => { t.addEventListener(n, f, o); undo.push(() => t.removeEventListener(n, f, o)); };
const every = (ms, f) => { const i = setInterval(f, ms); undo.push(() => clearInterval(i)); };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const put = (e, where, before) => { where.insertBefore(e, before || null); undo.push(() => e.remove()); return e; };
const svg = (d, size = 16, more = '') => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${more}>${d}</svg>`;
const ICON = {
  play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>', pause: '<path d="M7.5 5v14M16.5 5v14" stroke-width="4.4"/>',
  next: '<path d="M5 5v14l10.5-7z" fill="currentColor"/><path d="M19 5v14"/>', prev: '<path d="M19 5v14L8.500 12z" fill="currentColor"/><path d="M5 5v14"/>',
  shuffle: '<path d="M3 6h3.500c5 0 6 12 11 12H21M18 15l3 3-3 3M3 18h3.500c2 0 3.300-1.800 4.300-4M13.500 9.500C14.500 7.500 15.700 6 17.500 6H21M18 3l3 3-3 3"/>',
  repeat: '<path d="M4 12V9.500A3.500 3.500 0 0 1 7.500 6H20M17 3l3 3-3 3M20 12v2.500a3.500 3.500 0 0 1-3.500 3.500H4M7 21l-3-3 3-3"/>',
  heart: '<path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.200a4.300 4.300 0 0 1 7.500 2.600C19.500 15.400 12 20 12 20z"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>', drop: '<path d="M12 3.500s6 6.300 6 10.700a6 6 0 0 1-12 0C6 9.800 12 3.500 12 3.500z"/>',
  flame: '<path d="M12 3c1 4 5.500 5.500 5.500 11a5.500 5.500 0 0 1-11 0c0-2 1-3.500 2-4.500.5 1.500 1.200 2 2 2C11 8.500 10.500 6 12 3z" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>', big: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', chart: '<path d="M5 20V11M12 20V4M19 20v-6"/>',
};

// ---- Settings
const DEF = { look: 'living:prism', song: false, speed: 1, grain: 1, bright: 1, glass: true, clear: 0.62, bend: true, rings: true, plays: true, streak: true, today: true, player: 'same', lyrics: true, tilt: true, on: true };
const KEY = 'blackglass:settings';
let set = { ...DEF };
try { set = { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
const heard = [];
const onSet = f => { heard.push(f); };
function change(k, v) {
  if (typeof k === 'object') Object.assign(set, k); else set[k] = v;
  try { localStorage.setItem(KEY, JSON.stringify(set)); } catch (e) {}
  for (const f of heard) try { f(k); } catch (e) { oops(e); }
}
const log = [];
function oops(e) { const m = String(e && e.stack || e).slice(0, 400); if (log.length < 30 && !log.includes(m)) { log.push(m); console.warn('[BlackGlass]', e); } }
const safely = f => (...a) => { try { return f(...a); } catch (e) { oops(e); } };

// ---- What's playing
const track = () => { try { return S.Player.data?.item || S.Player.data?.track || null; } catch (e) { return null; } };
const picture = t => { const m = t?.metadata || {}, u = m.image_xlarge_url || m.image_large_url || m.image_url || t?.images?.at(-1)?.url || t?.album?.images?.at(-1)?.url || ''; return u.replace('spotify:image:', 'https://i.scdn.co/image/'); };
const artistsOf = t => t?.artists?.length ? t.artists.map(a => a.name) : [t?.metadata?.artist_name].filter(Boolean);
const titleOf = t => t?.name || t?.metadata?.title || '';
const go = path => { try { S.Platform.History.push(path); } catch (e) { oops(e); } };
const fmt = ms => { const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
const long = secs => { const m = Math.floor(secs / 60), h = Math.floor(m / 60); return h ? `${h}h ${m % 60}m` : `${m}m`; };
const full = n => Math.round(n).toLocaleString('en-US'); // never shortened to K or M
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = c => '#' + (c >>> 0 & 0xffffff).toString(16).padStart(6, '0');

// Goodness, plays, today and the streak, by the phone's own rules.
// A play is 30 seconds of listening. Every song starts at 50 goodness; listening brings it up, skipping it straight away brings it down.
const flat = s => (s || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ß/g, 'ss').normalize('NFC').trim();
const keyOf = (title, artist) => flat(title) + '\n' + flat((artist || '').split('\u2022')[0].trim().split(', ')[0]);
const dayOf = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); // counted from 1 January 1970, in your own time
const GOAL = 90 * 60;
// phone: what came out of the phone's file. Never changed in here, so adding a newer file just takes its place. here: what this computer heard itself.
let phone = { good: {}, plays: {}, names: {}, days: {}, closed: [], secs: {}, at: 0 }, here = { good: {}, plays: {}, names: {}, days: {}, closed: [], secs: {} };

const DB = 'blackglass';
const store = (how, f) => new Promise((ok, no) => {
  const o = indexedDB.open(DB, 1);
  o.onupgradeneeded = () => o.result.createObjectStore('kv');
  o.onerror = () => no(o.error);
  o.onsuccess = () => { const db = o.result, t = db.transaction('kv', how), r = f(t.objectStore('kv')); t.oncomplete = () => { ok(r?.result); db.close(); }; t.onerror = () => { no(t.error); db.close(); }; };
});
const keep = (k, v) => store('readwrite', s => s.put(v, k)).catch(oops), fetchKept = k => store('readonly', s => s.get(k)).catch(e => { oops(e); });
let dirty = false, numbersReady = false;
const save = () => { if (dirty) { dirty = false; keep('here', here); } };
async function numbersStart() {
  const [p, h] = await Promise.all([fetchKept('phone'), fetchKept('here')]);
  if (p) phone = { ...phone, ...p };
  if (h) here = { ...here, ...h };
  numbersReady = true;
  every(15000, save);
  listen(window, 'beforeunload', () => { hear(); save(); });
  numbersChanged();
}
const goodOf = k => Math.max(0, (phone.good[k] ?? 50) + (here.good[k] || 0));
const playsOf = k => (phone.plays[k] || 0) + (here.plays[k] || 0);
const secsOn = d => (phone.days[d] || 0) + (here.days[d] || 0);
const goodSet = (k, v) => { here.good[k] = Math.max(0, v) - (phone.good[k] ?? 50); dirty = true; };
const skipCost = (g, at) => { for (const [till, part, least] of [[2, 35, 20], [4, 25, 15], [6, 18, 10], [8, 10, 6], [10, 5, 3]]) if (at < till) return Math.max(least, Math.floor(g * part / 100)); return 0; };

// Days in a row with music. Two a month are forgiven, and every seventh closed ring (an hour and a half in a day) earns one more.
let streakSaid = null;
function streak() {
  if (streakSaid) return streakSaid;
  const days = new Set([...Object.keys(phone.days), ...Object.keys(here.days)].map(Number).filter(d => secsOn(d) >= 30)), today = dayOf(), first = Math.min(today, ...days);
  const closed = [...new Set([...phone.closed, ...here.closed])].sort((a, b) => a - b);
  let now = 0, best = 0, month = '', used = 0, rings = 0, extra = 0, at = 0;
  for (let d = first; d <= today; d++) {
    const m = new Date(d * 864e5).toISOString().slice(0, 7);
    if (m !== month) { month = m; used = 0; }
    for (; at < closed.length && closed[at] <= d; at++) if (++rings === 7) { rings = 0; extra++; }
    if (days.has(d)) best = Math.max(best, ++now);
    else if (d < today && now) { if (used < 2) used++; else if (extra > 0) extra--; else now = 0; }
  }
  return streakSaid = { now, best, today: days.has(today), left: Math.max(0, 2 - used) + extra, rings };
}

// ---- Listening
let cur = null, pickedAt = 0, skipAt = 0;
function hear() { // called often; only time that really passed while a song was playing counts
  if (!cur || !numbersReady) return;
  const now = Date.now(), playing = isPlaying();
  let d = cur.on ? (now - cur.at) / 1000 : 0;
  if (d < 0 || d > 45) d = 0; // the computer slept
  cur.at = now; cur.on = playing; cur.run += d;
  if (d > 0) {
    const day = dayOf(), before = secsOn(day);
    here.days[day] = (here.days[day] || 0) + d;
    here.secs[cur.key] = (here.secs[cur.key] || 0) + d;
    if (before < 30 && before + d >= 30) streakSaid = null;
    if (before < GOAL && before + d >= GOAL && !here.closed.includes(day)) { here.closed.push(day); streakSaid = null; }
    dirty = true;
  }
  if (!cur.counted && cur.run >= 30) {
    cur.counted = true;
    here.plays[cur.key] = (here.plays[cur.key] || 0) + 1;
    here.names[cur.key] = [cur.title, cur.artist, cur.pic, cur.uri];
    dirty = true;
    numbersChanged();
  }
}
const isPlaying = () => { try { return S.Player.isPlaying(); } catch (e) { return false; } };
function ended() {
  if (!cur) return;
  hear();
  const { run, long, key, picked, startedAt } = cur;
  if (run >= 30 || (long > 0 && long < 45 && run > long * 0.7)) goodSet(key, goodOf(key) + Math.max(1, Math.round(10 * clamp(long > 0 ? run / long : 0.5, 0, 1))) * (picked ? 2 : 1));
  else if (skipAt && Date.now() - skipAt < 2500 && run < 10 && long > 30) goodSet(key, goodOf(key) - skipCost(goodOf(key), run)); // you pressed next
}
function begun() {
  ended();
  const t = track(), who = artistsOf(t).join(', '), title = titleOf(t);
  cur = t && title && !String(t.uri).includes(':episode:') ? { key: keyOf(title, who), title, artist: who, pic: picture(t), uri: t.uri, long: (+t.duration?.milliseconds || +t.metadata?.duration || 0) / 1000, run: 0, at: Date.now(), on: isPlaying(), counted: false, picked: Date.now() - pickedAt < 3000 } : null;
  skipAt = pickedAt = 0;
  numbersChanged();
}
function listeningStart() {
  const P = S.Player;
  if (!P?.addEventListener) return;
  const on = (n, f) => { const g = safely(f); P.addEventListener(n, g); undo.push(() => P.removeEventListener(n, g)); };
  on('songchange', begun);
  on('onplaypause', hear);
  every(5000, safely(() => { hear(); chips(); }));
  // A song you picked yourself counts double, and only a skip you pressed yourself counts at all.
  listen(document, 'dblclick', e => { if (e.target.closest?.('[data-testid="tracklist-row"]')) pickedAt = Date.now(); }, true);
  listen(document, 'click', e => {
    const b = e.target.closest?.('button');
    if (!b) return;
    if (b.closest('[data-testid="tracklist-row"]') && !b.closest('[aria-haspopup]') || b.dataset.testid === 'play-button') pickedAt = Date.now();
    if (b.dataset.testid === 'control-button-skip-forward' || b.dataset.bg === 'next') skipAt = Date.now();
  }, true);
  if (track()) begun();
}

// ---- The phone's file: Settings > Back up settings > Export, with "Include my stats" on
const bytes = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
function plist(b) { // the few kinds of things Apple's binary lists hold
  const v = new DataView(b.buffer, b.byteOffset, b.length), end = b.length - 32, off = b[end + 6], ref = b[end + 7], n = Number(v.getBigUint64(end + 8)), top = Number(v.getBigUint64(end + 16)), table = Number(v.getBigUint64(end + 24));
  const int = (p, k) => { let x = 0; for (let i = 0; i < k; i++) x = x * 256 + b[p + i]; return x; }, at = i => int(table + i * off, off);
  const get = i => {
    if (!(i < n)) return null;
    let p = at(i), t = b[p] >> 4, k = b[p] & 15;
    p++;
    if (t === 0) return k === 9 ? true : k === 8 ? false : null;
    if (t === 1) return int(p, 1 << k);
    if (t === 2) return k === 3 ? v.getFloat64(p) : v.getFloat32(p);
    if (t === 3) return v.getFloat64(p);
    if (k === 15) { const w = 1 << (b[p] & 15); k = int(p + 1, w); p += 1 + w; }
    if (t === 5) return String.fromCharCode(...b.subarray(p, p + k));
    if (t === 6) { let s = ''; for (let j = 0; j < k; j++) s += String.fromCharCode(v.getUint16(p + j * 2)); return s; }
    if (t === 10) return Array.from({ length: k }, (_, j) => get(int(p + j * ref, ref)));
    if (t === 13) { const o = {}; for (let j = 0; j < k; j++) o[get(int(p + j * ref, ref))] = get(int(p + (k + j) * ref, ref)); return o; }
    return null;
  };
  return get(top);
}
async function takePhone(file) {
  let j;
  try { j = JSON.parse(await file.text()); } catch (e) { throw Error("That isn't a BlackGlass file."); }
  if (j?.what !== 'BlackGlass settings') throw Error("That isn't a BlackGlass file.");
  if (!j.stats?.files) throw Error('That file has no stats in it. On your phone, turn on "Include my stats" and export again.');
  const text = n => j.stats.files[n] ? new TextDecoder().decode(bytes(j.stats.files[n])) : '';
  const p = { good: {}, plays: {}, names: {}, days: {}, closed: [], secs: {}, at: Date.now() };
  const g = JSON.parse(text('goodness.json') || '{}');
  for (const k in g) if (Number.isFinite(+g[k])) p.good[k] = clamp(Math.round(+g[k]), 0, 99999);
  const songs = text('plays2.songs').split('\n').filter(Boolean).map(l => l.split('\t')), keys = songs.map(s => keyOf(s[0], s[1]));
  if (j.stats.files['plays2.log']) {
    const b = bytes(j.stats.files['plays2.log']), v = new DataView(b.buffer);
    if (v.getUint32(0, true) !== 0x4C504742) throw Error("The plays in that file can't be read.");
    for (let o = 16; o + 16 <= b.length; o += 16) {
      const at = v.getUint32(o, true), i = v.getUint32(o + 4, true), secs = v.getUint16(o + 8, true), how = b[o + 10], zone = b[o + 11], k = keys[i];
      if (k == null) continue;
      const day = zone ? Math.floor((at + (zone - 64) * 900) / 86400) : dayOf(new Date(at * 1000));
      p.days[day] = (p.days[day] || 0) + secs;
      p.secs[k] = (p.secs[k] || 0) + secs;
      if (how & 1) { p.plays[k] = (p.plays[k] || 0) + 1; p.names[k] ||= [songs[i][0], songs[i][1], '', songs[i][3] || '']; }
    }
  }
  try { const c = j.stats.keys && plist(bytes(j.stats.keys)); p.closed = (c?.['blackglass.streak.closed'] || []).filter(Number.isInteger); } catch (e) { oops(e); }
  phone = p;
  streakSaid = null;
  await keep('phone', p);
  numbersChanged();
  return Object.values(p.plays).reduce((a, b) => a + b, 0);
}
const WHOLE = ['Tyler, The Creator', 'Earth, Wind & Fire', 'Crosby, Stills & Nash', 'Emerson, Lake & Palmer', 'Blood, Sweat & Tears']; // names with a comma of their own
const totals = () => { // everything, both together
  const keys = new Set([...Object.keys(phone.plays), ...Object.keys(here.plays)]), songs = [], who = {};
  for (const k of keys) {
    const n = playsOf(k), name = here.names[k] || phone.names[k] || k.split('\n'), lead = k.split('\n')[1];
    songs.push({ k, n, title: name[0], artist: name[1], pic: name[2], uri: name[3] || phone.names[k]?.[3], good: goodOf(k) });
    const w = who[lead] ||= { n: 0, name: WHOLE.find(x => name[1].startsWith(x)) || name[1].split(', ')[0] };
    w.n += n;
  }
  return { songs: songs.sort((a, b) => b.n - a.n), artists: Object.values(who).sort((a, b) => b.n - a.n), plays: songs.reduce((a, s) => a + s.n, 0) };
};
const watching = new Set();
const numbersChanged = () => { for (const f of watching) try { f(); } catch (e) { oops(e); } };

// ---- The colours that go with a number
const TONE = [[0, 255, 84, 77], [22, 255, 133, 71], [40, 255, 194, 71], [54, 0, 0, 0], [110, 0, 0, 0], [260, 89, 214, 217], [520, 120, 179, 255], [760, 179, 156, 255], [1000, 255, 145, 207], [1500, 255, 163, 140], [2000, 255, 209, 102], [4000, 255, 245, 209]];
const goodTone = g => {
  const a = rgb(accent), k = TONE.map(t => t[0] === 54 || t[0] === 110 ? [t[0], ...a] : t);
  let i = 0;
  while (i < k.length - 2 && g > k[i + 1][0]) i++;
  const t = clamp((g - k[i][0]) / (k[i + 1][0] - k[i][0]), 0, 1);
  return `rgb(${[1, 2, 3].map(j => Math.round(k[i][j] + (k[i + 1][j] - k[i][j]) * t))})`;
};
const PLAY = [[1, 208, .46, 1], [4, 186, .56, .98], [8, 158, .58, .95], [13, 112, .52, .96], [20, 62, .66, .98], [32, 42, .74, 1], [50, 20, .74, 1], [80, -6, .68, 1], [130, -34, .60, 1], [220, -64, .54, 1], [400, -96, .50, 1]];
const playTone = n => {
  if (n < 1) return 'rgba(255,255,255,.35)';
  n = clamp(n, 1, 400);
  let i = 0;
  while (i < PLAY.length - 2 && n > PLAY[i + 1][0]) i++;
  const t = Math.log(n / PLAY[i][0]) / Math.log(PLAY[i + 1][0] / PLAY[i][0]), [h, s, v] = [1, 2, 3].map(j => PLAY[i][j] + (PLAY[i + 1][j] - PLAY[i][j]) * t), l = v * (1 - s / 2);
  return `hsl(${(h + 360) % 360} ${Math.round((l > 0 && l < 1 ? (v - l) / Math.min(l, 1 - l) : 0) * 100)}% ${Math.round(l * 100)}%)`;
};
// Every thousand is a ring of its own round the last one. The ones inside stay full, the outer one shows how far the next one is.
function ring(g, size = 34) {
  const laps = Math.min(3, Math.floor(g / 1000)), tone = goodTone(g), w = 2.2, r0 = 10.5;
  let s = '';
  const one = (r, part, w) => { const c = 2 * Math.PI * r; return `<circle cx="17" cy="17" r="${r}" stroke="rgba(255,255,255,.15)" stroke-width="${w}"/><circle cx="17" cy="17" r="${r}" stroke="${tone}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(c * part).toFixed(2)} ${c.toFixed(2)}" transform="rotate(-90 17 17)"/>`; };
  s += one(r0, clamp(g / 100, 0.02, 1), w);
  for (let l = 1; l <= laps; l++) s += one(r0 + 0.2 + l * 2.1, g >= (l + 1) * 1000 ? 1 : Math.max(0.03, (g % 1000) / 1000), 1.4);
  const n = String(g), f = n.length > 4 ? 5 : n.length > 3 ? 5.8 : n.length > 2 ? 7 : 8.2;
  return `<svg viewBox="0 0 34 34" width="${size}" height="${size}" fill="none" aria-hidden="true">${s}<text x="17" y="17" dy=".36em" text-anchor="middle" fill="#fff" font-size="${f}" font-weight="700">${n}</text></svg>`;
}

// The living backgrounds: one canvas behind the whole app, drawn by the graphics card with the phone's own maths. And the colours of the
// whole app, which follow it. The still wallpapers of the big player are drawn off to the side, by the phone's own code as well.
let accent = '#e8ebff', songLook = null, songAccent = null, songPic = null;
const moodNow = () => {
  const m = MOODS.find(m => 'living:' + m.id === set.look) || MOODS.at(-1);
  return set.song && songLook ? { ...m, c: songLook, accent: songAccent, prism: m.prism ? 2 : 0, light: m.prism ? 1.12 : 1.1 } : m;
};
const FRAG = body => `#version 300 es
precision highp float; precision highp int;
${HEAT}
${body === 'prism' ? FLOW : ''}
uniform vec2 u_s; uniform float u_k, u_t, u_dim, u_much, u_calm, u_grain; uniform vec3 u_c[6]; uniform vec3 u_m; uniform vec4 u_f, u_g; uniform vec2 u_off; uniform float u_zoom;
out vec4 o_c;
void main() {
  vec2 q = vec2(gl_FragCoord.x, u_s.y - gl_FragCoord.y) * u_k, p = q + u_off;
  int x = int(gl_FragCoord.x), y = int(gl_FragCoord.y);
  float g = ht_rand(x, y, 7u) + ht_rand(x, y, 90u) - 1.0;
  vec2 r = p + ht_stir(q, u_f, u_g);
  float w = clamp(ht_finger(q, u_f), 0.0, 1.0);
${body === 'prism' ? `
  vec3 c = fl_song(fl_prism(r * u_zoom, u_t), u_c[4], u_c[3], u_much);
  o_c = vec4(fl_shown(c, u_dim, u_calm, w, g, u_grain), 1.0);` : `
  float v = ht_field(r, u_t, 0.0, u_zoom) * 0.62 + 0.35;
  v = ht_moon(r - u_off, u_m.xy, u_m.z, u_t, 0.035, v);
  v = v + (0.72 - v) * w;
  g *= u_grain;
  v = clamp(v + g * 0.085, 0.0, 1.0);
  vec3 c = ht_colour(v, u_c[0], u_c[1], u_c[2], u_c[3], u_c[4], u_c[5]);
  float l = dot(c, vec3(0.3, 0.6, 0.1));
  c = c * (u_dim * 0.92 / (1.0 + 0.62 * l));
  o_c = vec4(clamp(c * (1.0 + g * 0.11), 0.0, 1.0), 1.0);`}
}`;
// One painter for a canvas. The settings tiles borrow one for their little pictures.
function painter(cv) {
  const gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: cv.dataset.keep === '1' });
  if (!gl) return null;
  const made = {};
  const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error('shader: ' + gl.getShaderInfoLog(x)); return x; };
  const prog = kind => {
    if (made[kind]) return made[kind];
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}'));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG(kind)));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error('link: ' + gl.getProgramInfoLog(p));
    const u = {};
    for (const n of ['s', 'k', 't', 'dim', 'much', 'calm', 'grain', 'c', 'm', 'f', 'g', 'off', 'zoom']) u[n] = gl.getUniformLocation(p, 'u_' + n);
    return made[kind] = { p, u };
  };
  return (m, t, o = {}) => {
    const { p, u } = prog(m.prism ? 'prism' : 'heat'), w = cv.width, h = cv.height, tall = o.tall || 1.35; // how many phone widths fit in the height
    gl.viewport(0, 0, w, h);
    gl.useProgram(p);
    gl.uniform2f(u.s, w, h);
    gl.uniform1f(u.k, tall / h);
    gl.uniform1f(u.t, t);
    gl.uniform1f(u.dim, (o.dim ?? 0.82) * m.light * set.bright);
    gl.uniform1f(u.much, m.prism === 2 ? 1 : 0);
    gl.uniform1f(u.calm, o.calm ?? 0.4);
    gl.uniform1f(u.grain, set.grain);
    gl.uniform3fv(u.c, (o.c || m.c.map(c => rgb(c).map(x => x / 255))).flat());
    const wide = tall * w / h;
    gl.uniform3f(u.m, wide * (0.72 + 0.10 * Math.sin(t * 0.07)), tall * (0.42 + 0.2 * Math.sin(t * 0.05 + 1)), 0.4);
    gl.uniform4fv(u.f, o.f || [0, 0, 0, 0.2]);
    gl.uniform4fv(u.g, o.g || [0, 0, 0, 0]);
    gl.uniform2f(u.off, o.off || 0, 0);
    gl.uniform1f(u.zoom, 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
let back, paint, clockT = 40, last = 0, ease = null, res = 1, slow = 0, bigOpen = false, backWhy = '';
const stir = { x: 0, y: 0, dx: 0, dy: 0 };
function backStart() {
  back = el('canvas', 'bg-back');
  put(back, document.body, document.body.firstChild);
  const begin = () => { try { paint = painter(back); backWhy = paint ? '' : 'no WebGL here'; } catch (e) { backWhy = String(e.message); oops(e); } };
  begin();
  listen(back, 'webglcontextlost', e => { e.preventDefault(); paint = null; });
  listen(back, 'webglcontextrestored', begin);
  listen(window, 'pointermove', e => { // the flow gives way a little round the mouse
    const k = 1.35 / innerHeight, x = e.clientX * k, y = e.clientY * k;
    if (stir.x) { stir.dx = clamp(stir.dx + (x - stir.x) * 0.35, -0.12, 0.12); stir.dy = clamp(stir.dy + (y - stir.y) * 0.35, -0.12, 0.12); }
    stir.x = x; stir.y = y;
  }, { passive: true });
  let raf = 0, was = '', wake = 0, due = 0;
  const tick = ms => {
    raf = requestAnimationFrame(tick);
    if (document.hidden || !paint || !set.on) { last = 0; was = ''; return; }
    if (ms < due - 2) return; // thirty times a second is plenty for something this slow, whatever the screen does: on 144 Hz "every other time" was 72
    due = Math.max(due + 1000 / 30, ms);
    if (bigOpen && set.player !== 'same') { was = ''; return; }
    // In another app, or with the speed on Still, the picture that's there stays. Only when something really changes is it drawn again, for a moment.
    const now = [innerWidth, innerHeight, moodNow().c.join(), set.bright, set.glass, bigOpen, bars.size].join('|');
    if (now !== was) { was = now; wake = ms + 2500; }
    if (ms > wake && still <= 0 && (!document.hasFocus() || (set.speed < 0.02 && Math.abs(stir.dx) + Math.abs(stir.dy) < 0.0005))) { last = 0; return; }
    const dt = last ? Math.min(0.1, (ms - last) / 1000) : 0.016;
    if (last && ms - last > 60 && document.hasFocus()) slow++; else slow = Math.max(0, slow - 0.2);
    last = ms;
    if (slow > 30 && res > 0.5) { res *= 0.8; slow = 0; } // a computer that can't keep up gets a softer picture, not a stuttering one
    const w = Math.round(innerWidth * res), h = Math.round(innerHeight * res);
    if (back.width !== w || back.height !== h) { back.width = w; back.height = h; }
    clockT += dt * set.speed;
    stir.dx *= 0.94; stir.dy *= 0.94;
    const m = moodNow(), want = m.c.map(c => rgb(c).map(x => x / 255));
    ease = ease ? ease.map((c, i) => c.map((x, j) => x + (want[i][j] - x) * Math.min(1, dt * 2.5))) : want;
    try { paint(m, clockT, { c: ease, f: [stir.x, stir.y, 0, 0.2], g: [stir.dx, stir.dy, 0, 0], calm: bigOpen ? 0.15 : 0.4, dim: bigOpen ? 0.95 : 0.82 }); if (!bigOpen) drawBars(); } catch (e) { paint = null; backWhy = String(e.message); oops(e); }
  };
  raf = requestAnimationFrame(tick);
  undo.push(() => cancelAnimationFrame(raf));
  onSet(dress);
  dress();
}
// The app's own colours: buttons, words that are switched on, and how dark the panels are.
function dress() {
  accent = set.on ? (set.song && songAccent) || moodNow().accent : '#1ed760';
  const r = document.documentElement, [a, b, c] = rgb(accent), light = 0.299 * a + 0.587 * b + 0.114 * c;
  const v = { '--bg-accent': accent, '--bg-accent-rgb': `${a},${b},${c}`, '--bg-on-accent': light > 140 ? '#0b0b0e' : '#fff', '--bg-panel': `rgba(8,8,12,${clamp(1 - set.clear, 0, 1).toFixed(2)})`, '--bg-panel-more': `rgba(12,12,17,${clamp(1.25 - set.clear, 0.3, 1).toFixed(2)})` };
  for (const k in v) r.style.setProperty(k, v[k]);
  r.classList.toggle('bg-on', set.on);
  r.classList.toggle('bg-glass', set.on && set.glass);
  numbersChanged();
}
undo.push(() => { document.documentElement.classList.remove('bg-on', 'bg-glass'); });

// ---- What the cover gives: the colours, by the phone's own rules, and the wallpapers. In a worker, so nothing waits for it.
let worker, asked = 0;
const waiting = new Map();
function work(what, more) {
  if (!worker) {
    const code = `let x, m;
const env = { sinf: Math.sin, cosf: Math.cos, expf: Math.exp, exp2f: v => 2 ** v, exp: Math.exp, sin: Math.sin, cos: Math.cos, log: Math.log, logf: Math.log, powf: Math.pow, pow: Math.pow, atan2f: Math.atan2, hypotf: Math.hypot, cbrtf: Math.cbrt, fmodf: (a, b) => a % b, fmod: (a, b) => a % b };
const ready = WebAssembly.instantiate(Uint8Array.from(atob('${PIC}'), c => c.charCodeAt(0)), { env }).then(r => { x = r.instance.exports; m = x.memory; });
onmessage = async ({ data: d }) => { try {
  await ready;
  new Uint8Array(m.buffer, x.px(), 9216).set(d.px);
  if (d.what === 'look') { const l = [...new Uint32Array(m.buffer.slice(x.look(), x.look() + 28))]; const s = x.shine(); postMessage({ id: d.id, look: l, shine: s }); return; }
  const w = d.w, h = d.h, cv = new OffscreenCanvas(w, h), g = cv.getContext('2d'), sheets = [], from = x.room();
  const need = from + w * h * 4; if (m.buffer.byteLength < need) m.grow(Math.ceil((need - m.buffer.byteLength) / 65536));
  x.begin(1, d.grain);
  for (let i = 0; i < 6; i++) {
    if (x.empty(d.kind, i)) continue;
    x.draw(d.kind, i, w, h, 0, h);
    const p = new Uint8ClampedArray(m.buffer.slice(from, need));
    for (let k = 0; k < p.length; k += 4) { const a = p[k + 3]; if (a && a < 255) { p[k] = p[k] * 255 / a; p[k + 1] = p[k + 1] * 255 / a; p[k + 2] = p[k + 2] * 255 / a; } }
    sheets.push(await createImageBitmap(new ImageData(p, w, h)));
  }
  postMessage({ id: d.id, sheets }, sheets);
} catch (e) { postMessage({ id: d.id, no: String(e) }); } };`;
    const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    worker = new Worker(url);
    worker.onmessage = ({ data }) => { const f = waiting.get(data.id); waiting.delete(data.id); f?.(data); };
    worker.onerror = e => oops('worker: ' + e.message);
    undo.push(() => { worker.terminate(); URL.revokeObjectURL(url); });
  }
  return new Promise(ok => { const id = ++asked; waiting.set(id, d => { if (d.no) { oops(d.no); ok(null); } else ok(d); }); worker.postMessage({ id, what, ...more }); });
}
async function readCover() {
  const u = picture(track());
  if (!u || u === songPic?.u) return;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = u;
  try { await img.decode(); } catch (e) { return; }
  const cv = new OffscreenCanvas(48, 48), g = cv.getContext('2d', { willReadFrequently: true });
  g.imageSmoothingQuality = 'high';
  g.drawImage(img, 0, 0, 48, 48);
  const px = new Uint8Array(g.getImageData(0, 0, 48, 48).data.buffer);
  songPic = { u, px };
  const d = await work('look', { px });
  if (!d || songPic.u !== u) return;
  songLook = d.look.slice(0, 6).map(hex);
  songAccent = hex(d.look[6]);
  dress();
  bigCover();
}

// Glass you look through: clear, and only bent at the edge. The bend is a small picture that says, for every dot, how far off to look.
const lenses = new Map();
let lensBox;
function lens(w, h, r) {
  const key = `${w}x${h}x${r}`, had = lenses.get(key);
  if (had) { had.used = Date.now(); return had.id; }
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), im = g.createImageData(w, h), rim = Math.min(18, h / 2, w / 2), R = Math.min(r, h / 2, w / 2);
  cv.width = w; cv.height = h;
  for (let y = 0, o = 0; y < h; y++) for (let x = 0; x < w; x++, o += 4) {
    // how far from the edge, and which way that is, for a box with round corners
    const px = x + 0.5 - w / 2, py = y + 0.5 - h / 2, qx = Math.abs(px) - (w / 2 - R), qy = Math.abs(py) - (h / 2 - R);
    const ox = Math.max(qx, 0), oy = Math.max(qy, 0), out = Math.hypot(ox, oy), d = R - out - Math.min(Math.max(qx, qy), 0);
    let nx = 0, ny = 0;
    if (out > 0) { nx = ox / out * Math.sign(px); ny = oy / out * Math.sign(py); } else if (qx > qy) nx = Math.sign(px); else ny = Math.sign(py);
    const k = clamp(1 - d / rim, 0, 1), by = k * k * k;
    im.data[o] = 128 - nx * by * 127; im.data[o + 1] = 128 - ny * by * 127; im.data[o + 2] = 128; im.data[o + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  const id = 'bg-lens-' + key, n = 'http://www.w3.org/2000/svg', f = document.createElementNS(n, 'filter');
  f.setAttribute('id', id);
  for (const [k, v] of Object.entries({ x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' })) f.setAttribute(k, v);
  f.innerHTML = `<feImage href="${cv.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="${Math.round(rim * 2.6)}" xChannelSelector="R" yChannelSelector="G"/>`;
  if (!lensBox) { lensBox = document.createElementNS(n, 'svg'); lensBox.setAttribute('class', 'bg-lenses'); put(lensBox, document.body); }
  lensBox.append(f);
  if (lenses.size > 60) { const [k, v] = [...lenses].sort((a, b) => a[1].used - b[1].used)[0]; v.f.remove(); lenses.delete(k); }
  lenses.set(key, { id, f, used: Date.now() });
  return id;
}
const PANES = ':is(.main-nowPlayingBar-container,.TDRmHQO0LVotUz4Mzi2d), [data-testid="now-playing-bar"], :is(.main-contextMenu-menu,.joj9Wg79Z_TvNI5sSlYg), :is(.main-globalNav-searchInputContainer,.xLC8OrWuExkkvVyzV00Y), .bg-pane, .bg-chip, [data-testid="play-button"] > span';
const sized = new ResizeObserver(safely(list => { for (const e of list) bend(e.target); }));
undo.push(() => sized.disconnect());
function bend(e) {
  if (!e.isConnected) { sized.unobserve(e); return; }
  const on = set.on && set.glass && set.bend, w = Math.round(e.offsetWidth), h = Math.round(e.offsetHeight);
  if (!on || w < 24 || h < 24 || w * h > 700000) { e.style.removeProperty('--bg-lens'); return; }
  e.style.setProperty('--bg-lens', `url(#${lens(w, h, Math.round(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0))})`);
}
const panes = new WeakSet();
const glassLook = () => { for (const e of $$(PANES)) if (!panes.has(e)) { panes.add(e); e.classList.add('bg-bent'); sized.observe(e); } };
onSet(k => { if (['on', 'glass', 'bend'].includes(k)) for (const e of $$('.bg-bent')) bend(e); });

// What goes on Spotify's own pages: the ring and your plays on every song, and the streak and today's time at the top.
const rowsOf = root => $$('[data-testid="tracklist-row"]', root);
function rowLook(row) {
  const link = $('[data-testid="internal-track-link"], :is(.main-trackList-rowTitle,.asxXf0kSWzUUTdbLdpp6)', row), artists = $$('a[href*="/artist/"], a[href*="spotify:artist"]', row);
  const title = (link || $('[dir="auto"]', row))?.textContent, who = artists[0]?.textContent || pageArtist();
  let box = row.bgBox;
  if (!title || !who || !set.on) { box?.remove(); row.bgBox = null; row.bgPlays?.remove(); row.bgPlays = null; return; }
  const k = keyOf(title, who), g = goodOf(k), n = playsOf(k), is = [k, g, n, accent, set.rings, set.plays].join('|');
  if (row.bgIs === is && (!set.rings || box?.isConnected) && (!set.plays || n < 1 || row.bgPlays?.isConnected)) return;
  row.bgIs = is;
  const end = $(':is(.main-trackList-rowSectionEnd,.lV1cvE2KvugregKjy9QB), [data-testid="tracklist-row"] > div:last-child', row) || row.lastElementChild;
  if (set.rings && end) {
    if (!box?.isConnected) { box = row.bgBox = el('span', 'bg-ring'); end.prepend(box); }
    box.innerHTML = ring(g);
    box.title = `${full(g)} goodness`;
  } else box?.remove();
  let p = row.bgPlays;
  if (set.plays && n > 0) {
    const line = artists[0]?.closest('span, div:not([role])') || link?.parentElement;
    if (!p?.isConnected && line) { p = row.bgPlays = el('span', 'bg-plays'); line.append(p); }
    if (p) { p.textContent = n === 1 ? '1 play' : full(n) + ' plays'; p.style.color = playTone(n); }
  } else p?.remove();
}
const pageArtist = () => /\/artist\//.test(location.pathname + (S.Platform?.History?.location?.pathname || '')) ? $('main h1, [data-testid="adaptiveEntityTitle"]')?.textContent : '';
let looked = 0;
const lookSoon = () => { if (looked || !alive) return; looked = requestAnimationFrame(() => { looked = 0; look(); }); };
// The washes of colour Spotify lays over the top of a page: as wide as the page, and coloured by hand in the page itself.
function washes() {
  const main = $(':is(.Root__main-view,.BPRPH_jrStQIw2m2qfDl)'), W = main?.offsetWidth || 0;
  if (!W) return;
  for (const e of $$('[style*="background-color"]:not(.bg-clear), [style*="--background-base"]:not(.bg-clear), [style*="background-image"]:not(.bg-clear)', main)) if (e.offsetWidth > W * 0.9 && !e.matches('button, a, img, :is(.main-cardImage-imageWrapper,.Xiae2jn2eol8jyVewKUD)')) e.classList.add('bg-clear');
}
const look = safely(() => { if (!alive) return; washes(); seatBars(); stirBars(); for (const r of rowsOf(document)) rowLook(r); glassLook(); seatChips(); seatButton(); });
function rowsStart() {
  const m = new MutationObserver(list => { // what we put in ourselves is nothing to look at again
    for (const x of list) { if (x.target.closest?.('.bg-ring, .bg-plays, .bg-chips, .bg-sheet, .bg-big, .bg-lenses, .bg-strip')) continue; for (const n of x.addedNodes) if (n.nodeType === 1 && !String(n.className?.baseVal ?? n.className).startsWith('bg-')) { lookSoon(); return; } if (x.type === 'characterData') { lookSoon(); return; } }
  });
  m.observe(document.body, { childList: true, subtree: true, characterData: true });
  undo.push(() => { m.disconnect(); cancelAnimationFrame(looked); for (const e of $$('.bg-ring, .bg-plays, .bg-chips, .bg-open')) e.remove(); for (const r of rowsOf(document)) { r.bgIs = r.bgBox = r.bgPlays = null; } for (const e of $$('.bg-bent')) { e.classList.remove('bg-bent'); e.style.removeProperty('--bg-lens'); } });
  watching.add(() => { lookSoon(); chips(); });
  onSet(() => { lookSoon(); chips(); });
  lookSoon();
}
let chipBox, flameChip, timeChip, gearChip;
function seatChips() {
  if (chipBox?.isConnected) return;
  const right = $(':is(.main-globalNav-contentRight,.B3yjcrtTwSgRgDPyWg4J), :is(.main-globalNav-buddyFeed,.pCgjy8l3fFzdpnTxfUro), [data-testid="user-widget-link"]') || $('[data-testid="global-nav-bar"]')?.lastElementChild, home = right?.matches(':is(.main-globalNav-contentRight,.B3yjcrtTwSgRgDPyWg4J)') ? right : right?.parentElement;
  if (!home) return;
  if (!chipBox) {
    chipBox = el('div', 'bg-chips');
    flameChip = el('button', 'bg-chip'); timeChip = el('button', 'bg-chip'); gearChip = el('button', 'bg-chip bg-gear');
    gearChip.innerHTML = svg(ICON.drop, 18); gearChip.title = gearChip.ariaLabel = 'BlackGlass settings';
    gearChip.onclick = () => sheet('settings'); flameChip.onclick = timeChip.onclick = () => sheet('stats');
    chipBox.append(flameChip, timeChip, gearChip);
  }
  home.prepend(chipBox);
  chips();
  glassLook();
}
function chips() {
  if (!chipBox) return;
  const s = streak(), t = secsOn(dayOf());
  flameChip.hidden = !set.on || !set.streak || !numbersReady; timeChip.hidden = !set.on || !set.today || !numbersReady;
  const a = svg(ICON.flame, 17) + `<b>${full(s.now)}</b>`, b = `<b>${long(t)}</b>`;
  flameChip.classList.toggle('lit', s.today); timeChip.style.setProperty('--part', clamp(t / GOAL, 0, 1));
  if (flameChip.innerHTML !== a) flameChip.innerHTML = a;
  if (timeChip.innerHTML !== b) timeChip.innerHTML = b;
  flameChip.title = `${full(s.now)} ${s.now === 1 ? 'day' : 'days'} in a row`; timeChip.title = 'Listened today';
}
function seatButton() {
  if ($('.bg-open')?.isConnected) return;
  const at = $(':is(.main-nowPlayingBar-extraControls,.Wd77zsAyau4UGFnxn60b)') || $(':is(.main-nowPlayingBar-right,._rXd41iaM5t1x5IDLxCJ) > div') || $(':is(.main-nowPlayingBar-right,._rXd41iaM5t1x5IDLxCJ)');
  if (!at) return;
  const b = el('button', 'bg-open');
  b.innerHTML = svg(ICON.big, 18); b.title = b.ariaLabel = 'Big player';
  b.onclick = () => bigShow(true);
  at.append(b);
}

// The big player: the cover, the words and the background, over the whole window.
const KINDS = ['Heat', 'Haze', 'Eclipse', 'Drift', 'Sweep', 'Halo', 'Pleats', 'Silk', 'Lens', 'Horizon', 'Shell'];
let big, B = {}, bigRaf = 0, words = null, wordsFor = '', dragging = false, paperFor = '';
function bigMake() {
  big = el('div', 'bg-big');
  big.setAttribute('role', 'dialog'); big.setAttribute('aria-label', 'Big player'); big.tabIndex = -1;
  big.innerHTML = `<div class="bg-paper"></div><button class="bg-x" title="Close" aria-label="Close">${svg(ICON.close, 22)}</button>
<div class="bg-side"><div class="bg-stage"><div class="bg-cover"><img alt=""><i></i></div></div>
<div class="bg-name"><div><h1></h1><p></p></div><span class="bg-ring"></span></div>
<div class="bg-line" role="slider" tabindex="0" aria-label="Where you are in the song"><i></i><b></b></div><div class="bg-times"><span></span><span></span></div>
<div class="bg-keys"><button data-bg="shuffle" title="Shuffle" aria-label="Shuffle">${svg(ICON.shuffle, 22)}</button><button data-bg="prev" title="Previous" aria-label="Previous">${svg(ICON.prev, 26)}</button><button data-bg="play" class="bg-pane" title="Play or pause" aria-label="Play or pause"></button><button data-bg="next" title="Next" aria-label="Next">${svg(ICON.next, 26)}</button><button data-bg="repeat" title="Repeat" aria-label="Repeat">${svg(ICON.repeat, 22)}</button></div></div>
<div class="bg-words"><div></div></div>`;
  B = { paper: $('.bg-paper', big), stage: $('.bg-stage', big), cover: $('.bg-cover', big), img: $('img', big), h1: $('h1', big), who: $('p', big), ring: $('.bg-ring', big), line: $('.bg-line', big), a: $('.bg-times span', big), b: $('.bg-times span:last-child', big), words: $('.bg-words > div', big), box: $('.bg-words', big) };
  for (const b of $$('[data-bg]', big)) B[b.dataset.bg] = b;
  const P = S.Player;
  $('.bg-x', big).onclick = () => bigShow(false);
  B.play.onclick = () => P.togglePlay(); B.next.onclick = () => P.next(); B.prev.onclick = () => P.back();
  B.shuffle.onclick = () => { P.toggleShuffle(); setTimeout(bigKeys, 120); }; B.repeat.onclick = () => { P.toggleRepeat(); setTimeout(bigKeys, 120); };
  const at = e => clamp((e.clientX - B.line.getBoundingClientRect().left) / B.line.offsetWidth, 0, 1);
  B.line.onpointerdown = e => { dragging = true; B.line.setPointerCapture(e.pointerId); B.line.classList.add('held'); seek(at(e), false); };
  B.line.onpointermove = e => { if (dragging) seek(at(e), false); };
  B.line.onpointerup = B.line.onpointercancel = e => { if (!dragging) return; dragging = false; B.line.classList.remove('held'); seek(at(e), true); };
  B.line.onkeydown = e => { const d = e.key === 'ArrowRight' ? 5000 : e.key === 'ArrowLeft' ? -5000 : 0; if (d) { e.preventDefault(); P.seek(clamp(P.getProgress() + d, 0, P.getDuration())); } };
  big.onpointermove = e => { if (!set.tilt) return; const r = B.stage.getBoundingClientRect(), x = clamp((e.clientX - r.left - r.width / 2) / r.width, -1, 1), y = clamp((e.clientY - r.top - r.height / 2) / r.height, -1, 1); B.cover.style.setProperty('--x', x.toFixed(3)); B.cover.style.setProperty('--y', y.toFixed(3)); };
  B.words.onclick = e => { const l = e.target.closest('[data-at]'); if (l && l.dataset.at !== '') { P.seek(+l.dataset.at); held = 0; } };
  B.box.addEventListener('wheel', () => { held = Date.now(); }, { passive: true });
  put(big, document.body);
}
let held = 0;
const seek = (k, now) => { const d = S.Player.getDuration(); showAt(k * d, d); if (now) S.Player.seek(k * d); };
const showAt = (p, d) => { B.line.style.setProperty('--at', d ? clamp(p / d, 0, 1) : 0); const a = fmt(p), b = fmt(d); if (B.a.textContent !== a) B.a.textContent = a; if (B.b.textContent !== b) B.b.textContent = b; };
function bigShow(on) {
  if (on === bigOpen) return;
  bigOpen = on;
  if (on) {
    if (!big) bigMake();
    bigSong(); bigKeys(); bigCover();
    document.documentElement.classList.add('bg-bigon');
    big.classList.add('open'); big.focus();
    const tick = () => { bigRaf = requestAnimationFrame(tick); const p = S.Player.getProgress(), d = S.Player.getDuration(); if (!dragging) showAt(p, d); follow(p); };
    tick();
    glassLook();
  } else { cancelAnimationFrame(bigRaf); big.classList.remove('open'); document.documentElement.classList.remove('bg-bigon'); }
}
function bigSong() {
  if (!big) return;
  const t = track();
  B.h1.textContent = titleOf(t) || 'Nothing playing';
  B.who.textContent = artistsOf(t).join(', ');
  const u = picture(t);
  if (u && B.img.dataset.of !== u) {
    B.img.dataset.of = u; B.img.src = u;
    const big = u.replace(/ab67616d[0-9a-f]{8}(?=[0-9a-f]{24})/, 'ab67616d000082c1'); // the one the record company sent in, up to 2000 wide
    if (big !== u) { const n = new Image(); n.src = big; n.decode().then(() => { if (B.img.dataset.of === u) B.img.src = big; }).catch(() => {}); }
  }
  B.img.hidden = !u;
  bigGood();
  bigWords(t);
}
const bigGood = () => { if (!big) return; const t = track(), k = t && keyOf(titleOf(t), artistsOf(t).join(', ')); B.ring.hidden = !k || !set.rings; if (k) { B.ring.innerHTML = ring(goodOf(k), 52); B.ring.title = `${full(goodOf(k))} goodness, ${full(playsOf(k))} plays`; } };
function bigKeys() {
  if (!big) return;
  const P = S.Player, i = svg(isPlaying() ? ICON.pause : ICON.play, 30);
  if (B.is !== i) { B.is = i; B.play.innerHTML = i; }
  B.cover.classList.toggle('still', !isPlaying());
  try { B.shuffle.classList.toggle('on', !!P.getShuffle()); const r = P.getRepeat(); B.repeat.classList.toggle('on', r > 0); B.repeat.dataset.one = r === 2 ? '1' : ''; } catch (e) {}
}
async function bigCover() { // a wallpaper of its own, if that's what was picked
  if (!big) return;
  const kind = KINDS.indexOf(set.player);
  big.classList.toggle('paper', set.player !== 'same');
  if (set.player === 'black' || set.player === 'same' || !songPic) { B.paper.replaceChildren(); paperFor = ''; return; }
  const u = songPic.u, h = 1100, w = clamp(Math.round(h * innerWidth / innerHeight), 600, 2400), is = [u, set.player, set.grain].join();
  if (paperFor === is) return;
  paperFor = is;
  const seed = [...u].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7), d = await work('draw', { px: songPic.px, kind: kind < 0 ? seed % KINDS.length : kind, w, h, grain: set.grain });
  if (!d || paperFor !== is) return;
  const box = el('div', 'bg-sheets');
  d.sheets.forEach((s, i) => { const c = document.createElement('canvas'); c.width = s.width; c.height = s.height; c.getContext('bitmaprenderer').transferFromImageBitmap(s); c.style.setProperty('--i', i); box.append(c); });
  const old = [...B.paper.children];
  B.paper.append(box);
  setTimeout(() => old.forEach(o => o.remove()), 900);
}

// ---- Words, in time with the music
async function bigWords(t) {
  const id = String(t?.uri || '').split(':').pop();
  if (wordsFor === id) return;
  wordsFor = id; words = null;
  B.words.replaceChildren(); B.box.classList.remove('some');
  if (!set.lyrics || !id || !String(t.uri).startsWith('spotify:track:')) { big.classList.add('nowords'); return; }
  let r = null;
  try { r = await S.CosmosAsync.get(`https://spclient.wg.spotify.com/color-lyrics/v2/track/${id}?format=json&vocalRemoval=false&market=from_token`); } catch (e) {}
  if (wordsFor !== id) return;
  const list = r?.lyrics?.lines || [];
  big.classList.toggle('nowords', !list.length);
  if (!list.length) return;
  const timed = r.lyrics.syncType === 'LINE_SYNCED' || r.lyrics.syncType === 'SYLLABLE_SYNCED';
  words = { timed, at: list.map(l => +l.startTimeMs || 0), now: -2 };
  B.words.replaceChildren(...list.map(l => { const p = el('p', '', l.words || '\u266a'); p.dataset.at = timed ? l.startTimeMs : ''; return p; }));
  B.box.classList.toggle('some', true); B.box.classList.toggle('timed', timed); B.box.scrollTop = 0;
}
function follow(p) {
  if (!words?.timed) return;
  let i = words.at.length - 1;
  while (i >= 0 && words.at[i] > p + 150) i--;
  if (i === words.now) return;
  words.now = i;
  const all = B.words.children;
  for (let j = 0; j < all.length; j++) { all[j].classList.toggle('on', j === i); all[j].classList.toggle('past', j < i); }
  const l = all[Math.max(0, i)];
  if (l && Date.now() - held > 3000) B.box.scrollTo({ top: l.offsetTop - B.box.clientHeight * 0.38, behavior: 'smooth' });
}
function playerStart() {
  const P = S.Player;
  if (!P?.addEventListener) return;
  const on = (n, f) => { const g = safely(f); P.addEventListener(n, g); undo.push(() => P.removeEventListener(n, g)); };
  on('songchange', () => { readCover(); bigSong(); bigKeys(); });
  on('onplaypause', bigKeys);
  listen(document, 'keydown', e => { if (e.key === 'Escape' && (sheetBox || bigOpen)) { e.stopPropagation(); if (sheetBox) shutSheet(); else bigShow(false); } }, true);
  onSet(k => { if (k === 'player' || k === 'grain') bigCover(); if (k === 'lyrics') { wordsFor = ''; if (big) bigSong(); } });
  watching.add(bigGood);
  let t; listen(window, 'resize', () => { clearTimeout(t); t = setTimeout(() => { paperFor = ''; if (bigOpen) bigCover(); }, 500); });
  undo.push(() => { cancelAnimationFrame(bigRaf); document.documentElement.classList.remove('bg-bigon'); });
  readCover();
}

// Our own two pages: Settings and Stats, on one sheet of glass.
let sheetBox = null, statSpan = 'all';
function shutSheet() { const s = sheetBox; sheetBox = null; if (!s) return; s.classList.remove('open'); setTimeout(() => s.remove(), 220); }
function sheet(page) {
  if (sheetBox) { const was = sheetBox.dataset.page; shutSheet(); if (was === page) return; }
  const b = sheetBox = el('div', 'bg-sheet');
  b.dataset.page = page;
  b.innerHTML = `<div class="bg-card" role="dialog" aria-label="BlackGlass"><header><button data-page="settings">Settings</button><button data-page="stats">Stats</button><button class="bg-x" title="Close" aria-label="Close">${svg(ICON.close, 20)}</button></header><main></main></div>`;
  b.onclick = e => { if (e.target === b) shutSheet(); };
  $('.bg-x', b).onclick = shutSheet;
  for (const t of $$('header [data-page]', b)) t.onclick = () => { b.dataset.page = t.dataset.page; fill(); };
  const fill = () => { for (const t of $$('header [data-page]', b)) t.classList.toggle('on', t.dataset.page === b.dataset.page); const m = $('main', b); m.replaceChildren(); m.scrollTop = 0; (b.dataset.page === 'stats' ? statsPage : settingsPage)(m); };
  put(b, document.body);
  fill();
  requestAnimationFrame(() => b.classList.add('open'));
}
undo.push(shutSheet);
const part = (m, name, note) => { const s = el('section'); s.append(el('h2', '', name)); if (note) s.append(el('p', 'note', note)); m.append(s); return s; };
function toggle(s, name, note, k) {
  const r = el('label', 'bg-row'), i = el('input');
  i.type = 'checkbox'; i.checked = !!set[k]; i.id = 'bg-' + k; i.onchange = () => change(k, i.checked);
  const t = el('span'); t.append(el('b', '', name)); if (note) t.append(el('small', '', note));
  r.append(t, i, el('em')); s.append(r);
}
function slide(s, name, k, a, b, words) {
  const r = el('label', 'bg-row bg-slide'), i = el('input'), v = el('small', 'v'), say = () => { v.textContent = words ? words(+i.value) : Math.round(i.value * 100) + '%'; i.style.setProperty('--at', (i.value - a) / (b - a)); };
  Object.assign(i, { type: 'range', min: a, max: b, step: (b - a) / 100, id: 'bg-' + k }); i.value = set[k];
  i.oninput = () => { say(); change(k, +i.value); }; say();
  r.append(el('b', '', name), i, v); s.append(r);
}
function button(s, name, f, cls = '') { const b = el('button', 'bg-btn ' + cls, name); b.onclick = safely(f); s.append(b); return b; }
function settingsPage(m) {
  let s = part(m, 'Background', 'It moves behind the whole app.');
  const grid = el('div', 'bg-looks'), cv = document.createElement('canvas');
  cv.width = 260; cv.height = 170; cv.dataset.keep = '1';
  let p = null; try { p = painter(cv); } catch (e) { oops(e); }
  for (const mood of [...MOODS].sort((a, b) => b.prism - a.prism)) {
    const b = el('button', 'bg-look'); b.setAttribute('aria-pressed', set.look === 'living:' + mood.id);
    if (p) { p(mood, 41, { tall: 1.1, dim: 0.95, calm: 0.2 }); const c = el('canvas'); c.width = 260; c.height = 170; c.getContext('2d').drawImage(cv, 0, 0); b.append(c); }
    b.append(el('span', '', mood.name));
    b.onclick = () => { change('look', 'living:' + mood.id); for (const x of grid.children) x.setAttribute('aria-pressed', x === b); };
    grid.append(b);
  }
  s.append(grid);
  setTimeout(() => cv.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext(), 50);
  toggle(s, "The song's colours", 'The same background, in the colours of whatever is playing.', 'song');
  slide(s, 'Speed', 'speed', 0, 3, v => v < 0.02 ? 'Still' : v.toFixed(1) + '\u00d7');
  slide(s, 'Grain', 'grain', 0, 2);
  slide(s, 'Brightness', 'bright', 0.4, 1.3);
  s = part(m, 'Glass');
  toggle(s, 'Glass panels', 'Off gives you plain dark ones.', 'glass');
  slide(s, 'How see-through', 'clear', 0, 1);
  toggle(s, 'Bend at the edges', 'Turn this off if scrolling ever feels slow.', 'bend');
  s = part(m, 'On your songs');
  toggle(s, 'Goodness rings', 'How much you like each song, going by how you listen.', 'rings');
  toggle(s, 'My plays', 'How often you played it, next to the artist.', 'plays');
  toggle(s, 'Streak at the top', '', 'streak');
  toggle(s, "Today's time at the top", '', 'today');
  s = part(m, 'Big player', 'Opens with the button next to the volume.');
  const pick = el('div', 'bg-pick');
  for (const [v, n] of [['same', 'Same as the app'], ['surprise', 'Surprise me'], ...KINDS.map(k => [k, k]), ['black', 'Black']]) { const b = el('button', '', n); b.setAttribute('aria-pressed', set.player === v); b.onclick = () => { change('player', v); for (const x of pick.children) x.setAttribute('aria-pressed', x === b); }; pick.append(b); }
  s.append(pick);
  toggle(s, 'Words', 'Lyrics beside the cover. Click a line to jump to it.', 'lyrics');
  toggle(s, 'Cover leans to the mouse', '', 'tilt');
  s = part(m, 'Your phone', 'On your phone: Settings, Back up settings, turn on "Include my stats", then Export. Bring that file here and the numbers match. Do it again any time for the newest ones.');
  const said = el('p', 'note', phone.at ? `Last brought over ${new Date(phone.at).toLocaleDateString()}: ${full(Object.values(phone.plays).reduce((a, b) => a + b, 0))} plays.` : 'Nothing brought over yet.'), f = el('input');
  f.type = 'file'; f.accept = '.json,application/json'; f.hidden = true;
  f.onchange = async () => { if (!f.files[0]) return; said.textContent = 'Reading\u2026'; try { said.textContent = `Done: ${full(await takePhone(f.files[0]))} plays brought over.`; } catch (e) { said.textContent = e.message; } f.value = ''; };
  button(s, 'Pick the file', () => f.click()); s.append(f, said);
  s = part(m, 'BlackGlass ' + VERSION, 'It keeps itself up to date.');
  toggle(s, 'BlackGlass on', "Off shows Spotify the way it was. It keeps counting.", 'on');
  button(s, 'Put every setting back', () => { change({ ...DEF }); sheetBox && $('main', sheetBox).replaceChildren(); settingsPage($('main', sheetBox)); });
  button(s, 'Copy a report', async e => { const t = report(); try { await navigator.clipboard.writeText(t); } catch (x) { S.Platform?.ClipboardAPI?.copy?.(t); } S.showNotification?.('Report copied. Paste it to Claude.'); });
}
const report = () => [`BlackGlass for the computer ${VERSION}`, `Spotify ${S.Platform?.version || S.Platform?.PlatformData?.client_version_triple || '?'}, Spicetify ${S.Config?.version || '?'}, window ${innerWidth}x${innerHeight} at ${devicePixelRatio}`,
  `Background: ${paint ? 'drawing' : 'not drawing'} ${backWhy} at ${Math.round(res * 100)}%`, `Seen: rows ${rowsOf(document).length}, rings ${$$('.bg-ring').length}, plays ${$$('.bg-plays').length}, chips ${!!chipBox?.isConnected}, big player button ${!!$('.bg-open')}, bent ${$$('.bg-bent').length}, lenses ${lenses.size}`,
  `Numbers: ready ${numbersReady}, phone ${Object.keys(phone.plays).length} songs, here ${Object.keys(here.plays).length}`, `Settings: ${JSON.stringify(set)}`, log.length ? 'Went wrong:\n' + log.join('\n') : 'Nothing went wrong', 'Page: ' + [['Root__globalNav', ':is(.Root__globalNav,.EmXZMILXH0bP7U461Va6)'], ['Root__nav-bar', ':is(.Root__nav-bar,.nWqHVdNL4CdxyvxYNFI8)'], ['Root__main-view', ':is(.Root__main-view,.BPRPH_jrStQIw2m2qfDl)'], ['Root__right-sidebar', ':is(.Root__right-sidebar,.dMf_PkfPVTEuSmc11MZp)'], ['Root__now-playing-bar', ':is(.Root__now-playing-bar,.G0r21Xb5HbCgpzJwqiev)'], ['main-nowPlayingBar-container', ':is(.main-nowPlayingBar-container,.TDRmHQO0LVotUz4Mzi2d)'], ['main-nowPlayingBar-extraControls', ':is(.main-nowPlayingBar-extraControls,.Wd77zsAyau4UGFnxn60b)'], ['main-globalNav-contentRight', ':is(.main-globalNav-contentRight,.B3yjcrtTwSgRgDPyWg4J)'], ['main-yourLibraryX-library', ':is(.main-yourLibraryX-library,.U8pWs66XaNepy9_eLqLk)'], ['main-trackList-rowSectionEnd', ':is(.main-trackList-rowSectionEnd,.lV1cvE2KvugregKjy9QB)']].map(([n, c]) => `${n} ${$$(c).length}`).join(', ')].join('\n');
function statsPage(m) {
  const t = totals(), s = streak(), today = dayOf(), all = new Set([...Object.keys(phone.days), ...Object.keys(here.days)].map(Number)), secs = [...all].reduce((a, d) => a + secsOn(d), 0);
  const top = el('div', 'bg-facts');
  for (const [n, w] of [[full(t.plays), 'plays'], [long(secs), 'listened'], [long(secsOn(today)), 'today'], [full(s.now), s.now === 1 ? 'day in a row' : 'days in a row'], [full(s.best), 'your longest'], [full(t.songs.length), 'songs']]) { const d = el('div'); d.append(el('b', '', n), el('span', '', w)); top.append(d); }
  m.append(top);
  let p = part(m, 'The last 30 days');
  const bars = el('div', 'bg-bars'), most = Math.max(3600, ...Array.from({ length: 30 }, (_, i) => secsOn(today - i)));
  for (let i = 29; i >= 0; i--) { const v = secsOn(today - i), b = el('i'); b.style.setProperty('--h', v / most); b.title = `${new Date((today - i) * 864e5).toLocaleDateString(undefined, { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric' })}: ${long(v)}`; if (v >= GOAL) b.className = 'full'; bars.append(b); }
  p.append(bars);
  if (!t.plays) { p.append(el('p', 'note', 'Play something, or bring your phone\u2019s numbers over in Settings.')); return; }
  const two = el('div', 'bg-two'); m.append(two);
  p = part(two, 'Songs');
  t.songs.slice(0, 50).forEach((x, i) => { const r = el('button', 'bg-song'), w = el('span'); w.append(el('b', '', x.title), el('small', '', x.artist)); const n = el('em', '', full(x.n)); n.style.color = playTone(x.n); const g = el('i'); g.innerHTML = ring(x.good, 32); r.append(el('u', '', i + 1), w, n, g); r.onclick = () => { if (x.uri) S.Player.playUri?.(x.uri); else { go('/search/' + encodeURIComponent(x.title + ' ' + x.artist)); shutSheet(); } }; r.title = x.uri ? 'Play' : 'Look it up'; p.append(r); });
  p = part(two, 'Artists');
  t.artists.slice(0, 50).forEach((x, i) => { const r = el('button', 'bg-song'), w = el('span'); w.append(el('b', '', x.name)); const n = el('em', '', full(x.n)); n.style.color = playTone(x.n / 4); r.append(el('u', '', i + 1), w, n); r.onclick = () => { go('/search/' + encodeURIComponent(x.name) + '/artists'); shutSheet(); }; p.append(r); });
}

// Bars that stay where they are while songs run under them: the one with the playlist's name, the one with Title and Album, Home's chips, the
// top of the panel on the right. Clear glass would let the songs show through the words, so these show the living background itself, the very
// same dots that are behind the app anyway: whatever runs under them is simply gone, with a soft edge.
const bars = new Map(), sheetsRead = new WeakSet(), found = { stick: new Set([':is(.main-trackList-trackListHeader,.Xp7YNxp0N6EZVhN4bZVt)']), dark: new Set(), head: new Set(), floor: new Set(), tile: new Set(), warm: new Set(), rest: new Set(), pop: new Set() };
const ON_PAGES = ':not(select,input,option,textarea,button,img,[role="menu"],[role="menu"] *,[role="dialog"],[role="dialog"] *,[role="listbox"],[role="listbox"] *,.bg-bar,.bg-clear)';
let still = 0, moreCss; // how many more looks until everything has settled
const stirBars = () => { still = 14; };
// Spotify's class names change with every version, what they do doesn't. So its own style sheets are asked which things stick.
function readSheets() {
  let fresh = false;
  // its flat grey boxes: on pages they're glass here (with Spicetify the same greys go by names)
  const grey = (name, s) => {
    const c = s.getPropertyValue('background-color') || s.getPropertyValue('background'), m = /^rgb\((\d+), \1, \1\)$/.exec(c), n = /^var\(--spice-(main|player|card|main-elevated|highlight|highlight-elevated|tab-active)\)$/.exec(c);
    if (!n && !(m && m[1] >= 17 && m[1] <= 56)) return;
    if (/absolute|fixed|sticky/.test(s.position)) return; // something that lies on top of the page needs its own ground
    found[/:hover/.test(name) ? 'warm' : /:(focus|active)/.test(name) ? 'rest' : (n ? n[1] === 'main' : +m[1] < 20) ? 'floor' : 'tile'].add(name);
    fresh = true;
  };
  // lists and boxes that open over the page. With see-through colours you'd read both at once
  const pop = (name, s) => {
    if (!/absolute|fixed/.test(s.position) || !s.zIndex || !s.maxHeight || s.maxHeight === 'none' || !/var\(--background-(base|elevated|tinted)/.test(s.getPropertyValue('background-color') || s.getPropertyValue('background'))) return;
    found.pop.add(name); fresh = true;
  };
  const walk = rules => {
    for (const r of rules) {
      const s = r.style, name = r.selectorText;
      if (s && name && !/:(before|after)/.test(name)) {
        if (s.position === 'sticky') { found.stick.add(name); fresh = true; }
        if (/ 0px 6px 10px/.test(s.boxShadow)) { found.dark.add(name); fresh = true; }
        if (/npv-scroll/.test(s.getPropertyValue('animation-timeline'))) { found.head.add(name); fresh = true; }
      }
      if (s && name && !/::|:(before|after|not|is|where)/.test(name)) { grey(name, s); pop(name, s); }
      if (r.cssRules?.length) walk(r.cssRules);
    }
  };
  for (const sheet of document.styleSheets) {
    if (sheetsRead.has(sheet) || sheet.ownerNode?.classList?.contains('bg-style')) continue;
    let rules = null;
    try { rules = sheet.cssRules; } catch (e) { sheetsRead.add(sheet); continue; } // from somewhere else, and not ours to read
    if (!rules.length) continue; // still on its way
    sheetsRead.add(sheet);
    walk(rules);
  }
  if (!fresh) return;
  if (!moreCss) moreCss = put(el('style', 'bg-style'), document.head);
  const rule = (names, css, where = ['']) => [...names].flatMap(s => s.split(',')).map(x => x.trim()).filter(x => x && !/^(html|body|\d|from|to)\b/.test(x)).map(x => where.map(w => '.bg-on ' + w + x + (w && ON_PAGES)).join(',') + '{' + css + '}').join('\n');
  const pages = [':is(.Root__main-view,.BPRPH_jrStQIw2m2qfDl) ', ':is(.Root__right-sidebar,.dMf_PkfPVTEuSmc11MZp) '];
  moreCss.textContent = [rule(found.pop, 'background:#17171d!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),0 16px 48px rgba(0,0,0,.6)!important'), rule(found.dark, 'box-shadow:none!important'), // the shadows under bars
    rule(found.floor, 'background:none!important', pages), rule(found.tile, 'background:rgba(255,255,255,.065)!important', pages), rule(found.warm, 'background:rgba(255,255,255,.12)!important', pages)].join('\n');
}
function bar(e, kind) {
  let b = bars.get(e);
  if (b?.box.isConnected) return;
  if (!b) {
    const box = el('div', 'bg-strip ' + kind), cv = el('canvas');
    box.setAttribute('aria-hidden', 'true');
    box.append(cv);
    bars.set(e, b = { e, kind, box, cv, g: cv.getContext('2d', { alpha: false }), on: false, look: '' });
  }
  e.classList.add('bg-bar');
  e.append(b.box);
  stirBars();
}
const scrollerOf = e => { for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p; return null; };
function seatBars() {
  readSheets();
  const main = $(':is(.Root__main-view,.BPRPH_jrStQIw2m2qfDl)'), W = main?.offsetWidth || 0;
  if (W) {
    const top = $('[data-testid="topbar"]', main), under = top && ($(':is(.main-topBar-background,.dtiw0OaK6989RIhzPa0d)', top) || [...top.children].find(c => getComputedStyle(c).position === 'absolute'));
    if (under) bar(under, 'top');
    if (found.stick.size) for (const e of $$([...found.stick].join(','), main)) if (e.offsetWidth > W * 0.8 && e.offsetHeight > 20 && e.offsetHeight < 150 && (bars.has(e) || getComputedStyle(e).top !== 'auto')) bar(e, 'stick');
  }
  if (found.head.size) for (const panel of $$('[data-npv-root]')) for (const e of $$([...found.head].join(','), panel)) if (e.offsetWidth > 150 && e.offsetWidth > panel.offsetWidth * 0.8 && e.offsetHeight < 150) bar(e, 'panel');
  for (const [e, b] of bars) if (!e.isConnected) { b.box.remove(); bars.delete(e); }
}
function placeBars() {
  still--;
  const all = [...bars.values()];
  for (const b of all) {
    const r = b.e.getBoundingClientRect();
    b.y0 = r.top; b.y1 = r.bottom; b.x0 = r.left;
    if (b.kind === 'top') { b.on = r.width > 0 && (b.e.style.opacity === '' || +b.e.style.opacity > 0.01); continue; }
    if (!b.roll?.isConnected) b.roll = b.kind === 'panel' ? $('[data-overlayscrollbars-viewport]', b.e.closest('[data-npv-root]')) : scrollerOf(b.e);
    const s = b.roll;
    b.on = !!s && r.width > 0 && s.scrollTop > 2 && (b.kind === 'panel' || r.top <= s.getBoundingClientRect().top + (parseFloat(getComputedStyle(b.e).top) || 0) + 1.5);
  }
  for (const b of all) if (b.kind === 'top' && b.on && all.some(o => o !== b && o.kind === 'stick' && o.on && o.y0 < b.y1 - 8 && o.y1 > b.y0 + 8)) b.on = false; // never over another bar
  for (const b of all) {
    const soft = !all.some(o => o !== b && o.on && Math.abs(o.y0 - b.y1) < 8 && Math.abs(o.x0 - b.x0) < 60);
    if (b.on !== b.was) { b.was = b.on; b.box.classList.toggle('on', b.on); }
    if (soft !== b.soft) { b.soft = soft; b.box.classList.toggle('soft', soft); }
    if (b.on) b.r = b.box.getBoundingClientRect();
  }
}
function drawBars() { // straight after the background itself, so both always show the same moment
  if (!bars.size) return;
  if (still > 0) placeBars();
  const k = back.width / innerWidth, q = back.height / innerHeight;
  for (const b of bars.values()) {
    if (!b.on || !b.r) continue;
    const r = b.r, x = Math.max(0, Math.floor(r.left * k)), y = Math.max(0, Math.floor(r.top * q)), w = Math.min(back.width, Math.ceil(r.right * k)) - x, h = Math.min(back.height, Math.ceil(r.bottom * q)) - y;
    if (w < 2 || h < 2) continue;
    if (b.cv.width !== w || b.cv.height !== h) { b.cv.width = w; b.cv.height = h; }
    const at = `left:${(x / k - r.left).toFixed(3)}px;top:${(y / q - r.top).toFixed(3)}px;width:${w / k}px;height:${h / q}px`;
    if (b.look !== at) b.cv.style.cssText = b.look = at;
    b.g.drawImage(back, x, y, w, h, 0, 0, w, h);
  }
}
// Windows darkens the corner with its own three buttons to a little under a half. Brightening what's behind it by as much makes the box go away.
let corner;
function seatCorner() {
  const windows = S.Platform?.PlatformData?.os_name === 'windows' || /Windows/.test(navigator.userAgent) && !/open\.spotify/.test(location.host);
  if (!windows) return;
  if (!corner?.isConnected) corner = put(el('div', 'bg-corner'), document.body);
  const zoom = parseFloat(getComputedStyle($('[data-testid="root"]') || document.body).getPropertyValue('--zoom-level')) / 100 || 1;
  corner.style.cssText = `width:${135 / zoom}px;height:${64 / zoom}px`;
  corner.hidden = !!document.fullscreenElement;
}
function barsStart() {
  listen(document, 'scroll', stirBars, { capture: true, passive: true });
  listen(window, 'resize', () => { stirBars(); seatCorner(); });
  listen(document, 'fullscreenchange', seatCorner);
  every(3000, seatCorner);
  seatCorner();
  onSet(stirBars);
  undo.push(() => { for (const b of bars.values()) { b.box.remove(); b.e.classList.remove('bg-bar'); } bars.clear(); });
}

const css = put(el('style', 'bg-style'), document.head);
css.textContent = CSS_TEXT;
document.documentElement.classList.add('bg-here');
undo.push(() => { document.documentElement.classList.remove('bg-here'); for (const e of $$('.bg-clear')) e.classList.remove('bg-clear'); });
for (const f of [barsStart, backStart, rowsStart, listeningStart, playerStart, () => { numbersStart().catch(oops); }]) safely(f)();
return { version: VERSION, report, take: takePhone, show: bigShow, page: sheet, stop() { try { ended(); save(); } catch (e) {} alive = false; for (const f of undo.splice(0).reverse()) try { f(); } catch (e) {} } };

})()