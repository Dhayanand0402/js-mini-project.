var c = document.getElementById('bg');
var ctx = c.getContext('2d');
var w, h, stars = [], count = 140;

function resize(){
  w = c.width = innerWidth;
  h = c.height = innerHeight;
}
addEventListener('resize', resize);
resize();

function rand(min,max){ return Math.random()*(max-min)+min }

function spawn(){
  for(var i=0;i<count;i++){
    stars.push({
      x: rand(0,w),
      y: rand(0,h),
      z: rand(0.1,1),
      r: rand(0.3,1.6),
      dx: rand(-0.2,0.2),
      dy: rand(-0.05,0.05)
    });
  }
}
spawn();

function starfield(){
  ctx.clearRect(0,0,w,h);
  ctx.globalCompositeOperation = 'lighter';
  for(var i=0;i<stars.length;i++){
    var s = stars[i];
    s.x += s.dx * (1 + s.z*1.6);
    s.y += s.dy * (1 + s.z*1.2);
    if(s.x < -10) s.x = w + 10;
    if(s.x > w + 10) s.x = -10;
    if(s.y < -10) s.y = h + 10;
    if(s.y > h + 10) s.y = -10;
    var glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r*6 + s.z*6);
    glow.addColorStop(0, 'rgba(255,255,255,' + (0.6 * s.z) + ')');
    glow.addColorStop(0.2, 'rgba(160,220,255,' + (0.12 * s.z) + ')');
    glow.addColorStop(1, 'rgba(10,15,30,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r + s.z*1.6, 0, Math.PI*2);
    ctx.fill();
  }
  requestAnimationFrame(starfield);
}
starfield();
