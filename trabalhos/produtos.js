class Produto {
  constructor(nome, codigo, preco) {
    this.nome = nome;
    this.codigo = codigo;
    this.preco = preco;
  }

  cadastrarProduto() {
    return `Produto cadastrado:
    Nome: ${this.nome}
    Código: ${this.codigo}
    Preço: R$ ${this.preco.toFixed(2)}`;
  }
}

// Lista de produtos
const listaDeProdutos = [];

 // adicionar produtos
function adicionarProduto(nome, codigo, preco) {
  const produto = new Produto(nome, codigo, preco);
  listaDeProdutos.push(produto);
  console.log(produto.cadastrarProduto());
  console.log("---------------------------");
}

// remover produto pelo código
function removerProduto(codigo) {
  const index = listaDeProdutos.findIndex(produto => produto.codigo === codigo);
  if (index !== -1) {
    const removido = listaDeProdutos.splice(index, 1)[0];
    console.log(`❌ Produto removido: ${removido.nome} (Código: ${removido.codigo})`);
  } else {
    console.log(`⚠️ Nenhum produto encontrado com o código ${codigo}.`);
  }
  console.log("---------------------------");
}

// atualizar preço
function atualizarPreco(codigo, novoPreco) {
  const produto = listaDeProdutos.find(produto => produto.codigo === codigo);
  if (produto) {
    console.log(`💲 Preço do produto "${produto.nome}" atualizado de R$ ${produto.preco.toFixed(2)} para R$ ${novoPreco.toFixed(2)}`);
    produto.preco = novoPreco;
  } else {
    console.log(`⚠️ Nenhum produto encontrado com o código ${codigo}.`);
  }
  console.log("---------------------------");
}

// listar todos os produtos
function listarProdutos() {
  if (listaDeProdutos.length === 0) {
    console.log("📂 Nenhum produto cadastrado.");
  } else {
    console.log("📋 Lista completa de produtos:\n");
    listaDeProdutos.forEach((produto) => {
      console.log(produto.cadastrarProduto());
      console.log("---------------------------");
    });
  }
}

//  Teste 

// Adicionando produtos
adicionarProduto("Notebook", 101, 3500.5);
adicionarProduto("Mouse Gamer", 202, 150.0);
adicionarProduto("Teclado Mecânico", 303, 450.99);
adicionarProduto("Monitor Full HD", 404, 899.9);

// Listando produtos
listarProdutos();

// Atualizando o preço do teclado
atualizarPreco(303, 399.99);

// Removendo o mouse
removerProduto(202);

// Listando novamente
listarProdutos();
