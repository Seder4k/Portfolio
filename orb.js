// Canvas adaptation of the idle state of AURI's orb.vert.
{
  const canvas = document.querySelector('figure canvas')
  const ctx = canvas.getContext('2d')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const {sin,cos,sqrt,hypot,PI} = Math
  const rand = n => {
    let x = n * .1031 % 1
    x *= x + 33.33
    return 2*x*x % 1
  }
  const rotate = (x,y,a) => [x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]
  let id = 0
  const shells = [320,160,73].map((n,k)=>Array.from({length:n},(_,i)=>{
    const s=rand(id+3.9), r=rand(id++ +10.19)
    return {i,s,r,seed:rand(i+121.3*k)}
  }))
  function project(p,n,k,t){
    const j=1/sqrt(n), phi=p.i*2.39996323
    const a=phi+(p.seed-.5)*3.1*j, b=p.seed*4*PI+t*(.37+p.seed*.37)
    let z=(p.i+.5)*2/n-1
    let x=cos(a)*sqrt(1-z*z)+j*.84*cos(b)
    let y=sin(a)*sqrt(1-z*z)+j*.84*sin(b)
    z+=j*.74*sin(phi+t*.56)
    const ripple=sin(4*x+4*z-2*t)*cos(6*y+t)
    const scale=(1-.265*k)*(.978+.018*sin(t*1.6+k)+.027*ripple)/hypot(x,y,z)
    x*=scale; y*=scale; z*=scale
    ;[x,z]=rotate(x,z,t*(.158+k*.16)*(k===1?-1:1)+k*2)
    ;[y,z]=rotate(y,z,.55+t*(.118-k*.081))
    ;[x,y]=rotate(x,y,.25*sin(t*.7+k))
    const f=222/(1-.172*z)
    Object.assign(p,{x,y,z,u:x*f,v:y*f,depth:.5+.51*z})
  }
  function draw(t){
    ctx.clearRect(-256,-256,512,512)
    ctx.fillStyle=ctx.strokeStyle='#fff'
    ctx.lineWidth=.85
    for(let i=0;i<160;i++){
      const a=rand(i+11)*2*PI+t*.023, r=227+rand(i+22)*29
      ctx.globalAlpha=.08+.28*rand(i+19)
      ctx.fillRect(r*cos(a),r*sin(a),1.3,1.3)
    }
    shells.forEach((points,k)=>{
      const n=points.length
      for(const p of points) project(p,n,k,t)
      for(const p of points){
        const energy=Math.max(0,cos((p.y+p.z)*5+t*2.1))**10
        for(const [g,jump] of [5,8,13,k===2?3:21].entries()){
          const q=points[(p.i+jump)%n]
          const d=hypot(p.x-q.x,p.y-q.y,p.z-q.z)*sqrt(n)/(1-.265*k)
          const u=Math.min(1,Math.max(0,(6.65-d)/3.1))
          if(!u) continue
          ctx.globalAlpha=u*u*(3-2*u)*(.09+.26*p.depth+.12*energy)*(.67+.33*sin(p.s*67+g+t*(.66+p.r)))
          ctx.beginPath()
          ctx.moveTo(p.u,p.v)
          ctx.lineTo(q.u,q.v)
          ctx.stroke()
        }
      }
      for(const p of points){
        const flare=Math.max(0,cos(t*(.97+p.r)+p.s*73))**50
        const size=(.55+1.65*p.s*p.s+1.2*flare)*(.6+p.depth*.72)
        const alpha=Math.min(1,(.34+.72*p.depth+.4*flare)*(.65+.35*p.r))
        if(size>1.5){
          ctx.globalAlpha=.1*alpha
          ctx.beginPath();ctx.arc(p.u,p.v,size*2,0,2*PI);ctx.fill()
        }
        ctx.globalAlpha=alpha
        ctx.beginPath();ctx.arc(p.u,p.v,size,0,2*PI);ctx.fill()
      }
    })
  }
  let frame,visible=false,last=0,time=2
  function tick(now){
    if(now-last>=32){
      time+=Math.min(now-last,65)*.00065
      last=now
      draw(time)
    }
    frame=requestAnimationFrame(tick)
  }
  function update(){
    cancelAnimationFrame(frame)
    if(visible && !motion.matches && !document.hidden) frame=requestAnimationFrame(tick)
  }
  new ResizeObserver(()=>{
    const pixels=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2))
    canvas.width=canvas.height=pixels
    ctx.setTransform(pixels/512,0,0,pixels/512,pixels/2,pixels/2)
    draw(time)
  }).observe(canvas)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas)
  motion.addEventListener('change',update)
  document.addEventListener('visibilitychange',update)
}
