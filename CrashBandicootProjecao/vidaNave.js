function VidaNave(context, imagem) {
    this.context = context;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
    this.pontos = 0;

    this.spritesheet = new Spritesheet(context, imagem, 3, 1);
    this.spritesheet.linha = 0;
    this.spritesheet.intervalo = 0;



}

VidaNave.prototype = {
    atualizar: function(){        
        if(nave.vida > 2.00){
            this.spritesheet.linha = 0;
        }else if((nave.vida <= 2.00) && (nave.vida > 1.00)){
            this.spritesheet.linha = 1;
        }else if((nave.vida <= 1.00) && (nave.vida > 0.00)){
            this.spritesheet.linha = 2;
        } else {
            this.animacao.excluirSprite(this);
        }

        if(nave.vida >= 3){
            nave.vida = 3;
        }
    },
    desenhar: function(){
        this.spritesheet.desenhar(this.x, this.y);

        var ctx = this.context;

        ctx.save();
        ctx.fillStyle = 'yellow';
        ctx.strpokeStyle = 'black';
        ctx.font = '40px CrashFont';
        ctx.fillText('Score: '+this.pontos, 15, 45);
        ctx.restore();

    }
}