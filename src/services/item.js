//Cria um item com o subtotal e adiciona ao carrinho do usuário
async function createItem(itemName, itemPrice, quantity) {
    return {
        name: itemName,
        price: itemPrice,
        quantity: quantity,
        subtotal: () => itemPrice * quantity}
}

export default createItem;