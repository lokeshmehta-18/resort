import { HERO_VIDEO_MP4, HERO_VIDEO_MOV } from '../data/rooms'

export default function Hero() {
  return (
    <section className="hero">
      <video autoPlay muted loop playsInline>
        <source src={HERO_VIDEO_MP4} type="video/mp4" />
        <source src={HERO_VIDEO_MOV} type="video/quicktime" />
      </video>
      <div className="hero-inner">
        <p className="eyebrow hero-anim hero-anim-1"> &nbsp;·&nbsp;</p>
        <h1 className="hero-anim hero-anim-2">
          Relax.<br />Rejuvenate.Remember
        </h1>
        <p className="sub hero-anim hero-anim-3"></p>
      </div>
      <div className="scroll-hint hero-anim hero-anim-4">Scroll</div>
    </section>
  )
}
