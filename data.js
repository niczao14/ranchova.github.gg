// Receitas do Rancho Vale Esmeralda (quantidades por lote, conforme o livro de receitas do jogo).
// Os preços vêm da Gazeta Comercial (gazette.js) e da atualização do condado (county-prices.js).
const BotanicaData = (() => {
const county = typeof module !== 'undefined' ? require('./county-prices.js') : CountyPrices;
const gazette = typeof module !== 'undefined' ? require('./gazette.js').gazetteItems : gazetteItems;
const recipes = [
 {id:'caixaMirtilo',name:'Caixa de Mirtilo-silvestre',yield:6,ingredients:{'Caixa de Madeira':1,'Mirtilo-silvestre':100}},
 {id:'queijo',name:'Queijo',yield:5,ingredients:{'Leite':5,'Levedura':1,'Limão':1,'Embalagem de Papel':1}},
 {id:'garrafaAlcool',name:'Garrafa de Álcool',yield:11,ingredients:{'Cana':15,'Garrafa de Vidro':2,'Levedura':2}},
 {id:'amidoMilho',name:'Amido de Milho',yield:6,ingredients:{'Milho':10,'Moedor':2}},
 {id:'polpaPessego',name:'Polpa de Pêssego',yield:5,ingredients:{'Ameixa-do-riacho':10,'Água':2,'Garrafa de Vidro':2}},
 {id:'geleiaPimenta',name:'Geléia de Pimenta',yield:5,ingredients:{'Açúcar Refinado':1,'Pimenta':9,'Água':1,'Sal':1}},
 {id:'polpaMaca',name:'Polpa de Maçã',yield:5,ingredients:{'Maçã':10,'Água':2,'Garrafa de Vidro':2}},
 {id:'geleiaCitricas',name:'Geléia de Frutas Cítricas',yield:5,ingredients:{'Açúcar Refinado':1,'Polpa de Laranja':2,'Polpa de Limão':2}},
 {id:'iogurte',name:'Iogurte',yield:5,ingredients:{'Leite':5,'Levedura':1,'Garrafa de Vidro':1}},
 {id:'molhoPimenta',name:'Molho de Pimenta',yield:5,ingredients:{'Pimenta':10,'Garrafa de Vidro':2,'Óleo de Milho':2,'Ervas Aromáticas':1}},
 {id:'polpaPera',name:'Polpa de Pera',yield:5,ingredients:{'Pera':10,'Água':2,'Garrafa de Vidro':2}},
 {id:'racao',name:'Ração',yield:10,ingredients:{'Milho':2,'Trigo':2}},
 {id:'manteiga',name:'Manteiga',yield:5,ingredients:{'Leite':4,'Garrafa de Vidro':1,'Embalagem de Papel':2}},
 {id:'polpaPimenta',name:'Polpa de Pimenta',yield:5,ingredients:{'Pimenta':10,'Água':2,'Garrafa de Vidro':1}}
].map(recipe => ({time:25, ...recipe}));
// Preço unitário em centavos, pela Gazeta (edição XLIX).
const quote = name => {
  const item = gazette.find(i => county.canonicalName(i.name) === county.canonicalName(name));
  return item ? [item.min, item.max] : null;
};
const salePrices = {};
for (const recipe of recipes) { const price = quote(recipe.name); if (price) salePrices[recipe.id] = price; }
// Insumos: Gazeta; plantas e coletas usam a compra da Fazenda Venda quando houver.
// Insumos sem preço (hoje, só Água) ficam de fora e aparecem como custo parcial.
const ingredientPrices = {}, ingredientPriceSources = {};
for (const name of new Set(recipes.flatMap(recipe => Object.keys(recipe.ingredients)))) {
  const official = quote(name);
  if (official) ingredientPrices[name] = official;
  const updated = county.find(name, true);
  if (updated) { ingredientPrices[name] = [updated.min, updated.max]; ingredientPriceSources[name] = {name: updated.name, origin: updated.origin}; }
}
return {recipes, ingredientPrices, salePrices, ingredientPriceSources};
})();
if (typeof module !== 'undefined') module.exports = BotanicaData;
