type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;
  const deliveryCost = order.delivery === "courier" ? 300 : 0;
  const urgentCost = order.urgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgentCost;

  return { subtotal, deliveryCost, urgentCost, total };
}

function printOrder(order: Order): void {
  const { subtotal, deliveryCost, urgentCost, total } = calculateOrder(order);
  console.log(
    `${order.name} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgentCost} | итого: ${total}`
  );
}

const orders: Order[] = [
  { name: "Набор стикеров", price: 250, quantity: 4, delivery: "pickup", urgent: false },
  { name: "Футболка", price: 1200, quantity: 2, delivery: "courier", urgent: true },
];

for (const order of orders) {
  printOrder(order);
}
