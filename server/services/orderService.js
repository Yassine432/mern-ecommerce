import axios from "axios";

export const createOrder = async (orderData, token) => {
  const { data } = await axios.post("/api/orders", orderData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return data;
};
