let nome = prompt("Insira seu nome: ");
let renda = prompt("Insira sua renda mensal: ");

do{
    renda = Number(prompt("Insira sua renda mensal: "));
}
while (isNaN(renda));
let despesas = prompt("Insira a quantidade de despesas mensais: ");
do{
    despesas = Number(prompt("Insira a quantidade de despesas mensais: "));
}
while (isNaN(despesas));

if (despesas < 1){
    despesas = 1;
}else if (despesas > 5){
    despesas = 5;
}
let soma = 0;
let totalDespesa = 0;

for (let i = 1; i < Number(despesas) + 1; i++) {
    let valor = Number(prompt("Insira o valor da despesa  " + i ));
    soma = valor;
    totalDespesa = soma + valor;
}
let sobra = renda - totalDespesa
let texto = ""
if (totalDespesa > renda){
    texto ="⚠️ Atenção: você gastou mais do que ganhou!";
}else if (sobra >= (renda * 30)/100){
    texto ="✅ Ótimo: boa margem de sobra!";
}else{
    texto="🙂 Ok: dá para melhorar a sobra!"
}
console.log("Nome: " + nome + "\nSua renda mensal: " + renda + "\nValor total de despesas: " + totalDespesa + "\nSobra ao fim do mês: " + sobra + "\n" + texto)
alert("Nome: " + nome + "\nSua renda mensal: " + renda + "\nValor total de despesas: " + totalDespesa + "\nSobra ao fim do mês: " + sobra + "\n" + texto)