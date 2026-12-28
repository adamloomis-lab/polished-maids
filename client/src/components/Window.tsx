// The signature: a filthy kitchen on the glass, the same kitchen spotless behind it.
// Without JavaScript or with reduced motion it is a still before and after.
// main.ts takes over from there. Both pictures are rendered from one model by scripts/kitchen.mjs.
const shape = "M330 0L660 250V330H600V930H60V330H0V250Z";
const sizes = "(max-width: 860px) 74vw, 36vw";
const set = (state: string, type: string) => `/img/kitchen-${state}-480.${type} 480w, /img/kitchen-${state}-960.${type} 960w`;
export const Window = () => (
  <div className="window" data-window>
    <div className="glass" data-glass>
      <picture>
        <source type="image/avif" srcSet={set("clean", "avif")} sizes={sizes} />
        <img src="/img/kitchen-clean-960.webp" srcSet={set("clean", "webp")} sizes={sizes} width="660" height="930" alt="Illustration: a house with a filthy kitchen being wiped spotless, and a dog who has seen it all" fetchPriority="high" />
      </picture>
      <picture>
        <source type="image/avif" srcSet={set("dirty", "avif")} sizes={sizes} />
        <img className="grime" data-grime src="/img/kitchen-dirty-960.webp" srcSet={set("dirty", "webp")} sizes={sizes} width="660" height="930" alt="" fetchPriority="high" />
      </picture>
      <canvas data-wipe aria-hidden="true" />
      <i className="shine" />
    </div>
    <svg className="frame" viewBox="-30 -30 720 1010" aria-hidden="true">
      <path d={shape} fill="none" stroke="#fff" strokeWidth="34" strokeLinejoin="round" />
      <rect x="14" y="922" width="632" height="38" rx="8" fill="#fff" />
    </svg>
    <svg className="squeegee" data-tool viewBox="0 0 200 250" aria-hidden="true">
      <rect x="4" y="0" width="192" height="13" rx="5" fill="#1F3654" />
      <path d="M8 17H192Q190 40 150 44L124 50Q116 54 116 68V236Q116 250 100 250T84 236V68Q84 54 76 50L50 44Q10 40 8 17Z" fill="#607DA4" />
      <rect x="92" y="96" width="16" height="120" rx="8" fill="#fff" opacity=".35" />
    </svg>
  </div>
);
