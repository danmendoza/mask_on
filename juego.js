var corona_killer;
var pasos, der, izq, up, down;//1, 2, izq o der 
var num_celdas_x, num_celdas_y;
var paso_en_x, paso_en_y;

var valor_vida, valor_fuego, valor_mask;
var vida;

var tam_celda = 10;

var img_fuego = ["https://mural.uv.es/damenca/64x64-Fix/fuego/llama_3.png", "https://mural.uv.es/damenca/64x64-Fix/fuego/llama_2.png", "https://mural.uv.es/damenca/64x64-Fix/fuego/llama_1.png"];

var img_virus = ["https://mural.uv.es/damenca/64x64-Fix/corona/corona_1.png", "https://mural.uv.es/damenca/64x64-Fix/corona/corona_2.png", "https://mural.uv.es/damenca/64x64-Fix/corona/corona_3.png", "https://mural.uv.es/damenca/64x64-Fix/corona/corona_4.png"];

var img_mask = ["https://mural.uv.es/damenca/64x64-Fix/mascaras/mask_1.png", "https://mural.uv.es/damenca/64x64-Fix/mascaras/mask_2.png", "https://mural.uv.es/damenca/64x64-Fix/mascaras/mask_3", "https://mural.uv.es/damenca/64x64-Fix/mascaras/mask_4"];
var mask_on;//inicialmente es falsa, hay que cogerla!
var take_mask;

//variables para controlar el nivel de vida del killer y el fin del juego
var img_termo = ["https://mural.uv.es/damenca/64x64-Fix/termometro/termo_0", "https://mural.uv.es/damenca/64x64-Fix/termometro/termo_1", "https://mural.uv.es/damenca/64x64-Fix/termometro/termo_2","https://mural.uv.es/damenca/64x64-Fix/termometro/termo_3", "https://mural.uv.es/damenca/64x64-Fix/termometro/termo_4", "https://mural.uv.es/damenca/64x64-Fix/termometro/termo_5", "https://mural.uv.es/damenca/64x64-Fix/termometro/termo_6"];
var vida_full ;
var end_game;


var audios_damage = ["https://mural.uv.es/damenca/audios_mp3/damage1.mp3", "https://mural.uv.es/damenca/audios_mp3//damage2.mp3", "https://mural.uv.es/damenca/audios_mp3/damage3.mp3","https://mural.uv.es/damenca/audios_mp3/damage4.mp3", "https://mural.uv.es/damenca/audios_mp3/damage5.mp3", "https://mural.uv.es/damenca/audios_mp3/damage6.mp3"];

var audios_damage_locales = ["audios_mp3/damage1.mp3", "audios_mp3/damage2.mp3" , "audios_mp3/damage3.mp3", "audios_mp3/damage4.mp3", "audios_mp3/damage5.mp3", "audios_mp3/damage6.mp3"]
var audio_random;

var audios_pop = ["https://mural.uv.es/damenca/audios_mp3/pop1.mp3", "https://mural.uv.es/damenca/audios_mp3/pop2.mp3"];
var paper_plus;
var paper_src = "https://mural.uv.es/damenca/64x64-Fix/paper_2.png";


var resistire = "https://mural.uv.es/damenca/resistire.mp3";

//variables para controlar el tiempo
var milisecs;
var secs = 60;
var tiempo;
var fin;
//variables para las colisiones
var inside, still_inside;


var volumen_x_fuego, volumen_y_fuego;

var volumen_x_fuego;
var volumen_y_fuego;

var volumen_x_killer;
var volumen_y_killer;

var vector_virus = [];
var virus_random;
var vector_fuego = [];
var elemento_fuego;
var x_random ,y_random;
var fuego_random;

function startGame() {

    end_game = false;
    myGameArea.start();
    ancho_canvas = myGameArea.canvas.width;
    alto_canvas = myGameArea.canvas.height;
    num_celdas_x = ancho_canvas/tam_celda;//nº de celdas en x
    num_celdas_y = alto_canvas/tam_celda; //nº de celdas en y
    vida_full = img_termo.length-1; 
    vida = vida_full;
    
    damage_sound = new sound();


    x_random = getRndInteger(30, 460);
    y_random = getRndInteger(30, 220);
    paper = new component_paper(32,32,paper_src, x_random, y_random);
    

    corona_killer = new component(48, 56, "https://mural.uv.es/damenca/64x64-Fix/killers_der/corona_killer_0_der.png", tam_celda,5*tam_celda, "image");

    fuego = new component(48, 56, img_fuego[0], (num_celdas_x*tam_celda)/2, (num_celdas_y*tam_celda)/2, "image"); 

    mask = new component(32, 32, img_mask[0], 10*tam_celda,(num_celdas_y*tam_celda)/2, "image");

    termometro = new component(48, 64, img_termo[0], ancho_canvas-(0.12*ancho_canvas), alto_canvas-(0.95*alto_canvas), "image", vida);

    temporizador = new component("20px", "Consolas", "#54FC13", 2*tam_celda, 2*tam_celda, "text");


    puntuacion = new component("20px", "Consolas", "white", ancho_canvas/2, tam_celda*2,"text" );    

    initvars();
}

function getRndInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1) ) + min;
}

function sound(src) {
  this.sound = document.createElement("audio");
  this.sound.src = src;
  this.sound.setAttribute("preload", "auto");
  this.sound.setAttribute("controls", "none");
  this.sound.style.display = "none";
  document.body.appendChild(this.sound);
  this.play = function(){
    this.sound.play();
  }
  this.pause = function(){
    this.sound.pause();
  }
  this.load = function(){
    this.sound.load();
  }
}



var myGameArea = {
    canvas : document.createElement("canvas"),
    start : function() {
        this.canvas.width = 500;
        this.canvas.height = 240;
        this.context = this.canvas.getContext("2d");
        //document.body.insertBefore(this.canvas, document.body.childNodes[0]);
        //document.getElementById("lienzo").appendChild(document.getElementsByTagName("canvas"));
        document.getElementById("lienzo").insertBefore(this.canvas, document.getElementById("lienzo").childNodes[0]);

        this.frameNo = 0;
        this.interval = setInterval(updateGameArea, 20);
        },
    clear : function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    },
    stop : function() {
      clearInterval(this.interval);
    },
    discretizar : function() {
        var i = 0, j = 0 ;
        //this.context.beginPath();
        this.context.strokeStyle = 'black';
        this.context.lineWidth = '1';

        for(i; i < (this.canvas.width * this.canvas.height); i+=tam_celda){
            this.context.beginPath();
            this.context.moveTo(i,0);
            this.context.lineTo(i, this.canvas.height);
            this.context.stroke();
            this.context.closePath()
            this.context.beginPath();
            this.context.moveTo(0,i);
            this.context.lineTo(this.canvas.width, i);
            this.context.stroke();
            this.context.closePath()
        }
    }
}

function initvars(){

    fin = false;

    der = true;
    izq = false;
    up = false;
    down = false;


    volumen_x_fuego_ini = tam_celda;
    volumen_y_fuego_ini = (3*tam_celda);
    volumen_x_fuego = (4*tam_celda);
    volumen_y_fuego = (7*tam_celda);

    volumen_x_killer = (2*tam_celda);
    volumen_y_killer = (5*tam_celda);

    volumen_x_papel = (4*tam_celda);
    volumen_y_papel = (6*tam_celda);

    volumen_x_mask = (3 * tam_celda);
    volumen_y_mask = (6 * tam_celda);

    //volumen_x_virus = 
    //volumen_y_virus = 

    pasos = 1;
    milisecs = 0;
    tiempo = 60;
    mask_on = false;

    inside = false;
    still_inside = 0;
    take_mask = false;
    take_paper = false;
    paper_plus = 0;

    vector_fuego = [];
    vector_virus = [];

    //resistire_song.stop();

}


function component(width, height, color, x, y, type, vida) {
    this.type = type;
    this.width = width;
    this.height = height;
    this.speedX = 0;
    this.speedY = 0;            
    this.x = x;
    this.y = y;  
    this.vida = vida;  

    if (type == "image") {
        this.image = new Image();
        this.image.src = color;
        this.x = x;
        this.y = y; 
    }
    if(type == "text"){
        this.text = vida;
    }
    this.update = function() {

        ctx = myGameArea.context;
        if (type == "image") {
            ctx.drawImage(this.image, 
                this.x, 
                this.y,
                this.width, this.height);
        }
        else if(type ==  "text"){

            //if(tiempo == 40)
              //  color = "red";

            ctx.font = this.width + " " + this.height;
            ctx.fillStyle = color;
            ctx.fillText(this.text, this.x, this.y);
        
        }

        else {
            ctx.fillStyle = color;
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }
    }
    this.newPos = function() {
        this.x += this.speedX;
        this.y += this.speedY;        
    }
    
    this.nextframe_mascara = function(){
        valor_mask = tiempo%4;
        if(milisecs%20==0)
        {
            this.image.src = img_mask[valor_mask];
        }
    }
    

    this.nextemperature = function(){
        if(this.vida == 6)
            valor_vida = 0;
        else if(this.vida == 5)
            valor_vida = 1;
        else if(this.vida == 4)
            valor_vida = 2;
        else if(this.vida == 3)
            valor_vida = 3;
        else if (this.vida == 2)
            valor_vida = 4;
        else if (this.vida == 1)
            valor_vida = 5;
        else if (this.vida <= 0)
            valor_vida = 6; 

        this.image.src = img_termo[valor_vida];            
    }
}
function component_fuego(width, height, url, x, y, valor_fuego){
    this.width = width;
    this.height = height;           
    this.image = new Image();
    this.image.src = url;
    this.x = x;
    this.y = y;
    this.valor_fuego = valor_fuego;
    this.still_inside = 1;
    //var inside = false;


    this.update = function() {

        ctx = myGameArea.context;
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        
        if(((corona_killer.x+volumen_x_killer <= (this.x + volumen_x_fuego))&&((corona_killer.x+volumen_x_killer) >= (this.x - volumen_x_fuego_ini) ))
        && ((corona_killer.y >= (this.y - volumen_y_fuego_ini) )&&((corona_killer.y+volumen_y_killer) <= this.y + volumen_y_fuego)))
        {   
            this.inside = true;
            this.still_inside++;           
        }
        else
        {
            this.inside = false;
            this.still_inside = 1;
        }

        if(this.still_inside%50==0)//podria determinar el nivel de dificultad
        {
            termometro.vida--;
            audio_random = Math.floor(Math.random() * 6);
            damage_sound = new sound(audios_damage[audio_random]);
            damage_sound.play();
        }

        if(termometro.vida <= 0){
            finalizar();        
        }

        
        }

    this.nextframe_fuego = function(){
    if(tiempo%3==0){
        this.valor_fuego++;
        if(this.valor_fuego>img_fuego.length-1)
            this.valor_fuego = 0;       
    } 
    if(milisecs%120==0)
        {
            this.image.src = img_fuego[this.valor_fuego];
            this.valor_fuego++;
              
        }
    }
}

function component_virus(width, height, url, x, y, valor_virus){
    this.width = width;
    this.height = height;           
    this.image = new Image();
    this.image.src = url;
    this.x = x;
    this.y = y;
    this.valor_virus = valor_virus;
    this.still_inside = 1;
    //var inside = false;


    this.update = function() {

        ctx = myGameArea.context;
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        
        if(((corona_killer.x+volumen_x_killer <= (this.x + volumen_x_fuego))&&((corona_killer.x+volumen_x_killer) >= (this.x - volumen_x_fuego_ini) ))
        && ((corona_killer.y >= (this.y - volumen_y_fuego_ini) )&&((corona_killer.y+volumen_y_killer) <= this.y + volumen_y_fuego)))
        {   
            this.inside = true;
            this.still_inside++;           
        }
        else
        {
            this.inside = false;
            this.still_inside = 1;
        }

        if(this.still_inside%30==0)//podria determinar el nivel de dificultad
        {
            termometro.vida = termometro.vida - 2;
            audio_random = Math.floor(Math.random() * 6);
            damage_sound = new sound(audios_damage[audio_random]);
            damage_sound.play();
        }

        if(termometro.vida <= 0){
            finalizar();        
        }

        
        }

    this.nextframe_virus = function(){
    if(tiempo%4==0){
        this.valor_virus++;
        if(this.valor_virus>img_virus.length-1)
            this.valor_virus = 0;       
    } 
    if(milisecs%120==0)
        {
            this.image.src = img_virus[this.valor_virus];
            this.valor_virus++;
              
        }
    }
}

function component_paper(width, height, url, x, y){
    this.width = width;
    this.height = height;           
    this.image = new Image();
    this.image.src = url;
    this.x = x;
    this.y = y;
    take_paper = false;
    this.activo = true;



    this.update = function() {


        ctx = myGameArea.context;
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);

        if( ((corona_killer.x+volumen_x_killer <= (this.x + volumen_x_papel))&&((corona_killer.x+volumen_x_killer) >= (this.x - volumen_x_papel) )) && ((corona_killer.y >= (this.y - volumen_y_papel) )&&((corona_killer.y+volumen_y_killer) <= (this.y + volumen_y_papel) )))
        {   

            take_paper = true;
            pop_sound = new sound("https://mural.uv.es/damenca/audios_mp3/pop1.mp3");
            pop_sound.play(); 
            this.activo = false;
            paper_plus++;
            

            if(termometro.vida < vida_full)
                    termometro.vida++;         
        }

        
        }


}



function updateGameArea() {

    //la partida dira 60 segundos
    if(fin == true || tiempo <= 0)
    {
        myGameArea.clear();
        finalizar();
    }

    else{

        myGameArea.clear();
     
        if(milisecs%60 == 0){
            x_random = getRndInteger(30, 460);
            y_random = getRndInteger(30, 220);
            fuego_random = getRndInteger(0, 2);
            elemento = new component_fuego(48, 56, img_fuego[fuego_random], x_random, y_random, fuego_random);
            vector_fuego.push(elemento);    
        }

        if(milisecs%200 == 0){
            x_random = getRndInteger(30, 460);
            y_random = getRndInteger(30, 220);
            virus_random = getRndInteger(0, 3);
            corona = new component_virus(40, 40, img_virus[virus_random], x_random, y_random, virus_random);
            vector_virus.push(corona);
        }

        for(i=0;i<vector_fuego.length;i+=1){
            vector_fuego[i].nextframe_fuego();
            vector_fuego[i].update();
        }

        for(i=0;i<vector_virus.length;i+=1){
            vector_virus[i].nextframe_virus();
            vector_virus[i].update();
        }


        if(paper.activo == false){
            
            x_random = getRndInteger(30, 460);
            y_random = getRndInteger(30, 220);
            paper = new component_paper( 32, 32, paper_src , x_random, y_random);
        }

        termometro.nextemperature();
        termometro.update();

 
        if(fin == false)
        {
            if(mask_on == false)
            {
                mask.nextframe_mascara();
                mask.update();
                if(colision_mask())
                {
                  mask_on = true;
                  clearmove();    
                }
            }
            if(take_paper == false && mask_on == true)
            {
                paper.update();
            }

            puntuacion.text = "Score: " + paper_plus;
            puntuacion.update();
            corona_killer.update();
            temporizador.text =  "Time: " + tiempo ;
            temporizador.update();           
        }

        }


    
    //myGameArea.discretizar();
    milisecs++;
    if(milisecs%secs==0)
        tiempo--;

}





function colision_mask(){

    if(((corona_killer.x+volumen_x_killer <= mask.x + volumen_x_mask)&&((corona_killer.x+volumen_x_killer) >= (mask.x - volumen_x_mask) )) && ((corona_killer.y >= (mask.y - volumen_y_mask) )&&((corona_killer.y+volumen_y_killer) <= mask.y + volumen_y_mask )))
    {   
        take_mask = true;
        resistire_song = new sound("https://mural.uv.es/damenca/audios_mp3/resistire_short.mp3");
        resistire_song.play();
    }

    return take_mask;
}

function colision_paper(){

    if(((corona_killer.x+volumen_x_killer <= paper.x + volumen_x_papel)&&((corona_killer.x+volumen_x_killer) >= paper.x )) && ((corona_killer.y >= paper.y )&&((corona_killer.y+volumen_y_killer) <= paper.y + volumen_y_papel )) && mask_on == true)
    {   
        take_paper = true;
        pop_sound = new sound("https://mural.uv.es/damenca/audios_mp3/pop1.mp3");
        pop_sound.play();

        if(termometro.vida < vida_full)
            termometro.vida++;

    }

    return take_paper;
}

function finalizar(){

    vector_fuego = [];
    vector_virus = [];
    console.log("finalizamos");
    console.log(fin);
    fin = true;
    myGameArea.stop();
    ctx = myGameArea.context;

    ctx.beginPath();
    ctx.fillStyle = "black";
    ctx.fillRect(0,0,ancho_canvas,alto_canvas);
    ctx.closePath();

    ctx.beginPath();
    ctx.font = "Console 30px";
    ctx.fillStyle = "white";
    texto = "#QUEDATEENCASA";
    ctx.fillText(texto, ancho_canvas/2, alto_canvas/2);
    ctx.closePath();
}

////FUNCIONES VIDA PERSONAJE /////////////
function quitarvida(){
    if(still_inside%200==0)
    {
        termometro.vida--;
        console.log("quito vida?");
        audio_random = Math.floor(Math.random() * 6);
        damage_sound = new sound(audios_damage[audio_random]);
        damage_sound.play();
    }
    if(termometro.vida == 0)
        finalizar();
}

function restaurarvida(){
    if(milisecs%300 == 0 && termometro.vida < vida_full)
        termometro.vida++;
}


////FUNCIONES MOVIMIENTO//////////////////
function moveup() {

    if(corona_killer.y > 0)
        corona_killer.speedY = -tam_celda; 

    corona_killer.newPos();
    der = false;
    izq = false;
    up = true;
    down = false;



    if(pasos == 1)
        {
         corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_back/back_1.png" ;
         pasos = 2
        }

        else if(pasos == 2)
        {
            corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_back/back_2.png" ;
            pasos = 1;
        }
}


function movedown() {

    if(corona_killer.y < (alto_canvas - volumen_y_killer))
        corona_killer.speedY = tam_celda; 

    corona_killer.newPos();
    der = false;
    izq = false;
    up = false;
    down = true;



    if(pasos == 1)
        {
            if(mask_on == true){
                corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_front/front_mask_1.png" ;    
            }
            else{
                corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_front/front_face_2.png" ;   
            }       
            pasos = 2;
        }

    else if(pasos == 2)
    {
        if(mask_on == true){
            corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_front/front_mask_2.png" ;   
        }
        
        else{
            corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_front/front_face_2.png" ;
        }
        pasos = 1;
    }
}

function moveleft() {

    if(corona_killer.x > 0)
        corona_killer.speedX = -2*tam_celda; 

    corona_killer.newPos();
    der = false;
    izq = true;
    up = false;
    down = false;


    if(pasos == 1)
        {
            if(mask_on == true){
                corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_izq/corona_killer_3_izq.png" ;    
            }
            else{
                corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_izq/corona_killer_3_izq_face.png" ;   
            }       
            pasos = 2;
        }

    else if(pasos == 2)
    {
        if(mask_on == true){
            corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_izq/corona_killer_4_izq.png" ;  
        }
        
        else{
            corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_izq/corona_killer_4_izq_face.png" ;
        }
        pasos = 1;
    }
}


function moveright() {

    if(corona_killer.x <= (ancho_canvas - (2*tam_celda)))
        corona_killer.speedX = 2*tam_celda;   
    

    corona_killer.newPos();
    der = true;
    izq = false;
    up = false;
    down = false;
    
    if(pasos == 1)
    {
        if(mask_on == true){
            corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_der/corona_killer_3_der.png" ;    
        }
        else{
            corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_der/corona_killer_3_der_face.png" ;   
        }       
        pasos = 2;
    }

    else if(pasos == 2)
    {
        if(mask_on == true){
            corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_der/corona_killer_4_der.png" ;  
        }
        
        else{
            corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_der/corona_killer_4_der_face.png" ;
        }
        pasos = 1;
    }
}

function clearmove() {

    corona_killer.speedX = 0; 
    corona_killer.speedY = 0;
    
    if(der == true && mask_on)
    corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_der/corona_killer_1_der.png" ;
    else if(der == true)
    corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_der/corona_killer_0_der.png" ;
    else if(izq == true && mask_on)
            corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_izq/corona_killer_1_izq_mask.png" ;
    else if(izq == true)
        corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_izq/corona_killer_0_izq_face.png" ;

    else if(down == true && mask_on)
        corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_front/front_mask_1.png" ;  
    else if(down == true)
        corona_killer.image.src = "https://mural.uv.es/damenca/64x64-Fix/killers_front/front_face_1.png" ; 
}
//////////////////////////////////////////


function stopAudio(){
    resistire_song.pause();
}




function pararMusica(){
    var boton_RESTART = document.getElementById("restart");
    boton_RESTART.addEventListener("click",function(){resistire_song.pause()} , false);
}

document.addEventListener("DOMContentLoaded", pararMusica, false);
