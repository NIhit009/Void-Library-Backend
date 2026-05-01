const Cart = require("../models/Cart");
const CartItem = require("../models/CartItem");
exports.getAllCartItems = async (req, res) => {
    try {
        const user_id = req.userId;
        const cart = await Cart.find({user_id});
        if (!cart) return res.status(404).json({message: "No cart found for the user.."});
        const cartItem = await CartItem.find({cart_id: cart._id});
        if(!cartItem) return res.status(404).json({message: "No items added yet.."});
        return res.status(200).json({message: "Here are your items..", cartItem});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Something went wrong while retriving the cart items.."});
    }
}

exports.addToCart = async (req, res) => {
    try {
        const {book_id} = req.params.id;
        const user_id = req.userId;
        const {quantity} = req.body;
        const cart = await Cart.find({user_id});
        if (!cart) {
            const newCart = new Cart({user_id});
            await newCart.save();
            const getNewCart = Cart.find({user_id});
            const cart_id = getNewCart._id;
            const cartItem = new CartItem({cart_id, book_id, quantity});
            await cartItem.save();
            return res.status(200).json({message: "New Cart created and items have been added"});
        }
        const sameCartItem = await CartItem.find({book_id});
        if(!sameCartItem){
            const newCartItem = new CartItem({cart_id: cart._id, book_id, quantity});
            await newCartItem.save();
            return res.status(200).json({message: "New item added to the cart.."});
        }
        sameCartItem.quantity += quantity;
        return res.status(200).json({message: "Item already exists. Quantity updated.."})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Something went wrong while dealing with the cart.."});
    }
}