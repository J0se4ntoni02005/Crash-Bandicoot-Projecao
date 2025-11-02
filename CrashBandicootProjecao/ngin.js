function Ngin(context, imagem) {
    this.context = context;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
    this.velocidadeY = 0;
    this.velocidadeA = 0;
    this.velocidadeB = 0;
    this.velocidadeC = 0;
    this.velocidadeD = 0;
    this.vida = 0;

    this.spritesheet = new Spritesheet(context, imagem, 4, 2);
    this.spritesheet.linha = 0;
    this.spritesheet.intervalo = 300;


    this.estado = 'normal';
    this.invencivel = false;
    this.tempoAtaque = 0;
    this.duracaoAtaque = 3000;
}

Ngin.prototype = {
    atualizar: function() {
        var ctx = this.context;


        this.tempoAtaque += this.animacao.decorrido;
        if (this.tempoAtaque > this.duracaoAtaque) {
            this.estado = 'normal';
            this.invencivel = false;
            this.velocidadeY = 0;
            this.escolherAtaque();
        }


        if (this.x < 0 || this.x > ctx.canvas.width - this.imagem.width + 128) {
            this.velocidade *= -1; 
            this.velocidadeA *= -1;  
            this.velocidadeB *= -1;
            this.velocidadeC *= -1; 
            this.velocidadeD *= -1;
        };

        if ((this.vida <= 100) && (this.vida >= 81)) {
            this.velocidade = this.velocidade;
        } else if ((this.vida <= 80) && (this.vida >= 61)) {
            this.velocidade = this.velocidadeA;
        } else if ((this.vida <= 60) && (this.vida >= 41)) {
            this.velocidade = this.velocidadeB;
        } else if ((this.vida <= 40) && (this.vida >= 21)) {
            this.velocidade = this.velocidadeC;
        } else {
            this.velocidade = this.velocidadeD;
        }


        if (!nave.vida <= 0) {
            this.x += this.velocidade;

            
            if (this.estado === 'ataque2') {
                this.y += this.velocidadeY;

                if (this.y < 0 || this.y > ctx.canvas.height - this.imagem.height + 384) {
                    this.velocidadeY *= -1;
                }
            }
        }
    },

    desenhar: function() {
        this.spritesheet.desenhar(this.x, this.y);
        this.spritesheet.proximoQuadro();

        if (this.estado == 'normal'){
            this.spritesheet.linha = 0;
        }
        if ((this.estado == 'ataque1')||(this.estado == 'ataque3')){
            this.spritesheet.linha = 1;
        }
        if (this.estado == 'ataque2'){
            this.spritesheet.linha = 2;
        }
        if (nave.vida <=0){
            ESCUDO.pause();
            this.spritesheet.linha= 3;
            this.spritesheet.intervalo= 150;
        }

        var ctx = this.context;       
        ctx.save();
        ctx.strokeStyle = 'yellow';
        var rets = this.retangulosColisao();
        for (var i in rets) {
            var r = rets[i];
            //ctx.strokeRect(r.x, r.y, r.largura, r.altura);
        }
        ctx.restore();
    },

    retangulosColisao: function() {
        return [{
            x: this.x,
            y: this.y,
            largura: this.imagem.width - 128,
            altura: this.imagem.height - 384
        }];
    },


    escolherAtaque: function() {
        var ataque = Math.floor(Math.random() * 3) + 1;
        this.estado = 'ataque' + ataque;
        this.tempoAtaque = 0;

        switch (ataque) {
            case 1:
                this.duracaoAtaque = 5000;
                this.chamarOvnis();
                break;
            case 2:
                this.duracaoAtaque = 5000;
                this.quicar();
                break;
            case 3:
                this.duracaoAtaque = 6000;
                this.atirarLaser();
                break;
        }
    },


    chamarOvnis: function() {
        ESCUDO.pause();
        var ngin = this;
        if (this.invocarInterval) clearInterval(this.invocarInterval);

        this.invocarInterval = setInterval(function() {
            if (ngin.vida <= 0)return;
            if (ngin.estado !== 'ataque1') return;
            novoOvni();
        }, 500);

        setTimeout(function() {
            clearInterval(ngin.invocarInterval);
        }, this.duracaoAtaque);
    },

    quicar: function() {
        if (ngin.vida <= 0) return;
        ESCUDO.currentTime = 2.0;
        ESCUDO.play();
        this.invencivel = true;
        this.velocidade = 5;
        this.velocidadeY = 5;
    },

    atirarLaser: function() {
        ESCUDO.pause();
        var ngin = this;
        if (this.tiroInterval) clearInterval(this.tiroInterval);

        this.tiroInterval = setInterval(function() {
            if (ngin.vida <= 0) return;
            if (ngin.estado !== 'ataque3') return;
            if (nave.vida <= 0 )return;
            var tiro = new Tiro(ngin.context, ngin);
            tiro.y = ngin.y + 128;
            tiro.x = ngin.x + 64;
            tiro.velocidade = -400; // vai pra baixo
            tiro.cor = 'cyan';

            ngin.animacao.novoSprite(tiro);
            ngin.colisor.novoSprite(tiro);
        }, 300);

        setTimeout(function() {
            clearInterval(ngin.tiroInterval);
        }, this.duracaoAtaque);
    },


    colidiuCom: function(outro) {
        if (outro instanceof Tiro) {
            if (this.invencivel) return; 

            DANONGIN.currentTime = 0.0;
            DANONGIN.play();
            this.vida--;
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);

            if (this.vida <= 0) {
                var nginho = new Nginho(this.context, imgNginho, ngin);
                this.animacao.excluirSprite(this);
                this.colisor.excluirSprite(this);
                this.animacao.novoSprite(nginho);
                var explosaoN = new ExplosaoNgin(this.context,
                    imgBoomNgin, ngin);
                this.animacao.novoSprite(explosaoN);
            }
        }
        if (outro instanceof TiroLateral) {
            if ((this.estado == 'ataque1')||(this.estado == 'ataque3')
            ||(this.estado == 'normal')) return;
            DANONGIN.currentTime = 0.0;
            DANONGIN.play();
            this.vida -=0.25;
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);

            if (this.vida <= 0) {
                var nginho = new Nginho(this.context, imgNginho, ngin);
                this.animacao.excluirSprite(this);
                this.colisor.excluirSprite(this);
                this.animacao.novoSprite(nginho);
                var explosaoN = new ExplosaoNgin(this.context,
                    imgBoomNgin, ngin);
                this.animacao.novoSprite(explosaoN);
            }
        }
    }
};
