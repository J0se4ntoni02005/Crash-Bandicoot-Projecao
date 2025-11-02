function Cristal(context, imagem) {
    this.context = context;
    this.imagem = imagem;
    this.velocidade = 0;
    this.x = 0;
    this.y = 0;
}
Cristal.prototype = {
    atualizar: function(){
        var incremento = 
            this.velocidade * this.animacao.decorrido / 1000;
            
        if (this.y <= this.context.canvas.height / 2 - this.imagem.height / 2){
            this.y += incremento;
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
        
    }
}