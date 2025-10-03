const path = require("path");

//BaseName

console.log(path.basename(__filename));

//nome do Diretorio atual 
console.log(path.dirname(__filename));

//extensão do arquivo 
console.log(path.extname(__filename));

//cria um objeto path
console.log(path.parse(__filename));

//juntar caminhos de arquivos
console.log(path.join(__dirname, "test", "teste.html"));