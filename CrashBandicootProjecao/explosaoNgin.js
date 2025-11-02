function ExplosaoNgin(context, imagem, ngin) {
    this.context = context;
    this.imagem = imagem;
    this.spritesheet = new Spritesheet(context, imagem, 1, 13);
    this.spritesheet.intervalo = 50;
    this.x = ngin.x;
    this.y = ngin.y;
        var explosaoN = this;
    this.fimDaExplosaoN = null;
    this.spritesheet.fimDoCiclo = function(){
        explosaoN.animacao.excluirSprite(explosaoN);
        if (explosaoN.fimDaExplosaoN) explosaoN.fimDaExplosaoN();
    }

    BOOMNGIN.currentTime = 0.0;
    BOOMNGIN.play();
}

ExplosaoNgin.prototype = {
    atualizar: function(){
        
    },
    desenhar: function(){
        this.spritesheet.desenhar(this.x, this.y);
        this.spritesheet.proximoQuadro();
    }
}