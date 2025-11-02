function Tiro(context, nave) {
    this.context = context;
    this.nave = nave

    this.largura = 4;
    this.altura = 20;
    this.x = nave.x + 18;
    this.y = nave.y - this.altura;
    this.velocidade = 400;

    this.cor = 'red';

    SOM_TIRO.currentTime = 0.0;
    SOM_TIRO.play();
}

Tiro.prototype = {
    atualizar: function(){
         var incremento = 
            this.velocidade * this.animacao.decorrido / 1000;
           
            this.y -= incremento;
        



        //Excluir o tiro quando sumir da tela
        if (this.y + this.altura < 0 || this.y > this.context.canvas.height ){
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
        }
    },
    desenhar: function(){
        var ctx = this.context;
        ctx.save();
        ctx.fillStyle = this.cor;
        ctx.fillRect(this.x, this.y, this.largura, this.altura);
        ctx.restore();
        ctx.save();
        ctx.strokeStyle = 'purple'; 
        var rets = this.retangulosColisao();
        for (var i in rets) {
        var r = rets[i];
        ctx.strokeRect(r.x, r.y, r.largura, r.altura);
    }
        ctx.restore();
    },

    retangulosColisao: function() {
    var rets = [];

    // retangulo de colisão
    rets.push({
        x: this.x,
        y: this.y,
        largura: this.largura,
        altura: this.altura
    });
    return rets;
    },
    colidiuCom: function() {
    console.log('WOAH');
    
    }
    
}