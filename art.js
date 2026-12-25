// Draw the three illustrations at the display density, including on resize.
const { PI, sin, cos, exp } = Math;
const tau = 2 * PI;

function drawIllustration(id, painter) {
  const canvas = document.getElementById(id);
  const observer = new ResizeObserver(() => {
    const {width, height} = canvas.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);
    painter(ctx, width, height);
  });
  observer.observe(canvas);
}

// Keep the paper texture and mountain ridges stable between repaints.
function randomSequence(seed) {
  return () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296);
}

function circle(ctx, x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, tau);
  ctx.fill();
}

function drawLandscape(ctx, width, height) {
  const random = randomSequence(215);
  const unit = Math.min(width/880, height/500);
  ctx.translate(0, (height-unit*500)/2);
  ctx.scale(width/880, unit);
  const sun = ctx.createLinearGradient(0, 80, 0, 270);
  sun.addColorStop(0, "#ff6b37");
  sun.addColorStop(1, "#ffb775");
  circle(ctx, 568, 164, 84, sun);
  for (let i = 0; i < 8000; i++) {
    const angle = random() * tau;
    const radius = Math.sqrt(random()) * 84;
    circle(ctx, 568 + cos(angle)*radius, 164 + sin(angle)*radius, random()*.8, "#fff2df42");
  }

  const peaks = [
    [[238, 35, 65],[399, 104, 100],[510,66,118],[649,110,94],[790,52,55]],
    [[237, 65, 74],[354, 92, 85],[480, 38, 85],[646,167,98],[768,60,54]],
    [[205, 33, 90],[383, 118, 100],[466, 43, 102],[629,72,100],[752,122,88]],
    [[180,42,93],[348,38,70],[524,90,122],[631,40,80],[792,102,90]]
  ];
  const inks = ["#95aab7", "#52758d", "#21496b", "#0d2d48"];
  for (const [layer, summits] of peaks.entries()) {
    const baseline = 286 + layer * 44;
    const ridge = (x, depth) => {
      const t = x + depth * (38 * sin(x*.011 + layer) + 21);
      let rise = 0;
      for (const [center, amplitude, spread] of summits) rise += amplitude * exp(-(((t-center)/spread)**2));
      const v = t + 160*layer;
      const variation = 13*sin(.044*v) + 6*sin(.091*v) + 3*sin(.18*v) + 2*sin(.33*v)+1.4*sin(.69*v)+.7*sin(1.46*v);
      return baseline - (rise + variation) * (1-depth*.72) + depth * 64;
    };
    ctx.beginPath();
    for (let x=0; x<=880; x++) ctx.lineTo(x, ridge(x,0));
    ctx.lineTo(880,500);
    ctx.lineTo(0,500);
    ctx.fillStyle = "#fbfaf7";
    ctx.fill();

    // Closely spaced contours describe altitude. Broken ink softens the valleys.
    for (let row = 0; row < 71; row++) {
      const depth = row / 70;
      ctx.beginPath();
      for (let x=0; x<=880; x+=1.4) {
        const y = ridge(x,depth) + (random()-.5)*1.5;
        if (random() < .06 + .54*depth*depth) ctx.moveTo(x,y);
        else ctx.lineTo(x,y);
      }
      ctx.globalAlpha = (.94-depth*.76) * (.74+random()*.26);
      ctx.lineWidth = 1.08;
      ctx.strokeStyle = inks[layer];
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    for(let i=0;i<7000;i++){
      const x = random()*880;
      circle(ctx,x,ridge(x,random())-random()*7,random()*.9,inks[layer]+"85");
    }
  }

  const mist = ctx.createLinearGradient(0,0,0,500);
  mist.addColorStop(0,"#fbfaf700");
  mist.addColorStop(.65,"#fbfaf700");
  mist.addColorStop(.95,"#fbfaf7");
  ctx.fillStyle = mist;
  ctx.fillRect(0,0,880,500);
  const edges = ctx.createLinearGradient(0,0,880,0);
  edges.addColorStop(0,"#fbfaf7");
  edges.addColorStop(width<660 ? .02 : .105,"#fbfaf7");
  edges.addColorStop(.38,"#fbfaf700");
  edges.addColorStop(.81,"#fbfaf700");
  edges.addColorStop(1,"#fbfaf7");
  ctx.fillStyle = edges;
  ctx.fillRect(0,0,880,500);
  for (const [x,y,s] of [[366,112,1],[399,96,.7],[418,115,.52],[333,135,.5],[444,87,.42]]) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(s,s);
    ctx.fillStyle = "#213549";
    ctx.fill(new Path2D("M-12 -5 Q-5 -6 0 0 Q4 -7 13 -8 Q7 -6 1 4 L-1 4 Q-6 -3 -12 -5"));
    ctx.restore();
  }
}

function drawChip(ctx, width, height) {
  const scale = Math.min(width/590,height/284);
  ctx.translate(width*.78,height*.51);
  ctx.scale(scale,scale);
  const random = randomSequence(11);
  const board = new Path2D("M0 -61 L109 0 0 61 -109 0Z");
  const side = new Path2D("M-109 0 0 61 109 0 109 10 0 71 -109 10Z");
  for (let layer=2;layer>=0;layer--){
    ctx.save();
    ctx.translate(0, (layer-1)*41);
    const surface = ctx.createLinearGradient(-94,0,94,0);
    surface.addColorStop(0, "#a4d2ff");
    surface.addColorStop(.52, layer ? "#609ce0" : "#2372d3");
    surface.addColorStop(1, "#0a4db0");
    ctx.strokeStyle = "#225b9e";
    ctx.lineWidth = .8;
    ctx.fillStyle = "#194a91";
    ctx.fill(side);
    ctx.stroke(side);
    ctx.fillStyle = "#fff";
    for(let x=-108;x<109;x+=3) ctx.fillRect(x,62-Math.abs(x)*.56,1,8);
    ctx.fillStyle = surface;
    ctx.fill(board);
    ctx.stroke(board);
    ctx.transform(1,.56,-1,.56,0,0);
    ctx.strokeStyle = "#e4f6ff";
    ctx.strokeRect(-51,-51,102,102);
    for(let i=0;i<4;i++){
      ctx.rotate(PI/2);
      for(let j=-10;j<=10;j++){
        const length = Math.floor(4+random()*14);
        ctx.beginPath();
        ctx.moveTo(j*4,51);
        ctx.lineTo(j*4,51-length);
        ctx.lineTo(j*2.4,51-length-Math.abs(j)*.85);
        ctx.lineTo(j*2.4,24);
        ctx.lineWidth = random()+.36;
        ctx.stroke();
        circle(ctx,j*4,48,1.1,"#fff");
      }
    }
    ctx.fillStyle = "#082f77";
    ctx.fillRect(-23,-23,46,46);
    ctx.strokeRect(-23,-23,46,46);
    for(let x=-19;x<20;x+=10)for(let y=-19;y<20;y+=10){
      ctx.fillStyle = random()>.6 ? "#63bdff":"#357ded";
      ctx.fillRect(x,y,8,8);
    }
    ctx.restore();
  }
}

function drawNetwork(ctx,width,height){
  const scale = Math.min(width/590,height/284);
  ctx.translate(width*.764,height*.51);
  ctx.scale(scale,scale);
  ctx.rotate(-.38);
  const random=randomSequence(84);
  const sphere=ctx.createRadialGradient(-45,-35,4,-10,0,116);
  sphere.addColorStop(0,"#fff8e8");
  sphere.addColorStop(.75,"#ffc690");
  sphere.addColorStop(1,"#eb6627");
  circle(ctx,0,0,91,sphere);
  ctx.strokeStyle="#b44719";
  ctx.lineWidth=.75;
  for(let i=0;i<32;i++){
    ctx.beginPath();
    ctx.ellipse(0,0,91,91*Math.abs(cos(i/32*PI)),i*.063,0,tau);
    ctx.globalAlpha=.48;
    ctx.stroke();
  }
  ctx.globalAlpha=1;
  for(let i=0;i<1650;i++){
    const angle=random()*tau;
    const r=Math.sqrt(1-random()**2)*91;
    circle(ctx,r*cos(angle),r*sin(angle),random()*1.2,"#a23c1680");
  }
  for(const [tilt,theta] of [[0,.88],[-.62,2.84],[1.15,1.24]]){
    ctx.save();
    ctx.rotate(tilt);
    ctx.strokeStyle="#542a22";
    ctx.lineWidth=1.25;
    ctx.beginPath();
    ctx.ellipse(0,0,137,41,0,0,PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0,0,137,41,0,PI,PI+.895);
    ctx.moveTo(137,0);
    ctx.ellipse(0,0,137,41,0,tau,tau-.895,true);
    ctx.stroke();
    circle(ctx,137*cos(theta),41*sin(theta),6,"#472217");
    circle(ctx,137*cos(theta),41*sin(theta),2.3,"#ffefd3");
    ctx.restore();
  }
}
drawIllustration("ridge",drawLandscape);
drawIllustration("wafer",drawChip);
drawIllustration("orbit",drawNetwork);

