import api from "../services/api";

function Checkout() {
  const placeOrder = async () => {
    const userInfo = JSON.parse(
      localStorage.getItem("userInfo")
    );

    const { data } = await api.post(
      "/orders",
      {
        orderItems: [],
        shippingAddress: {
          address: "Imphal",
          city: "Imphal",
          postalCode: "795001",
          country: "India",
        },
        paymentMethod: "COD",
        totalPrice: 500,
      },
      {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      }
    );

    console.log(data);
  };

  return (
    <div>
      <button onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Checkout;