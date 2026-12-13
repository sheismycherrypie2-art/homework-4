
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

    return {
        subtotal,
        deliveryCost,
        urgentCost,
        total
    };
}

function validateOrder(order: Order): string | null {
    if (order.name.trim() === "") {
        return "название не должно быть пустым";
    }

    if (!Number.isFinite(order.price) || order.price < 0) {
        return "цена должна быть неотрицательным конечным числом";
    }

    if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
        return "количество должно быть целым числом больше 0";
    }

    return null;
}

function printOrder(order: Order): void {
    const error = validateOrder(order);

    if (error !== null) {
        console.log(`Ошибка заказа «${order.name}»: ${error}`);
        return;
    }

    const result = calculateOrder(order);

    console.log(
        `${order.name} | подытог: ${result.subtotal} | доставка: ${result.deliveryCost} | срочность: ${result.urgentCost} | итого: ${result.total}`
    );
}

const stickers: Order = {
    name: "Набор стикеров",
    price: 250,
    quantity: 4,
    delivery: "pickup",
    urgent: false
};

const tshirt: Order = {
    name: "Футболка",
    price: 1200,
    quantity: 2,
    delivery: "courier",
    urgent: true
};

const badge: Order = {
    name: "Значок",
    price: 150,
    quantity: 0,
    delivery: "pickup",
    urgent: false
};

const poster: Order = {
    name: "Плакат",
    price: -100,
    quantity: 1,
    delivery: "courier",
    urgent: false
};

printOrder(stickers);
printOrder(tshirt);
printOrder(badge);
printOrder(poster);
