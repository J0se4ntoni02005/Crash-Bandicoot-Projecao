function Nave(context, teclado, imagem, imgBoom, imgAnjo) {
    this.context = context;
    this.teclado = teclado;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
    this.imgBoom = imgBoom;
    this.imgAnjo = imgAnjo;
    this.vida = 0;

    this.spritesheet = new Spritesheet(context, imagem, 3, 2);
    this.spritesheet.linha = 0;
    this.spritesheet.intervalo = 100;
}

Nave.prototype = {
    atualizar: function(){
        var incremento = 
            this.velocidade * this.animacao.decorrido / 1000;
        
        if (this.teclado.pressionada(SETA_ESQUERDA) && this.x > 0)
            this.x -= incremento;
        if (this.teclado.pressionada(SETA_DIREITA) && 
        this.x < this.context.canvas.width - 36)
            this.x += incremento;

        if (this.teclado.pressionada(SETA_CIMA) && this.y > 0)
            this.y -= incremento;
        if (this.teclado.pressionada(SETA_BAIXO) && 
        this.y < this.context.canvas.height - 50)
            this.y += incremento;

        
    },
    desenhar: function(){
        //this.context.drawImage(this.imagem, this.x, this.y,
          //  this.imagem.width, this.imagem.height);
            if (this.teclado.pressionada(SETA_ESQUERDA)) {
                this.spritesheet.linha = 1;
            }
            else if (this.teclado.pressionada(SETA_DIREITA)){
                this.spritesheet.linha = 2;
            }
            else { 
                this.spritesheet.linha = 0;
            }

            this.spritesheet.desenhar(this.x, this.y);
            this.spritesheet.proximoQuadro();

        var ctx = this.context;
        ctx.save();
        ctx.strokeStyle = 'yellow'; 
        var rets = this.retangulosColisao();
        for (var i in rets) {
            var r = rets[i];
            //caixa de colisão
            //ctx.strokeRect(r.x, r.y, r.largura, r.altura); 
    }
        ctx.restore();
    },

    retangulosColisao: function() {
    var rets = [];

    // retangulo de colisão
    rets.push({
        x: this.x,
        y: this.y,
        largura: this.imagem.width -36,
        altura: this.imagem.height - 100
    });
    return rets;
    },
    colidiuCom: function(outro) {
        // Se colidiu com um onvi (ou com n.gin tbmkk)
        if (outro instanceof Ovni){
            if (this.vida > 1) {
            DAMAGE.currentTime = 0.0;
            DAMAGE.play();
            }
            this.vida--;
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);
            var boom1 = new Explosao(this.context, 
                this.imgBoom, outro.x, outro.y);
            this.animacao.novoSprite(boom1);
            if (this.vida <= 0){
                ativarTiro(false);
                var anjo = new Anjo(this.context, imgAnjo, this);
                this.animacao.novoSprite(anjo);                
                this.animacao.excluirSprite(this);
                this.colisor.excluirSprite(this);
                var boom2 = new Explosao(this.context, 
                    this.imgBoom, this.x, this.y);
                this.animacao.novoSprite(boom2);
  
            }
        }
        if (outro instanceof Ngin) {
            DAMAGE.currentTime = 0.3;
            DAMAGE.play();
                this.vida -=0.01;
            if (this.vida <= 0){
                ativarTiro(false);
                var anjo = new Anjo(this.context, imgAnjo, this);
                this.animacao.excluirSprite(this);
                this.colisor.excluirSprite(this);
                this.animacao.novoSprite(anjo);                
                var boom2 = new Explosao(this.context, 
                    this.imgBoom, this.x, this.y);
                this.animacao.novoSprite(boom2);
  
            }}
        if (outro instanceof Tiro){
            if (this.vida > 1) {
            DAMAGE.currentTime = 0.0;
            DAMAGE.play();
            }
            this.vida--;
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);
            var boom1 = new Explosao(this.context, 
                this.imgBoom, outro.x, outro.y);
            this.animacao.novoSprite(boom1);
            if (this.vida <= 0){
                ativarTiro(false);
                var anjo = new Anjo(this.context, imgAnjo, this);
                this.animacao.novoSprite(anjo);                
                this.animacao.excluirSprite(this);
                this.colisor.excluirSprite(this);
                var boom2 = new Explosao(this.context, 
                    this.imgBoom, this.x, this.y);
                this.animacao.novoSprite(boom2);
            }
            
        }
        if (outro instanceof CaixaAku){
            CAIXAAKU.currentTime = 0.0;
            CAIXAAKU.play();
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);
            if (this.vida>=3)
                return;
            this.vida++;
            }
            if (outro instanceof Cristal) {
            CRISTAL.currentTime = 0.6;
            CRISTAL.play();
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);
            finalizacao();
            animacao.desligar();
        }
    },
    atirar: function(){
        var t = new Tiro(this.context, this);
        this.animacao.novoSprite(t);
        this.colisor.novoSprite(t);
    },
    posicionar: function(){
        var canvas = this.context.canvas;
        nave.x = canvas.width / 2 - 18;
        nave.y = canvas.height - 50;
    },
    atirarlado: function(){
        var t1 = new TiroLateral(this.context, this);
        this.animacao.novoSprite(t1);
        this.colisor.novoSprite(t1);
        var t2 = new TiroLateral(this.context, this);
        t2.y = this.y;
        t2.x = this.x;
        t2.velocidade = -400; // vai pra baixo
        this.animacao.novoSprite(t2);
        this.colisor.novoSprite(t2);
    }
}