function CaixaAku(context, imagem, imgBoom) {
    this.context = context;
    this.imagem = imagem;
    this.imgBoom = imgBoom;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
}
CaixaAku.prototype = {
    atualizar: function(){
        var incremento = 
            this.velocidade * this.animacao.decorrido / 1000;
        
        this.y += incremento;

        if(this.y > this.context.canvas.height) {
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
        }
    },
    desenhar: function(){
        var ctx = this.context;
        var img = this.imagem;
        ctx.drawImage(img, this.x, this.y, img.width, img.height);
               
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
    var rets = [];

    // retangulo de colisão
    rets.push({
        x: this.x,
        y: this.y,
        largura: this.imagem.width,
        altura: this.imagem.height
    });
    return rets;
    },
    colidiuCom: function(outro) {
        if (outro instanceof Tiro) {
            CAIXAAKU.currentTime = 0.0;
            CAIXAAKU.play();
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
            var explosao = new Explosao(this.context, 
                this.imgBoom, this.x, this.y);
                this.animacao.novoSprite(explosao);
                if (nave.vida>=3) 
                    return;
                nave.vida++;
        }
        if (outro instanceof TiroLateral) {
            CAIXAAKU.currentTime = 0.0;
            CAIXAAKU.play();
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
            var explosao = new Explosao(this.context, 
                this.imgBoom, this.x, this.y);
                this.animacao.novoSprite(explosao);
                if (nave.vida>=3) 
                    return;
                nave.vida++;
        }
        }
    }
