// The signature: a filthy kitchen on the glass, the same kitchen spotless behind it.
// Without JavaScript or with reduced motion it is a still before and after.
// main.ts takes over from there, and brings in the living room and the bathroom once the
// kitchen is on its way to clean. All of it is rendered from models by scripts/kitchen.mjs.
const shape = "M330 0L660 250V330H600V930H60V330H0V250Z";
const sizes = "(max-width: 860px) 74vw, 36vw";
const set = (state: string, type: string) => `/img/kitchen-${state}-480.${type} 480w, /img/kitchen-${state}-960.${type} 960w`;
export const Window = () => (
  <div className="window" data-window>
    <div className="glass" data-glass>
      <div className="strip" data-strip><div className="room on">
      <picture>
        <source type="image/avif" srcSet={set("clean", "avif")} sizes={sizes} />
        <img src="/img/kitchen-clean-960.webp" srcSet={set("clean", "webp")} sizes={sizes} width="660" height="930" alt="Illustration: a house with a filthy kitchen being wiped spotless, and a dog who has seen it all" fetchPriority="high" />
      </picture>
      <picture>
        <source type="image/avif" srcSet={set("dirty", "avif")} sizes={sizes} />
        <img className="grime" data-grime src="/img/kitchen-dirty-960.webp" srcSet={set("dirty", "webp")} sizes={sizes} width="660" height="930" alt="" fetchPriority="high" />
      </picture>
      </div></div>
      <canvas data-wipe aria-hidden="true" />
      <i className="shine" />
    </div>
    <svg className="frame" viewBox="-30 -30 720 1010" aria-hidden="true">
      <path d={shape} fill="none" stroke="#fff" strokeWidth="34" strokeLinejoin="round" />
      <rect x="14" y="922" width="632" height="38" rx="8" fill="#fff" />
    </svg>
    <span className="squeegee" data-tool aria-hidden="true"><img src="/img/wiper.webp" width="440" height="499" alt="" /></span>
  </div>
);
