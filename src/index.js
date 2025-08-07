import createItem from "./services/item.js";
import * as cartService from "./services/cart.js";

const cart=[]
const wishlist=[]
console.log("Bem-vindo ao Shopee Simulator!");

const item1 = await createItem("Tênis Mizano", 149.99, 2);
const item2 = await createItem("Fone Bluetooth", 79.55, 1);
const item3 = await createItem("Camiseta Estampada Hireng", 44.75, 1);

await cartService.addToCart(cart, item1);
await cartService.addToCart(cart, item2);
await cartService.addToCart(cart, item3);

const total = await cartService.calculateCartTotal(cart);
await cartService.displayCart(cart);
console.log("Total do carrinho: R$", total.toFixed(2));

await cartService.removeFromCart(cart, item2.name);
console.log("Item removido do carrinho:", item2.name);

await cartService.displayCart(cart);

//Diminui um item no carrinho
cartService.decreaseCartItemQuantity(cart, item3.name);
console.log("Quantidade reduzida do item:", item3.name);

const newTotal = await cartService.calculateCartTotal(cart);
console.log("Novo total do carrinho: R$", newTotal.toFixed(2));

await cartService.displayCart(cart);
