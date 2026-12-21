"use client";
import { useState, useEffect, useRef } from "react";
import NextImage from "next/image";
export default function Sand() {
  const host = useRef<HTMLDivElement>(null),
    camel = useRef<HTMLImageElement>(null),
    [logo, set] = useState(false),
    [paused, pause] = useState(false);
  const manual = useRef<number | null>(null);
  const target = useRef(false),
    stop = useRef(false);
  useEffect(() => {
    target.current = logo;
  }, [logo]);
  useEffect(() => {
    stop.current = paused;
  }, [paused]);
  useEffect(() => {
    let dead = false,
      cleanup = () => {};
    const box = host.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    pause(reduce);
    const hero = box.closest<HTMLElement>(".hero")!;
    let progress = 0;
    function scroll() {
      if (reduce || stop.current) return;
      const y = -hero.parentElement!.getBoundingClientRect().top;
      const distance = hero.parentElement!.offsetHeight - hero.offsetHeight;
      const next = Math.max(
        0,
        Math.min(
          1,
          y / (distance ? distance * 0.88 : hero.offsetHeight * 0.52),
        ),
      );
      if (next === progress) return;
      progress = next;
      manual.current = null;
      hero.style.setProperty("--travel", String(next));
      set(next > 0.5);
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    async function start() {
      const [T, { gsap }] = await Promise.all([
        import("three"),
        import("gsap"),
      ]);
      if (dead || !camel.current) return;
      const logoImage = new Image();
      logoImage.src = "/logo.png";
      const images = [camel.current, logoImage];
      await Promise.all(images.map((image) => image.decode()));
      if (dead) return;
      const renderer = new T.WebGLRenderer({ alpha: true, antialias: false });
      const scene = new T.Scene(),
        camera = new T.PerspectiveCamera(35, 1.5, 0.1, 20);
      camera.position.z = 3.2;
      const c = document.createElement("canvas");
      c.width = 900;
      c.height = 600;
      const ctx = c.getContext("2d")!;
      const count = innerWidth < 740 ? 18000 : 44000;
      const geometry = new T.BufferGeometry();
      images.forEach((img, i) => {
        ctx.clearRect(0, 0, 900, 600);
        if (i) ctx.drawImage(img, 85, -75, 750, 750);
        else ctx.drawImage(img, 0, 0, 900, 600);
        const data = ctx.getImageData(0, 0, 900, 600).data;
        const a = new Float32Array(count * 3);
        for (let j = 0; j < count; j++) {
          let p = 0;
          do {
            p = Math.floor(Math.random() * 540000);
          } while (
            (i ? data[p * 4 + 3] : data[p * 4]) <
            40 + Math.random() * 175
          );
          a[j * 3] = ((p % 900) - 450) / 300;
          a[j * 3 + 1] = (300 - Math.floor(p / 900)) / 300;
          a[j * 3 + 2] = (Math.random() - 0.5) * 0.39;
        }
        geometry.setAttribute(
          i ? "destination" : "position",
          new T.BufferAttribute(a, 3),
        );
      });
      const u = {
        phase: { value: 0 },
        time: { value: 0 },
        size: { value: 1 },
        mouse: { value: new T.Vector2(9, 9) },
      };
      const mat = new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        uniforms: u,
        vertexShader: `attribute vec3 destination; uniform float phase,time,size;uniform vec2 mouse;varying float glow;
void main(){
float seed=fract(sin(position.x*127.1+position.y*311.7+position.z*52.)*43758.54);
float f=smoothstep(0.,1.,clamp(phase*1.35-seed*.35,0.,1.));
vec3 p=mix(position,destination,f);
float w=sin(f*3.14159);
p+=vec3(sin(seed*41.+time),cos(seed*72.+time),sin(seed*21.))*w*(seed*.6+.12);
vec2 d=p.xy-mouse;p.xy+=d*exp(-dot(d,d)*15.)*.85;
p.y+=sin(time*1.4+seed*95.)*.009;
glow=(.45+.55*sin(seed*300.+time*2.))*.6+.4;
gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
gl_PointSize=size*(.5+seed*1.3);
}`,
        fragmentShader: `varying float glow;uniform float phase;void main(){float a=1.-smoothstep(.1,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(1.,.64,.32,a*glow*(.26+phase*.54));}`,
      });
      const cloud = new T.Points(geometry, mat);
      scene.add(cloud);
      box.appendChild(renderer.domElement);
      function resize() {
        const width = Math.min(1800, box.clientWidth * devicePixelRatio);
        renderer.setSize(width, width / 1.5, false);
        u.size.value = Math.max(1.25, width / 650);
      }
      const observer = new ResizeObserver(resize);
      observer.observe(box);
      resize();
      function move(e: PointerEvent) {
        const r = box.getBoundingClientRect();
        u.mouse.value.set(
          ((e.clientX - r.left) / r.width - 0.5) * 3,
          (0.5 - (e.clientY - r.top) / r.height) * 2,
        );
      }
      function leave() {
        u.mouse.value.set(9, 9);
      }
      box.addEventListener("pointermove", move);
      box.addEventListener("pointerleave", leave);
      function frame(_: number, delta: number) {
        if (box.getBoundingClientRect().bottom < 0) return;
        const goal = manual.current ?? progress;
        const diff = goal - u.phase.value;
        u.phase.value +=
          reduce || Math.abs(diff) < 0.001
            ? diff
            : diff *
              (1 - Math.exp(-delta / (manual.current === null ? 95 : 320)));
        box.style.setProperty("--blend", String(u.phase.value));
        if (!stop.current) u.time.value += delta / 1000;
        cloud.rotation.y = Math.sin(u.time.value * 0.55) * 0.055;
        renderer.render(scene, camera);
      }
      gsap.ticker.add(frame);
      box.classList.add("ready");
      cleanup = () => {
        gsap.ticker.remove(frame);
        gsap.killTweensOf(u.phase);
        observer.disconnect();
        box.removeEventListener("pointermove", move);
        box.removeEventListener("pointerleave", leave);
        geometry.dispose();
        mat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        box.classList.remove("ready");
      };
    }
    start().catch(() => {});
    return () => {
      dead = true;
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      cleanup();
    };
  }, []);
  function toggle() {
    manual.current = target.current ? 0 : 1;
    set(!target.current);
  }
  return (
    <>
      <div className="dunes">
        <NextImage src="/dunes.png" fill alt="" sizes="100vw" loading="eager" />
      </div>
      <div
        className={
          "figure " + (logo ? "symbol " : "") + (paused ? "paused" : "")
        }
        role="img"
        aria-label={
          logo
            ? "Seereen AI monogram formed from sand"
            : "Camel silhouette formed from sand"
        }
        ref={host}
      >
        <NextImage
          className="camel"
          ref={camel}
          src="/camel.png"
          alt=""
          fill
          sizes="(max-width: 760px) 100vw, 46vw"
          style={{ objectFit: "contain" }}
          preload
        />
        <div className="fallback" />
      </div>
      <div className="controls">
        <button
          aria-label={paused ? "Play motion" : "Pause motion"}
          onClick={() => pause(!paused)}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
        <span aria-live="polite">
          {logo ? "02" : "01"} <i /> 02
        </span>
        <button aria-label="Previous formation" onClick={toggle}>
          ←
        </button>
        <button aria-label="Next formation" onClick={toggle}>
          →
        </button>
      </div>
    </>
  );
}
