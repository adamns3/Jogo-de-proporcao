/* script.js - Jogo de Proporção (36 perguntas) */

const QUESTIONS = [
  {q:'Se duas grandezas são diretamente proporcionais e quando x=4 então y=12, qual o valor de y quando x=6?', a:['16','18','20','24'], correct:1},
  {q:'Se y é proporcional a x e y=15 quando x=5, qual é a constante de proporcionalidade?', a:['2','3','5','10'], correct:1},
  {q:'Duas grandezas A e B são diretamente proporcionais. Se A dobra, o que acontece com B?', a:['Fica igual','Dobra','Reduz à metade','Triplica'], correct:1},
  {q:'Se 3 canos enchem um tanque em 6 horas, quantas horas 6 canos levariam (mesma vazão)?', a:['3h','4h','2h','1h'], correct:2},
  {q:'Se a razão entre duas grandezas é 1:3 e a primeira vale 10, quanto vale a segunda?', a:['3','10','30','13'], correct:2},
  {q:'Se y=x para todo x, que tipo de proporcionalidade é essa?', a:['Proporcionalidade de razão 1 (x=y)','Inversa','Quadrática','Nenhuma'], correct:0},
  {q:'Um mapa tem escala 1:50.000. Se a distância no mapa é 2 cm, qual a distância real (em km)?', a:['1 km','10 km','1000 km','1000 m'], correct:1},
  {q:'Se um produto custa R$40 por 5 unidades, qual o preço por 1 unidade (proporção direta)?', a:['R$4','R$6','R$8','R$40'], correct:2},
  {q:'Se a velocidade é diretamente proporcional ao deslocamento e inversamente proporcional ao tempo, mantendo deslocamento fixo, se o tempo dobra, o que acontece com a velocidade?', a:['Dobra','Fica igual','Reduz à metade','Triplica'], correct:2},
  {q:'Se 8 trabalhadores fazem uma obra em 12 dias, quantos dias 4 trabalhadores levariam (mesma produtividade)?', a:['6','12','24','36'], correct:2},
  {q:'Uma receita pede 200 g de farinha para 4 porções. Para 10 porções, quanto de farinha?', a:['400 g','500 g','600 g','250 g'], correct:1},
  {q:'Se y=kx e quando x=0 então y=?', a:['k','0','1','indeterminado'], correct:1},
  {q:'Se duas grandezas A e B são proporcionais com razão 2:5, e B=40, qual A?', a:['16','20','8','25'], correct:0},
  {q:'Se a densidade é massa/volume e duas amostras têm volumes proporcionais, o que é necessário para massas também serem proporcionais?', a:['Mesma densidade','Mesma temperatura','Mesma cor','Mesmo formato'], correct:0},
  {q:'Se x e y são diretamente proporcionais e x aumenta 20%, então y aumenta em quanto?', a:['10%','20%','40%','Nenhum'], correct:1},
  {q:'Se a intensidade luminosa é proporcional ao quadrado da distância? (verdadeiro ou falso)', a:['Verdadeiro','Falso','Depende do meio','Só em vácuo'], correct:1},
  {q:'Se a escala de um desenho é 1:25 e uma parede tem 3 m no desenho, qual o tamanho real em cm?', a:['75 cm','300 cm','7500 cm','3000 cm'], correct:2},
  {q:'Se y = 4x e x passa de 3 para 6, qual a variação absoluta de y?', a:['6','12','8','9'], correct:1},
  {q:'Se a proporção é 5:8 e o total das duas partes é 65, qual é o valor da parte menor?', a:['25','20','15','40'], correct:0},
  {q:'Se a taxa fixa é 10 por hora, quantas unidades em 7 horas?', a:['60','70','80','90'], correct:1},
  {q:'Se 2 litros de tinta cobrem 8 m², quanto cobre 5 litros (mesma proporção)?', a:['10 m²','15 m²','20 m²','25 m²'], correct:2},
  {q:'Se preço unitário é R$3 por item, quanto se paga por 12 itens?', a:['R$36','R$30','R$24','R$48'], correct:0},
  {q:'Se x e y proporcionais e k=0.5, y=kx, qual y para x=20?', a:['5','10','20','40'], correct:1},
  {q:'Se num trem 4 vagões transportam 200 passageiros, quantos passageiros 6 vagões transportam (mesmo por-vagão)?', a:['250','300','400','500'], correct:1},
  {q:'Se duas grandezas são inversamente proporcionais, quando uma dobra, a outra:', a:['Dobra','Fica igual','Reduz à metade','Triplica'], correct:2},
  {q:'Qual o valor de k em y=kx para que y=x (razão 1)?', a:['0','1','2','-1'], correct:1},
  {q:'Se 5 kg de arroz custam R$40, quanto custam 2 kg (proporção direta)?', a:['R$16','R$20','R$12','R$8'], correct:0},
  {q:'Uma linha reta passando pela origem em gráfico x-y indica:', a:['Proporcionalidade direta','Proporcionalidade inversa','Função quadrática','Função exponencial'], correct:0},
  {q:'Se uma receita rende 8 porções com 240 g de açúcar, quantas gramas para 5 porções?', a:['100 g','150 g','160 g','180 g'], correct:2},
  {q:'Se escala de redução é 1:10, um objeto de 3 m aparece no modelo com:', a:['0.03 m','0.3 m','30 m','0.003 m'], correct:1},
  {q:'Se y é proporcional a x e k=3/4, qual y quando x=8?', a:['4','6','8','12'], correct:1},
  {q:'Se para pintar 1 parede são necessárias 2 horas, quantas paredes em 8 horas (mesmo ritmo)?', a:['2','3','4','5'], correct:2},
  {q:'Se a razão entre quantidades é 7:5 e a menor é 15, qual a maior?', a:['21','20','25','35'], correct:1},
  {q:'Se a velocidade é proporcional à potência do motor, e potência aumenta 50%, velocidade (aprox.) aumenta:', a:['50%','Nada','25%','Não dá para afirmar sem mais dados'], correct:3}
];

// DOM
const startBtn = document.getElementById('startBtn');
const quizArea = document.getElementById('quizArea');
const endArea = document.getElementById('endArea');
const card = document.getElementById('card');
const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const qNumEl = document.getElementById('qNum');
const resultEl = document.getElementById('result');
const nextBtn = document.getElementById('nextBtn');
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const playerNameInput = document.getElementById('playerName');
const difficultySelect = document.getElementById('difficulty');
const finalText = document.getElementById('finalText');
const rankingOl = document.getElementById('ranking');
const playAgain = document.getElementById('playAgain');
const toggleSoundBtn = document.getElementById('toggleSound');

const confettiCanvas = document.getElementById('confettiCanvas');
const ctx = confettiCanvas.getContext('2d');
confettiCanvas.width = innerWidth; confettiCanvas.height = innerHeight;
window.addEventListener('resize',()=>{confettiCanvas.width=innerWidth;confettiCanvas.height=innerHeight});

// audio assets
let audioEnabled = true;
const assetsPath = 'assets/';
const soundClick = new Audio(assetsPath + 'click.mp3');
const soundCorrect = new Audio(assetsPath + 'correct.mp3');
const soundWrong = new Audio(assetsPath + 'wrong.mp3');
const soundWin = new Audio(assetsPath + 'win.mp3');
const music = new Audio(assetsPath + 'ambience.mp3');
music.loop = true; music.volume = 0.18;

// quiz state
let questions = [];
let current = 0;
let score = 0;
let timer = 0;
let timerInterval = null;

function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

function startQuiz(){
  const name = playerNameInput.value.trim() || 'Jogador';
  const diff = difficultySelect.value;
  questions = shuffle(JSON.parse(JSON.stringify(QUESTIONS)));
  if(diff==='easy') questions = questions.slice(0,18);
  if(diff==='hard') questions = questions.concat(JSON.parse(JSON.stringify(QUESTIONS))).slice(0,36);
  current = 0; score=0; updateScore();
  startTimer();
  document.querySelector('.top').classList.add('hidden');
  quizArea.classList.remove('hidden');
  endArea.classList.add('hidden');
  showQuestion();
  if(audioEnabled) music.play().catch(()=>{});
}

function showQuestion(){
  const q = questions[current];
  qNumEl.textContent = `Q ${current+1} / ${questions.length}`;
  questionEl.textContent = q.q;
  const ill = document.getElementById('illustration');
  ill.textContent = 'Ilustração: proporcionalidade — (use imagem em assets para personalizar)';
  choicesEl.innerHTML = '';
  q.a.forEach((choiceText, idx)=>{
    const btn = document.createElement('div');
    btn.className='choice';
    btn.textContent = choiceText;
    btn.dataset.idx = idx;
    btn.addEventListener('click', onChoice);
    btn.addEventListener('click', ()=>{ if(audioEnabled) soundClick.play().catch(()=>{}); });
    choicesEl.appendChild(btn);
  });
  document.querySelector('.back')?.classList.add('hidden');
}

function onChoice(e){
  const selected = e.currentTarget;
  const idx = Number(selected.dataset.idx);
  const correctIdx = questions[current].correct;
  [...choicesEl.children].forEach(c=>c.removeEventListener('click',onChoice));
  if(idx===correctIdx){
    selected.classList.add('correct');
    score += 2;
    resultEl.textContent = 'Correto! +2 pontos';
    if(audioEnabled) soundCorrect.play().catch(()=>{});
    burstConfetti();
  } else {
    selected.classList.add('wrong');
    resultEl.textContent = `Errado. Resposta certa: ${questions[current].a[correctIdx]}`;
    if(audioEnabled) soundWrong.play().catch(()=>{});
  }
  updateScore();
  document.querySelector('.back').classList.remove('hidden');
}

nextBtn?.addEventListener('click', ()=>{
  current++;
  if(current>=questions.length) return finishQuiz();
  showQuestion();
});

function finishQuiz(){
  stopTimer();
  quizArea.classList.add('hidden');
  endArea.classList.remove('hidden');
  const name = playerNameInput.value.trim() || 'Jogador';
  finalText.textContent = `${name}, sua pontuação foi ${score} pontos em ${formatTime(timer)}.`;
  if(audioEnabled) { music.pause(); soundWin.play().catch(()=>{}); }
  saveScore(name, score);
  renderRanking();
}

function updateScore(){ scoreEl.textContent = `Pontuação: ${score}` }

function startTimer(){ timer = 0; timerEl.textContent = `Tempo: ${formatTime(timer)}`; timerInterval = setInterval(()=>{timer++; timerEl.textContent = `Tempo: ${formatTime(timer)}`}, 1000) }
function stopTimer(){ clearInterval(timerInterval); timerInterval=null }
function formatTime(s){ const mm = Math.floor(s/60); const ss = s%60; return `${mm}:${ss.toString().padStart(2,'0')}` }

function saveScore(name, pts){
  const key = 'quiz_proporcionalidade_scores';
  const arr = JSON.parse(localStorage.getItem(key) || '[]');
  arr.push({name, pts, date: new Date().toISOString()});
  arr.sort((a,b)=>b.pts-a.pts);
  localStorage.setItem(key, JSON.stringify(arr.slice(0,10)));
}

function renderRanking(){
  const arr = JSON.parse(localStorage.getItem('quiz_proporcionalidade_scores') || '[]');
  rankingOl.innerHTML = '';
  arr.forEach(r=>{ const li = document.createElement('li'); li.textContent = `${r.name} — ${r.pts} pts (${new Date(r.date).toLocaleString()})`; rankingOl.appendChild(li) })
}

playAgain?.addEventListener('click', ()=>{ document.querySelector('.top').classList.remove('hidden'); endArea.classList.add('hidden'); })
startBtn?.addEventListener('click', startQuiz);

toggleSoundBtn?.addEventListener('click', ()=>{
  audioEnabled = !audioEnabled;
  if(!audioEnabled){ music.pause(); toggleSoundBtn.textContent = '🔈'; } else { music.play().catch(()=>{}); toggleSoundBtn.textContent = '🔊'; }
});

// Simple confetti
function burstConfetti(){
  const particles = [];
  const x = innerWidth/2;
  const y = innerHeight/4;
  for(let i=0;i<80;i++){
    particles.push({x,y,vx:(Math.random()-0.5)*8, vy:(Math.random()-0.9)*8, r:2+Math.random()*4, life:60+Math.random()*40, color: `hsl(${Math.random()*360} 80% 60%)`})
  }
  let frames = 0;
  const anim = setInterval(()=>{
    frames++;
    ctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
    for(let p of particles){
      p.x += p.vx; p.y += p.vy; p.vy += 0.18; p.life--;
      ctx.beginPath(); ctx.ellipse(p.x,p.y,p.r,p.r,0,0,Math.PI*2); ctx.fillStyle = p.color; ctx.fill();
    }
    if(frames>120){ clearInterval(anim); ctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height) }
  },16)
}

// Register service worker for PWA
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('service-worker.js').catch(()=>{});
}
