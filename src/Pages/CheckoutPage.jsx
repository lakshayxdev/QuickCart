import {
  MapPin,
  CreditCard,
  Wallet,
  Smartphone,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Bike,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import MyCartStore from "../Global_State/Zustand";
import { ReceiptText } from 'lucide-react';
import { MdDeliveryDining } from "react-icons/md";
import { User } from 'lucide-react';
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const CheckoutPage = () => {
  const navigate=useNavigate();
  const cart = MyCartStore((state) => state.cart);

  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

const handlePlaceOrder = async () => {
  setIsPlacingOrder(true);

  await new Promise((resolve) => setTimeout(resolve, 2000));

  const orderId = `QC${Date.now().toString().slice(-6)}`;

  navigate("/order-success", {
    replace: true,
    state: { orderId },
  });
  toast.success("Order placed successfully 🎉");
};

  const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [pincode, setPincode] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("upi");

     if (cart.length === 0) {
    return <Navigate to="/" replace />;
  }

    const subTotal=cart.reduce((total,item) => {
        return total+(item.price*item.qty);
    }, 0);

    const deliveryFee=29;
    const platformFee=5;
    const grandTotal=subTotal+deliveryFee+platformFee;
    const isCheckoutDisabled = !name.trim() || !address.trim();
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-4 py-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
            Checkout
          </h1>
          <p className="text-zinc-400 mt-2">
            Review your order and complete payment
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8">

          {/* LEFT SIDE */}
          <div className="space-y-6">

            {/* Address */}
           <div className="space-y-4">
  <div>
    <div className="space-y-2">
  <label className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
    <User size={16} className="text-zinc-400" />
    <span>Full Name</span>
  </label>

  <input
    type="text"
    placeholder="Enter your name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="w-full rounded-2xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-white placeholder:text-zinc-500 focus:border-green-500 focus:outline-none transition-colors"
  />
</div>
  </div>

  <div className="space-y-2">
  <label className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
    <MapPin size={16} className="text-zinc-400" />
    <span>Delivery Address</span>
  </label>

  <textarea
    rows={4}
    placeholder="House no, street, area, landmark..."
    value={address}
    onChange={(e) => setAddress(e.target.value)}
    className="w-full rounded-2xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-white placeholder:text-zinc-500 focus:border-green-500 focus:outline-none transition-colors resize-none"
  />
</div>

  <div>
    <label className="block text-sm font-medium text-zinc-300 mb-2">
      Pincode
    </label>
    <input
      type="text"
      placeholder="110085"
      value={pincode}
      onChange={(e) => setPincode(e.target.value)}
      className="w-full rounded-2xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-white placeholder:text-zinc-500 focus:border-green-500 focus:outline-none transition-colors"
    />
  </div>

  {/* Live Preview */}
  <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-4 mt-2">
    <div className="flex items-center gap-2 mb-2">
      <span className="px-2 py-1 rounded-lg bg-green-500/10 text-green-400 text-xs font-semibold">
        HOME
      </span>
    </div>

    <p className="font-semibold">
      {name || "Your Name"}
    </p>

    <p className="text-zinc-400 text-sm mt-1 leading-relaxed whitespace-pre-line">
      {address || "Your delivery address will appear here"}
    </p>

    {pincode && (
      <p className="text-zinc-500 text-sm mt-2">
        {pincode}
      </p>
    )}
  </div>
</div>

            {/* Payment */}
           <div className="space-y-3">
            <h1 className="text-2xl font-semibold ">Select Payment Method</h1>
  {/* UPI */}
  <div
    onClick={() => setPaymentMethod("upi")}
    className={`rounded-2xl border p-4 flex items-center justify-between cursor-pointer transition-all duration-200 ${
      paymentMethod === "upi"
        ? "border-green-500 bg-green-500/10 shadow-lg shadow-green-500/10"
        : "border-zinc-800 bg-zinc-900 hover:border-zinc-700"
    }`}
  >
    <div className="flex items-center gap-3">
      <div className="w-11 h-11 rounded-xl bg-zinc-800 flex items-center justify-center">
        <Smartphone
          size={20}
          className={paymentMethod === "upi" ? "text-green-400" : "text-zinc-300"}
        />
      </div>

      <div>
        <p className="font-semibold">UPI</p>
        <p className="text-sm text-zinc-400">Pay instantly using any UPI app</p>
      </div>
    </div>

    {paymentMethod === "upi" && (
      <CheckCircle2 size={20} className="text-green-400" />
    )}
  </div>

  {/* Card */}
  <div
    onClick={() => setPaymentMethod("card")}
    className={`rounded-2xl border p-4 flex items-center justify-between cursor-pointer transition-all duration-200 ${
      paymentMethod === "card"
        ? "border-green-500 bg-green-500/10 shadow-lg shadow-green-500/10"
        : "border-zinc-800 bg-zinc-900 hover:border-zinc-700"
    }`}
  >
    <div className="flex items-center gap-3">
      <div className="w-11 h-11 rounded-xl bg-zinc-800 flex items-center justify-center">
        <CreditCard
          size={20}
          className={paymentMethod === "card" ? "text-green-400" : "text-zinc-300"}
        />
      </div>

      <div>
        <p className="font-semibold">Debit / Credit Card</p>
        <p className="text-sm text-zinc-400">Visa, Mastercard, RuPay</p>
      </div>
    </div>

    {paymentMethod === "card" && (
      <CheckCircle2 size={20} className="text-green-400" />
    )}
  </div>

  {/* COD */}
  <div
    onClick={() => setPaymentMethod("cod")}
    className={`rounded-2xl border p-4 flex items-center justify-between cursor-pointer transition-all duration-200 ${
      paymentMethod === "cod"
        ? "border-green-500 bg-green-500/10 shadow-lg shadow-green-500/10"
        : "border-zinc-800 bg-zinc-900 hover:border-zinc-700"
    }`}
  >
    <div className="flex items-center gap-3">
      <div className="w-11 h-11 rounded-xl bg-zinc-800 flex items-center justify-center">
        <Wallet
          size={20}
          className={paymentMethod === "cod" ? "text-green-400" : "text-zinc-300"}
        />
      </div>

      <div>
        <p className="font-semibold">Cash on Delivery</p>
        <p className="text-sm text-zinc-400">Pay when your order arrives</p>
      </div>
    </div>

    {paymentMethod === "cod" && (
      <CheckCircle2 size={20} className="text-green-400" />
    )}
  </div>

</div>

            {/* Order Items */}
           <div className="space-y-4">
             <h1 className="text-2xl font-semibold ">Your Items</h1>
  {cart.map((item) => (
    <div
      key={item.id}
      className="flex items-center gap-4 rounded-2xl bg-zinc-900 border border-zinc-800 p-4"
    >
      {/* Image Placeholder */}
      <div className="w-24 h-24 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 shrink-0">
                     <img
                       src={item.image}
                       alt={item.name}
                       className="w-full h-full object-cover"
                     />
                     </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold truncate">
          {item.name}
        </p>
        <p className="text-sm text-zinc-400">
          {item.quantity}
        </p>
      </div>

      {/* Price + Qty */}
      <div className="text-right">
        <p className="font-bold">
          ₹{item.price * item.qty}
        </p>
        <span className="text-xs text-zinc-400">
          x{item.qty}
        </span>
      </div>
    </div>
  ))}
</div>

          </div>

          {/* RIGHT SIDE - BILL SUMMARY */}
          <div className="lg:sticky lg:top-24 h-fit rounded-3xl border border-zinc-800 bg-[#111111] p-6 shadow-2xl shadow-black/30">

            <h2 className="text-xl font-bold mb-6">Bill Summary</h2>

            <div className="space-y-4 text-sm">

              <div className="flex items-center justify-between text-zinc-400">
                <span className="flex items-center justify-center gap-1">
                  <ReceiptText size={15}/>
                  Subtotal
                  </span>
                <span className="text-white font-medium">₹{subTotal}</span>
              </div>

             <div className="flex items-center justify-between text-zinc-400">
                             <span className="flex items-center justify-center gap-1">
                               <MdDeliveryDining size={15}/>
                               Delivery fee
                               </span>
                             <span className="text-white font-medium">₹29</span>
                           </div>

              <div className="flex items-center justify-between text-zinc-400">
                <span className="flex items-center justify-center gap-1">
                  <Wallet size={15}/>
                  Platform fee
                  </span>
                <span className="text-white font-medium">₹5</span>
              </div>

            </div>

            <div className="my-6 border-t border-zinc-800" />

            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-zinc-400">Total</p>
                <p className="text-2xl font-extrabold">₹{grandTotal}</p>
              </div>

              <div className="text-right text-xs text-zinc-400">
                <p>Estimated delivery</p>
                <p className="text-green-400 font-semibold mt-1">10-15 min</p>
              </div>
            </div>

            {/* Secure payment */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                  <ShieldCheck size={20} className="text-green-400" />
                </div>

                <div>
                  <p className="font-semibold text-sm">Secure Payment</p>
                  <p className="text-xs text-zinc-400 mt-1">
                    Your payment information is encrypted and protected.
                  </p>
                </div>
              </div>
            </div>

            {/* Place order */}
            <button
  onClick={handlePlaceOrder}
  disabled={isCheckoutDisabled || isPlacingOrder}
  className={`w-full h-14 rounded-full font-bold text-base transition-all duration-200 flex items-center justify-center gap-2 ${
    isCheckoutDisabled
      ? "bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700"
      : "bg-green-500 text-black shadow-lg shadow-green-500/25 hover:scale-[1.01] active:scale-[0.99]"
  }`}
>
  <CheckCircle2 size={20} />
   {isPlacingOrder ? "Placing Order..." : `Place Order • ${grandTotal}`}
  {/* Place Order • ₹{grandTotal} */}
</button>

            <p className="text-xs text-zinc-500 text-center mt-4 leading-relaxed">
              By proceeding, you agree to our Terms & Conditions and Privacy Policy.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;