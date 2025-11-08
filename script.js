var questions = [
  {q:"Which language runs in the browser?", opts:["Java","C","Python","JavaScript"], a:3},
  {q:"HTML stands for?", opts:["Hyper Trainer Marking Language","Hyper Text Markup Language","Hot Mail Mark Language","None"], a:1},
  {q:"CSS used for?", opts:["Styling","Database","Networking","Audio"], a:0},
  {q:"Which repeats action every interval?", opts:["setTimeout","setInterval","repeat","loop"], a:1},
  {q:"DOM means?", opts:["Document Object Model","Data Object Memory","Document Order Map","None"], a:0}
];

var total = 5;
if(questions.length < total) total = questions.length;

questions.sort(function(){return Math.random() - 0.5});

var idx = 0;
var chosen = -1;
var correct = 0;
var net = 0;
var neg = -0.25;
var timeLeft = 60;
var timer;

var elQn = document.getElementById('qn');
var elTimer = document.getElementById('timer');
var elQuestion = document.getElementById('question');
var elOptions = document.getElementById('options');
var elNext = document.getElementById('next');
var elRestart = document.getElementById('restart');
var elResultBox = document.getElementById('resultBox');
var elFinal = document.getElementById('finalText');
var elNet = document.getElementById('netText');
var elPlayAgain = document.getElementById('playAgain');
var elSaved = document.getElementById('savedScore');
var elProgress = document.getElementById('progressFill');

function start(){
  idx = 0;
  chosen = -1;
  correct = 0;
  net = 0;
  timeLeft = 60;
  elNext.disabled = true;
  elResultBox.classList.add('hide');
  elNext.style.display = 'inline-block';
  elRestart.style.display = 'inline-block';
  render();
  if(timer) clearInterval(timer);
  timer = setInterval(function(){
    timeLeft--;
    elTimer.textContent = timeLeft + 's';
    if(timeLeft <= 0){ finish(); }
  },1000);
}

function render(){
  elQn.textContent = (idx+1) + ' / ' + total;
  elQuestion.textContent = questions[idx].q;
  elOptions.innerHTML = '';
  for(var i=0;i<questions[idx].opts.length;i++){
    var d = document.createElement('div');
    d.className = 'option';
    d.textContent = questions[idx].opts[i];
    (function(i, el){
      el.onclick = function(){
        if(document.querySelector('.option.selected')) document.querySelector('.option.selected').classList.remove('selected');
        el.classList.add('selected');
        chosen = i;
        elNext.disabled = false;
      };
    })(i, d);
    elOptions.appendChild(d);
  }
  chosen = -1;
  elNext.disabled = true;
  updateProgress();
}

function updateProgress(){
  var p = ((idx) / total) * 100;
  elProgress.style.width = (p + 100/total) + '%';
}

function check(){
  if(chosen === -1) return;
  if(chosen === questions[idx].a){
    correct++;
    net += 1;
  } else {
    net += neg;
  }
}

elNext.onclick = function(){
  if(chosen === -1) return;
  check();
  idx++;
  if(idx >= total){
    finish();
  } else {
    render();
  }
};

elRestart.onclick = function(){
  start();
};

function finish(){
  clearInterval(timer);
  elNext.style.display = 'none';
  elRestart.style.display = 'none';
  elResultBox.classList.remove('hide');
  elFinal.textContent = 'You scored ' + correct + ' / ' + total;
  elNet.textContent = 'Net score: ' + (Math.max(0, net)).toFixed(2);
  localStorage.setItem('lastQuizScore', correct + '/' + total + ' (' + (Math.max(0, net)).toFixed(2) + ')');
  elSaved.textContent = localStorage.getItem('lastQuizScore') || '-';
}

elPlayAgain.onclick = function(){
  start();
};

window.onload = function(){
  var last = localStorage.getItem('lastQuizScore') || '-';
  elSaved.textContent = last;
  start();
};
