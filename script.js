const $ = (id) => document.getElementById(id);
const recipient = $('recipient');
const message = $('message');
const occasion = $('occasion');
const theme = $('theme');
const card = $('greeting-card');
const occasions = {
  birthday: { title: 'Happy Birthday!', icon: '🎂', message: 'Wishing you a wonderful day filled with smiles, joy, and beautiful moments!' },
  congratulations: { title: 'Congratulations!', icon: '🏆', message: 'You did it! Here’s to all your hard work and the exciting things ahead.' },
  thankyou: { title: 'Thank You!', icon: '💐', message: 'Your kindness means so much. Thank you for making a difference!' },
  celebration: { title: 'You Are Amazing!', icon: '✨', message: 'Just a little reminder that you make the world brighter by being you.' }
};
function render() {
  const current = occasions[occasion.value];
  $('card-title').textContent = current.title;
  $('card-icon').textContent = current.icon;
  $('card-recipient').textContent = recipient.value.trim() || 'Someone Special';
  $('card-message').textContent = message.value.trim() || 'Write your special message here…';
  $('message-count').textContent = message.value.length;
  card.dataset.theme = theme.value;
}
function celebrate() {
  const container = $('confetti');
  container.replaceChildren();
  for (let i = 0; i < 28; i++) {
    const piece = document.createElement('span');
    piece.className = 'piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * .8}s`;
    piece.style.background = ['#f49ab2','#e6bf64','#87c8c5','#b39ee7'][i % 4];
    container.append(piece);
  }
  setTimeout(() => container.replaceChildren(), 4000);
}
[recipient, message, theme].forEach((el) => el.addEventListener('input', render));
occasion.addEventListener('change', () => { message.value = occasions[occasion.value].message; render(); celebrate(); });
$('surprise').addEventListener('click', () => {
  const keys = Object.keys(occasions);
  occasion.value = keys[Math.floor(Math.random() * keys.length)];
  theme.value = ['rose','sky','mint','lavender'][Math.floor(Math.random() * 4)];
  message.value = occasions[occasion.value].message;
  render(); celebrate();
});
$('download').addEventListener('click', () => {
  // Standalone image export using browser Canvas, without external libraries.
  const canvas = document.createElement('canvas');
  canvas.width = 1000; canvas.height = 1250;
  const ctx = canvas.getContext('2d');
  const palettes = {rose:['#fff0f3','#cc527e'],sky:['#e9f4ff','#347cb3'],mint:['#e8f8ef','#28846a'],lavender:['#f2ecff','#8062bc']};
  const [bg, accent] = palettes[theme.value];
  ctx.fillStyle = bg; ctx.fillRect(0,0,1000,1250);
  ctx.strokeStyle = accent; ctx.globalAlpha = .2; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0,0,240,0,Math.PI*2); ctx.stroke();
  ctx.beginPath(); ctx.arc(1000,1250,320,0,Math.PI*2); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '110px serif'; ctx.fillText(occasions[occasion.value].icon,500,280);
  ctx.fillStyle = accent; ctx.font = 'bold 24px sans-serif'; ctx.fillText('A LITTLE NOTE FOR YOU',500,395);
  ctx.font = 'bold 66px sans-serif'; drawWrapped(ctx,occasions[occasion.value].title,500,490,850,80);
  ctx.fillStyle = '#2d3544'; ctx.font = 'italic 60px Georgia, serif'; drawWrapped(ctx,recipient.value.trim() || 'Someone Special',500,620,840,70);
  ctx.fillStyle = '#515766'; ctx.font = '34px sans-serif'; drawWrapped(ctx,message.value.trim() || 'Write your special message here…',500,775,780,54);
  ctx.fillStyle = accent; ctx.font = '24px sans-serif'; ctx.fillText('Made with ♥ just for you',500,1135);
  const link = document.createElement('a'); link.download = 'my-greeting-card.png'; link.href = canvas.toDataURL('image/png'); link.click();
});
function drawWrapped(ctx,text,x,y,maxWidth,lineHeight) {
  let lines=[];
  for (const paragraph of text.split('\n')) {
    let line='';
    for (const word of paragraph.split(/\s+/)) {
      const candidate = line ? line+' '+word : word;
      if (ctx.measureText(candidate).width > maxWidth && line) {lines.push(line);line=word;} else line=candidate;
    }
    lines.push(line);
  }
  lines.slice(0,7).forEach((line,i)=>ctx.fillText(line,x,y+i*lineHeight,maxWidth));
}
render();
