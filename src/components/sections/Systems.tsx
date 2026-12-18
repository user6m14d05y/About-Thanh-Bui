import type { CSSProperties } from "react";
import { TechIcon } from "@/components/icons/TechIcon";
import { BrandMark } from "@/components/layout/Nav";
import { useTheme } from "@/hooks/use-theme";
import { useI18n } from "@/i18n";

const CLIENT_NODES = [
  { name: "Nuxt", sub: "SSR" },
  { name: "Vue.js", sub: "SPA" },
  { name: "React", sub: "UI" },
] as const;

const INFRA_NODES = [
  { name: "Redis", sub: "Cache" },
  { name: "MySQL", sub: "ACID" },
  { name: "Docker", sub: "VPS" },
] as const;

function CheckBullet() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m4 9.5 3.2 3.2L14 5.8" />
    </svg>
  );
}

export default function Systems() {
  const { t, locale } = useI18n();
  const { theme } = useTheme();

  const paintingPalette =
    theme === "dark"
      ? '{"bg":"#161d24","surface":"#24313d","accent":"#389e73"}'
      : '{"bg":"#adb9bf","surface":"#d9e0e3","accent":"#c49a6c"}';

  const skyPalette =
    theme === "dark"
      ? '{"bg":"#131c26","surface":"#1d2b3a","accent":"#3b88ad"}'
      : '{"bg":"#c6d3df","surface":"#dfe7ef","accent":"#6287a5"}';

  const sagePalette =
    theme === "dark"
      ? '{"bg":"#141f1a","surface":"#1e3027","accent":"#43a678"}'
      : '{"bg":"#cdd6c6","surface":"#e2e8dd","accent":"#5c876c"}';

  const pipePoints =
    locale === "vi"
      ? [
          "Tự động build image Docker Compose độc lập cho từng dịch vụ API và SSR.",
          "Migration cơ sở dữ liệu có rollback an toàn trước khi mở luồng truy cập mới.",
          "Reverse proxy Nginx & Caddy tự động gia hạn TLS/HTTPS và nén tài nguyên.",
        ]
      : [
          "Isolated Docker Compose service builds for stateless APIs and SSR frontends.",
          "Rollback-safe database migrations run and verify before traffic switches over.",
          "Nginx & Caddy reverse proxies handle automatic TLS certificates and asset caching.",
        ];

  return (
    <section id="systems" className="section section-rule">
      <div className="wrap">
        <div className="eyebrow">
          <span>02</span>
          <span aria-hidden="true">·</span>
          <span>{locale === "vi" ? "KIẾN TRÚC & VẬN HÀNH" : "SYSTEMS & DELIVERY"}</span>
        </div>
        <h2 className="h2-runon mt-3">
          {t.systems.heading} <span className="muted">{t.systems.headingMuted}</span>
        </h2>

        {/* Row 1: 2-Up Architectural Cards (Diff Review + 4-Layer Hub Diagram) */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {/* Card 1: Webhook Signature Verification (diff-review fragment, held still at rest, plays on hover) */}
          <article className="card card--row">
            <h3>{t.systems.diffCard.title}</h3>
            <p>{t.systems.diffCard.body}</p>

            <div
              className="panel"
              data-fx="painterly-landscape"
              data-fx-palette={paintingPalette}
              style={
                {
                  "--p-h": "clamp(280px, 24vw, 336px)",
                  "--vx": "46%",
                  "--vy": "58%",
                } as CSSProperties
              }
            >
              <div className="stage stage--fade-br">
                <div
                  className="at-corner"
                  style={{ "--ax": "22px", "--ay": "22px" } as CSSProperties}
                >
                  <div key={locale} className="ui ui-panel ui-diff" data-ui="diff-review">
                    <div className="ui-diff__head">
                      <svg className="ui-icon ui-diff__fold" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="m4.5 6.25 3.5 3.5 3.5-3.5" />
                      </svg>
                      <span className="ui-diff__tool" aria-hidden="true">
                        <img src="/taste/ui/icons/typescript.svg" alt="" />
                      </span>
                      <span className="ui-diff__repo">oceansport/api</span>
                      <i className="ui-diff__slash" aria-hidden="true">
                        /
                      </i>
                      <span className="ui-diff__path">
                        <span className="ui-diff__dir">payments/</span>
                        <b>sepay.ts</b>
                      </span>
                      <span className="ui-spacer" />
                      <span className="ui-diff__stat">
                        <b className="is-add">
                          <span className="ui-diff__was">+2</span>
                          <span className="ui-diff__now">+3</span>
                        </b>
                        <b className="is-del">
                          <span className="ui-diff__was">&minus;1</span>
                          <span className="ui-diff__now">&minus;2</span>
                        </b>
                        <span className="ui-diff__bar" aria-hidden="true">
                          <i className="is-add" />
                          <i className="is-add" />
                          <i className="is-add" />
                          <i className="is-del" />
                        </span>
                      </span>
                    </div>
                    <div className="ui-diff__hunk">
                      <span>@@ -24,7 +24,8 @@</span>{" "}
                      <em className="ui-diff__sig">async function verifySepayQr(req) &#123;</em>
                    </div>
                    <div className="ui-diff__lines">
                      <div className="ui-diff__ln">
                        <i>24</i>
                        <i>24</i>
                        <span className="ui-diff__code" data-i="1">
                          <span className="ui-diff__ind">{"  "}</span>
                          <span className="k">const</span> sig = req.headers[
                          <span className="s">&quot;x-sepay-token&quot;</span>];
                        </span>
                      </div>
                      <div className="ui-diff__ln is-target" data-diff-target>
                        <i>25</i>
                        <i>25</i>
                        <span className="ui-diff__code" data-i="1">
                          <span className="ui-diff__ind">{"  "}</span>
                          <span className="k">if</span> (
                          <mark className="ui-diff__w">sig !== env.SEPAY_KEY</mark>) &#123;
                        </span>
                      </div>
                      <div className="ui-diff__sug" data-diff-sug>
                        <div className="ui-diff__ln is-add">
                          <i />
                          <i>25</i>
                          <span className="ui-diff__code" data-i="1">
                            <span className="ui-diff__ind">{"  "}</span>
                            <span className="k">if</span> (!
                            <mark className="ui-diff__w">
                              <span className="f">timingSafeEqual</span>(sig, env.SEPAY_KEY)
                            </mark>
                            ) &#123;
                          </span>
                        </div>
                      </div>
                      <div className="ui-diff__thread">
                        <div className="ui-diff__by">
                          <span className="ui-avatar" data-tone="3">
                            TB
                          </span>
                          <span className="ui-diff__name">thanhbt</span>
                          <span className="ui-diff__time">1m</span>
                          <span className="ui-spacer" />
                          <span className="ui-diff__act" data-diff-act>
                            <button
                              className="ui-btn ui-btn--sm ui-diff__apply"
                              type="button"
                              tabIndex={-1}
                              data-diff-apply
                            >
                              <span className="ui-diff__lbl">{t.systems.diffCard.applyBtn}</span>
                              <i className="ui-diff__spin" aria-hidden="true" />
                            </button>
                            <span className="ui-chip ui-diff__done">
                              <svg viewBox="0 0 16 16" aria-hidden="true">
                                <path
                                  d="m4 8.4 2.6 2.6L12 5.4"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              {t.systems.diffCard.appliedChip}
                            </span>
                          </span>
                        </div>
                        <div className="ui-diff__msg">{t.systems.diffCard.comment}</div>
                      </div>
                      <div className="ui-diff__ln">
                        <i>26</i>
                        <i>26</i>
                        <span className="ui-diff__code" data-i="2">
                          <span className="ui-diff__ind">{"    "}</span>
                          <span className="k">return</span> res.<span className="f">status</span>(
                          <span className="n">401</span>).<span className="f">end</span>();
                        </span>
                      </div>
                      <div className="ui-diff__ln is-add">
                        <i />
                        <i>27</i>
                        <span className="ui-diff__code" data-i="1">
                          <span className="ui-diff__ind">{"  "}</span>&#125;{" "}
                          <span className="k">await</span> db.<span className="f">markPaid</span>
                          (req.orderId);
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Card 2: 4-Layer Node-and-Line Architecture Hub */}
          <article className="card card--row">
            <h3>{t.systems.hubCard.title}</h3>
            <p>{t.systems.hubCard.body}</p>

            <div
              className="panel"
              data-fx="gradient-mesh"
              data-fx-palette={skyPalette}
              style={
                {
                  "--p-h": "clamp(280px, 24vw, 336px)",
                  "--vx": "50%",
                  "--vy": "52%",
                } as CSSProperties
              }
            >
              <div
                role="img"
                aria-label={t.systems.hubCard.aria}
                className="relative z-10 flex h-full min-h-[280px] items-center justify-between px-4 py-6 sm:px-8"
              >
                {/* Precision Cubic Bezier Spokes + Animated Data Packets */}
                <svg
                  viewBox="0 0 480 240"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {[
                    "M 84 48 C 168 48, 168 120, 240 120",
                    "M 84 120 L 240 120",
                    "M 84 192 C 168 192, 168 120, 240 120",
                    "M 240 120 C 312 120, 312 48, 396 48",
                    "M 240 120 L 396 120",
                    "M 240 120 C 312 120, 312 192, 396 192",
                  ].map((d, idx) => (
                    <g key={idx}>
                      <path
                        d={d}
                        fill="none"
                        stroke={theme === "dark" ? "rgba(242,242,239,0.22)" : "rgba(15,15,14,0.2)"}
                        strokeWidth="1.4"
                      />
                      <path
                        d={d}
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="hub-pulse"
                        style={{ animationDelay: `${idx * -0.45}s` }}
                      />
                    </g>
                  ))}
                </svg>

                {/* Left Column: Browser / SSR Frontends */}
                <div className="relative z-10 flex flex-col gap-3.5">
                  {CLIENT_NODES.map((node) => (
                    <div
                      key={node.name}
                      className="flex items-center gap-2.5 rounded-[11px] border border-[var(--line)] bg-[var(--card)] px-2.5 py-2 shadow-sm"
                    >
                      <span className="brand-tile !h-7 !w-7">
                        <TechIcon name={node.name} className="h-4 w-4" />
                      </span>
                      <div className="pr-1 leading-tight">
                        <div className="text-[12.5px] font-medium text-[var(--ink)]">
                          {node.name}
                        </div>
                        <div className="font-mono text-[10.5px] text-[var(--muted)]">
                          {node.sub}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Center Hub: Stateless API & Auth Core */}
                <div className="relative z-10 flex flex-col items-center rounded-[16px] border border-[var(--line-strong)] bg-[var(--card)] px-3.5 py-3.5 text-center shadow-md sm:px-5">
                  <BrandMark className="h-8 w-8" />
                  <span className="mt-2 font-mono text-[12px] font-medium text-[var(--ink)]">
                    API Core
                  </span>
                  <span className="mt-0.5 font-mono text-[10.5px] text-[var(--muted)]">
                    Laravel · Express
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    TLS · JWT
                  </span>
                </div>

                {/* Right Column: Cache, Database & Containers */}
                <div className="relative z-10 flex flex-col gap-3.5">
                  {INFRA_NODES.map((node) => (
                    <div
                      key={node.name}
                      className="flex items-center gap-2.5 rounded-[11px] border border-[var(--line)] bg-[var(--card)] px-2.5 py-2 shadow-sm"
                    >
                      <span className="brand-tile !h-7 !w-7">
                        <TechIcon name={node.name} className="h-4 w-4" />
                      </span>
                      <div className="pr-1 leading-tight">
                        <div className="text-[12.5px] font-medium text-[var(--ink)]">
                          {node.name}
                        </div>
                        <div className="font-mono text-[10.5px] text-[var(--muted)]">
                          {node.sub}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Row 2: Wide Split Feature Card — Automated CI/CD Pipeline Board */}
        <article className="card card--split mt-5">
          <div className="card__body">
            <span className="font-mono text-[12px] text-[var(--muted)]">
              CI/CD · GITHUB ACTIONS + DOCKER
            </span>
            <h3 className="card__title mt-2 !text-[22px] !leading-[1.28]">
              {t.systems.pipeCard.title}
            </h3>
            <p className="card__text">{t.systems.pipeCard.body}</p>
            <ul className="card__points">
              {pipePoints.map((pt) => (
                <li key={pt}>
                  <CheckBullet />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="panel !min-h-[360px]"
            data-fx="gradient-mesh"
            data-fx-palette={sagePalette}
            style={{ "--vx": "50%", "--vy": "52%" } as CSSProperties}
          >
            <div className="stage">
              <div className="at-center w-[calc(100%-36px)] max-w-[540px]">
                <div
                  key={locale}
                  className="ui ui-panel ui-pipe !w-full"
                  data-ui="pipeline-board"
                  data-ui-loop
                >
                  <div className="ui-pipe__head">
                    <svg className="ui-icon ui-pipe__branch" viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="4.5" cy="3.5" r="1.5" />
                      <circle cx="4.5" cy="12.5" r="1.5" />
                      <circle cx="11.5" cy="5" r="1.5" />
                      <path d="M4.5 5v6M11.5 6.5c0 2.6-2.2 3.6-5.6 4.6" />
                    </svg>
                    <span className="ui-pipe__repo">user6m14d05y/tech-blog</span>
                    <i className="ui-pipe__slash">/</i>
                    <code className="ui-pipe__ref">main</code>
                    <span className="ui-pipe__run">#184</span>
                    <span className="ui-spacer" />
                    <span className="ui-pipe__total">
                      <svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="8" cy="8.5" r="5.5" />
                        <path d="M8 5.5v3l2 1.25M6.5 1.75h3" />
                      </svg>
                      <span data-pipe-total>54s</span>
                    </span>
                    <span
                      className="ui-chip ui-chip--ink ui-chip--live ui-pipe__chip"
                      data-pipe-chip
                      data-done={t.systems.pipeCard.passedChip}
                    >
                      {t.systems.pipeCard.runningChip}
                    </span>
                  </div>

                  <div className="ui-pipe__commit">
                    <span className="ui-avatar" data-tone="3">
                      TB
                    </span>
                    <span className="ui-pipe__msg">{t.systems.pipeCard.commitMsg}</span>
                    <code className="ui-pipe__sha">9d4c2a1</code>
                    <button
                      className="ui-btn ui-btn--ghost ui-btn--sm ui-pipe__btn"
                      type="button"
                      tabIndex={-1}
                      data-pipe-btn
                      data-done="Re-run"
                    >
                      Cancel
                    </button>
                  </div>

                  <ol className="ui-pipe__steps">
                    <li className="ui-pipe__step is-done" data-step="checkout">
                      <span className="ui-pipe__ico">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                        </svg>
                      </span>
                      <span className="ui-pipe__name">
                        <span className="ui-pipe__tool" aria-hidden="true">
                          <img src="/taste/ui/icons/git.svg" alt="" />
                        </span>
                        <span className="ui-pipe__nm">Checkout</span>
                      </span>
                      <code className="ui-pipe__cmd">git fetch origin main</code>
                      <span className="ui-pipe__time" data-time="3s">
                        3s
                      </span>
                      <span className="ui-pipe__bar">
                        <i />
                      </span>
                    </li>

                    <li className="ui-pipe__step is-done" data-step="install">
                      <span className="ui-pipe__ico">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                        </svg>
                      </span>
                      <span className="ui-pipe__name">
                        <span className="ui-pipe__tool" aria-hidden="true">
                          <img src="/taste/ui/icons/npm.svg" alt="" />
                        </span>
                        <span className="ui-pipe__nm">Build SSR</span>
                      </span>
                      <code className="ui-pipe__cmd">pnpm build</code>
                      <span className="ui-pipe__time" data-time="21s">
                        21s
                      </span>
                      <span className="ui-pipe__bar">
                        <i />
                      </span>
                    </li>

                    <li
                      className="ui-pipe__step is-run"
                      data-step="migrate"
                      style={{ "--k": 0.6 } as CSSProperties}
                    >
                      <span className="ui-pipe__ico">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                        </svg>
                      </span>
                      <span className="ui-pipe__name">
                        <span className="ui-pipe__tool" aria-hidden="true">
                          <img src="/taste/ui/icons/nodejs.svg" alt="" />
                        </span>
                        <span className="ui-pipe__nm">Migrate DB</span>
                      </span>
                      <code className="ui-pipe__cmd">node migrate.js up</code>
                      <span className="ui-pipe__time" data-time="14s">
                        8s
                      </span>
                      <span className="ui-pipe__bar">
                        <i />
                      </span>
                    </li>

                    <li className="ui-pipe__step" data-step="deploy">
                      <span className="ui-pipe__ico">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                        </svg>
                      </span>
                      <span className="ui-pipe__name">
                        <span className="ui-pipe__tool" aria-hidden="true">
                          <img src="/taste/ui/icons/docker.svg" alt="" />
                        </span>
                        <span className="ui-pipe__nm">Compose Up</span>
                      </span>
                      <code className="ui-pipe__cmd">docker compose up -d</code>
                      <span className="ui-pipe__time" data-time="16s">
                        Queued
                      </span>
                      <span className="ui-pipe__bar">
                        <i />
                      </span>
                    </li>
                  </ol>

                  <div
                    className="ui-pipe__log !mx-3.5 !mb-3.5 !mt-1 !block rounded-[8px] px-3 py-2 font-mono text-[11.5px] leading-[1.6]"
                    style={{
                      background: "var(--u-fill)",
                      boxShadow: "inset 0 0 0 1px var(--u-line)",
                    }}
                    aria-hidden="true"
                  >
                    <span className="ui-pipe__line" data-step="checkout">
                      <b>$</b>git fetch --depth 1 origin main
                    </span>
                    <span className="ui-pipe__line" data-step="checkout">
                      HEAD is now at 9d4c2a1 main
                    </span>
                    <span className="ui-pipe__line" data-step="install">
                      <b>$</b>pnpm build --preset node-server
                    </span>
                    <span className="ui-pipe__line" data-step="install">
                      SSR bundle ready in .output/server
                    </span>
                    <span className="ui-pipe__line is-on" data-step="migrate">
                      <b>$</b>node scripts/migrate.js --up
                    </span>
                    <span className="ui-pipe__line is-on" data-step="migrate">
                      mysql schema verified · redis cache warmed
                    </span>
                    <span className="ui-pipe__line" data-step="deploy">
                      <b>$</b>docker compose up -d --remove-orphans
                    </span>
                    <span className="ui-pipe__line" data-step="deploy">
                      caddy tls reload ok · https://thanhbtdev.id.vn 200
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
