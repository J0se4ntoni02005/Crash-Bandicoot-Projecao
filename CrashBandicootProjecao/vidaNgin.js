function VidaNgin(context, imagem) {
    this.context = context;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;

    this.spritesheet = new Spritesheet(context, imagem, 6, 1);
    this.spritesheet.linha = 0;
    this.spritesheet.intervalo = 0;

}

VidaNgin.prototype = {
    atualizar: function(){        
        var ctx = this.context;
        
        if((ngin.vida <= 100) && (ngin.vida >= 81)){
            this.spritesheet.linha = 0;
        }else if((ngin.vida <= 80.75) && (ngin.vida >= 61)){
            this.spritesheet.linha = 1;
            
        }else if((ngin.vida <= 60.75) && (ngin.vida >= 41)){
            this.spritesheet.linha = 2;
            
        } else if((ngin.vida <= 40.75) && (ngin.vida >= 21)){
            this.spritesheet.linha = 3;
            
        } else if((ngin.vida <= 20.75) && (ngin.vida >= 1)){
            this.spritesheet.linha = 4;
            
        } else {
            this.spritesheet.linha = 5;
        }
        
    },
    desenhar: function(){
        this.spritesheet.desenhar(this.x, this.y);
    }
}