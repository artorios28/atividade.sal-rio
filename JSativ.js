// Declare suas variáveis aqui
let idade = 15;
let generoFilme = "terror";
let temAcompanhanteAdulto = false;

// Use switch/case para dar recomendações baseadas no gênero
 switch (generoFilme) {
  case "terror":
        if (idade>=16||temAcompanhanteAdulto){
            console.log("Voçê pode assitir ao filme de terror");
 } else {
    console.log("Voçê não pode assitir ao filme de terror");
 }
 console.log("Recomendação: Fimes de terror são intensos e cheios de suspense ");
break;
}
            
