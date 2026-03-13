// Mega biblioteca ULTRA +1000 símbolos organizados
const simbolos = {
"Among Us":["ඞ","ඩ","ඬ","ඣ","ඩඩ","ඞඞ"],
"Coronas":["♛","♚","♕","♔","♖","♗","♘","♙"],
"Estrellas":["★","☆","✦","✧","✩","✪","✫","✬","✭","✮","✯","✰","✱","✲","✳","✴","✵","✶","✷","✸","✹","✺","✻","✼","✽","✾","✿","❀","❁","❂","❃","❄","❅","❆","❇","❈","❉","❊","❋"],
"Corazones":["♡","♥","❥","❦","❧","❤","❣","💕","💞","💓","💗"],
"Flechas":["➤","➣","➥","➦","➧","➨","➩","➪","➫","➬","➭","➮","➯","➱","➲","➳","➴","➵","➶","➷","➸","➹","➺","➻"],
"Flores":["✿","❀","❁","❃","❈","❉","❊","⚘","⚜","❦"],
"Calaveras":["☠","☬","☢","☣","☤","☥","☦","☧","☨","☩","☪","☫","☭","☮","☯"],
"Formas":["◆","◇","◈","◉","◎","●","○","◌","◍","◐","◑","◒","◓","◔","◕","◖","◗","◘","◙"],
"Mágicos":["⌁","⌘","⌖","⌗","⌬","⌭","⌯","⌘","⌁","⌂","⌃","⌄","⌅","⌆","⌇"],
"Gamer Extra":["⚔","🛡","⚙","⚡","🔥","💀","🎮","👑","🏆","🎯"],
"Decorativos":["꧁","꧂","༒","࿐","ঔ","ঌ","ৡ","ঐ","ৎ","৴","৵"],
"Crucifix":["✞","✟","✠","✝","☩","☨","☦"],
"Circulos":["⚫","⚪","⚬","⚭","⚮","⚯","⚲","⚳","⚴","⚵","⚶","⚷"]
};

const grid = document.getElementById("grid");

for(const categoria in simbolos){
    let catTitle = document.createElement("div");
    catTitle.className="categoria";
    catTitle.innerText=categoria;
    grid.appendChild(catTitle);
    
    let catGrid = document.createElement("div");
    catGrid.className="grid";
    
    simbolos[categoria].forEach(sim=>{
        let div=document.createElement("div");
        div.className="simbolo";
        div.innerText=sim;
        div.title=categoria;
        div.onclick=function(){
            document.getElementById("nombre").value+=sim;
        };
        catGrid.appendChild(div);
    });
    
    grid.appendChild(catGrid);
}

function copiar(){
    let texto=document.getElementById("nombre");
    texto.select();
    document.execCommand("copy");
    alert("Nombre copiado 👍");
}

function limpiar(){
    document.getElementById("nombre").value="";
}

function espacio(){
    document.getElementById("nombre").value+="ㅤ";
}

function filtrar(){
    let filtro=document.getElementById("buscar").value.toLowerCase();
    document.querySelectorAll(".simbolo").forEach(div=>{
        if(div.innerText.toLowerCase().includes(filtro)){
            div.style.display="block";
        } else {
            div.style.display="none";
        }
    });
}