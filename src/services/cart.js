
//Adiciona um item ao carrinho do usuário
async function addToCart(userCart, item){
  userCart.push(item);
  return userCart;

}
//Remove um item do carrinho do usuário
async function removeFromCart(userCart, name){
    const index = userCart.findIndex(item => item.name === name);
    if (index !== -1) {
        userCart.splice(index, 1);
    }
    return userCart;
}

//Diminui a quantidade de um item no carrinho do usuário
async function decreaseCartItemQuantity(userCart, itemName) {
    const item = userCart.find(item => item.name === itemName);
    if (item) {
        if (item.quantity === 1) {
            // Remove o item se a quantidade for 1
            userCart = userCart.filter(i => i.name !== itemName);
            console.log(`O item ${itemName} foi removido do carrinho pois a quantidade chegou a zero.`);
        } else if (item.quantity > 1) {
            // Diminui 1 da quantidade se for maior que 1
            item.quantity -= 1;
            item.subtotal = () => item.price * item.quantity;
        }
    }
    return userCart;
}

//Calcula o total do carrinho do usuário
async function calculateCartTotal(userCart){
    return userCart.reduce((total, item) => total + item.subtotal(), 0);

}

//Exibe os itens do carrinho do usuário
async function displayCart(userCart){
    userCart.forEach(item => {
        console.log(` ${item.name}, Preço: R$${item.price.toFixed(2)}, Quantidade: ${item.quantity}, Subtotal: R$${item.subtotal().toFixed(2)}`);
    });
}

export {addToCart, removeFromCart, decreaseCartItemQuantity, calculateCartTotal, displayCart};