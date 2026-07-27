let bolaimage;
let jogadorimage;
let iaimage;
let fundoimage;
let quicarSom;
let golsom;
let pontosJogador = 0;
let pontosIA = 0;

class Raquete {
    constructor(x) {
        this.x = x;
        this.y = height / 2;
        this.w = 10;
        this.h = 60;
    }

    update() {
    if (this.x < width / 2) {
        this.y = mouseY;
    } else {
        if (bola.y < this.y) {
            this.y -= 5;
        }else {
            this.y += 5;
        }
    }
        
    //litmitar a raquete para não sair da tela
        if (this.y < this.h / 2) {
            this.y = this.h / 2;
        }
        if (this.y > height - this.h / 2) {
            this.y = height - this.h / 2;
        }
    }
    desenha() {
        if (this.x < width / 2) {
            image(jogadorimage, this.x, this.y - this.h / 2, this.w, this.h);
        } else {
            image(iaimage, this.x, this.y - this.h / 2, this.w, this.h);
        }
    }
}

class Bola {
    constructor() {
        this.r = 12;
        this.reset();
        
    }

    reset() {
        this.x = width / 2;
        this.y = height / 2;
        const velocidade = 20;
        this.vx = Math.random() * velocidade - velocidade / 2;
        this.vy = Math.random() * velocidade - velocidade / 2;
        this.angulo = 0;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        // rotaciona de acordo com a velocidade x e y
        this.angulo += Math.sqrt(this.vx * this.vx + this.vy * this.vy) / 20;
        
        if (this.x < this.r || this.x > width - this.r) {
            if (this.x < this.r) {
                pontosIA++;
            } else {
                pontosJogador++;
            }
            golsom.play();
            falaPontos();
            this.reset();
        }
        if (this.y < this.r || this.y > height - this.r) {
            this.vy *= -1;
        }

        if (colidiu(this.x, this.y, this.r, jogador.x, jogador.y - jogador.h / 2, jogador.w, jogador.h) || 
            colidiu(this.x, this.y, this.r, ia.x, ia.y - ia.h / 2, ia.w, ia.h)) {
            quicarSom.play();
            this.vx *= -1;
            //aumentar a velocidade da bola ao colidir com a raquete
            this.vx *= 1.1;
            this.vy *= 1.1;
        }
    }
    
    desenha() {
        // rotacionar a bola de acordo com o ângulo
        push();
        translate(this.x, this.y);
        rotate(this.angulo);
        imageMode(CENTER);
        image(bolaimage, 0, 0, this.r * 2, this.r * 2);
        pop();
        
    }
}

//verificar se a bola colidiu com a raquete do jogador
//onde circulo é raio e cx, cy
// e retangulo é x, y, w, h
function colidiu(cx, cy, raio, x, y, w, h) {
    if (cx + raio < x || cx - raio > x + w) {
        return false;
    }
    // se o circulo estiver acima ou abaixo do retângulo, não há colisão
    if (cy + raio < y || cy - raio > y + h) {
        return false;
    }
    return true;

}



let bola;
let jogador;
let ia;

function falaPontos() {
    if ('speechSynthesis' in window) {
        const pontuacao = `Jogador: ${pontosJogador}, IA: ${pontosIA}`;
        const utterance = new SpeechSynthesisUtterance(pontuacao);
         utterance.lang = 'pt-BR';
        speechSynthesis.speak(utterance);
        // em português do Brasil
       
       
    }
}

function preload() {
    //carregar imagens e sons
    bolaimage = loadImage('bola.png');
    jogadorimage = loadImage('barra01.png');
    iaimage = loadImage('barra02.png');
    fundoimage = loadImage('fundo2.png');
    quicarSom = loadSound('446100__justinvoke__bounce.wav');
    golsom = loadSound('274178__littlerobotsoundfactory__jingle_win_synth_02.wav');

}

function setup() {
    createCanvas(800, 400);
    bola = new Bola();
    jogador = new Raquete(30);
    ia = new Raquete(width - 30 - 10);

}

function draw() {
   

   let CanvasAspectRatio = width / height;
   let ImageAspectRatio = fundoimage.width / fundoimage.height;
   let zoom = 1;
    if (CanvasAspectRatio > ImageAspectRatio) {
        zoom = width / fundoimage.width;
    } else {
        zoom = height / fundoimage.height;
    }
    let scaleWidth = fundoimage.width * zoom;
    let scaleHeight = fundoimage.height * zoom;
    image(fundoimage, (width - scaleWidth) / 2, (height - scaleHeight) / 2, scaleWidth, scaleHeight);
    
    bola.update();
    bola.desenha();
    jogador.update();
    jogador.desenha();
    ia.update();
    ia.desenha();

    textAlign(CENTER, TOP);
    fill(255);
    textSize(28);
    text(`${pontosJogador} : ${pontosIA}`, width / 2, 15);
}