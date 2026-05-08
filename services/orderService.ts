import dbConnect from "@/lib/db/connect";
import Order from "@/lib/models/Order";
import Product from "@/lib/models/Product";
import { Order as OrderType, OrderItem, Address } from "@/types";

export const orderService = {
  async createOrder(
    userId: string,
    items: OrderItem[],
    shippingAddress: Address
  ): Promise<OrderType> {
    await dbConnect();

    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }

      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }

      // Reduce stock
      await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { stock: -item.quantity } },
        { new: true }
      );

      const itemTotal = item.price * item.quantity;
      total += itemTotal;

      orderItems.push({
        productId: item.productId,
        productName: product.name,
        quantity: item.quantity,
        price: item.price,
        image: product.images[0],
      });
    }

    const order = await Order.create({
      userId,
      items: orderItems,
      total,
      shippingAddress,
      status: "pending",
      paymentStatus: "pending",
    });

    return {
      _id: order._id.toString(),
      userId: order.userId.toString(),
      items: order.items,
      total: order.total,
      status: order.status,
      paymentStatus: order.paymentStatus,
      shippingAddress: order.shippingAddress,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  },

  async getOrderById(id: string): Promise<OrderType> {
    await dbConnect();

    const order = await Order.findById(id);
    if (!order) {
      throw new Error("Order not found");
    }

    return {
      _id: order._id.toString(),
      userId: order.userId.toString(),
      items: order.items,
      total: order.total,
      status: order.status,
      paymentStatus: order.paymentStatus,
      shippingAddress: order.shippingAddress,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  },

  async getUserOrders(userId: string): Promise<OrderType[]> {
    await dbConnect();

    const orders = await Order.find({ userId }).sort({ createdAt: -1 });

    return orders.map((o) => ({
      _id: o._id.toString(),
      userId: o.userId.toString(),
      items: o.items,
      total: o.total,
      status: o.status,
      paymentStatus: o.paymentStatus,
      shippingAddress: o.shippingAddress,
      createdAt: o.createdAt,
      updatedAt: o.updatedAt,
    }));
  },

  async getAllOrders(page: number = 1, limit: number = 10) {
    await dbConnect();

    const skip = (page - 1) * limit;
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Order.countDocuments();

    return {
      orders: orders.map((o) => ({
        _id: o._id.toString(),
        userId: o.userId.toString(),
        items: o.items,
        total: o.total,
        status: o.status,
        paymentStatus: o.paymentStatus,
        shippingAddress: o.shippingAddress,
        createdAt: o.createdAt,
        updatedAt: o.updatedAt,
      })),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  },

  async updateOrderStatus(
    id: string,
    status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  ): Promise<OrderType> {
    await dbConnect();

    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
    if (!order) {
      throw new Error("Order not found");
    }

    return {
      _id: order._id.toString(),
      userId: order.userId.toString(),
      items: order.items,
      total: order.total,
      status: order.status,
      paymentStatus: order.paymentStatus,
      shippingAddress: order.shippingAddress,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  },

  async updatePaymentStatus(
    id: string,
    paymentStatus: "pending" | "completed" | "failed"
  ): Promise<OrderType> {
    await dbConnect();

    const order = await Order.findByIdAndUpdate(
      id,
      { paymentStatus },
      { new: true }
    );
    if (!order) {
      throw new Error("Order not found");
    }

    return {
      _id: order._id.toString(),
      userId: order.userId.toString(),
      items: order.items,
      total: order.total,
      status: order.status,
      paymentStatus: order.paymentStatus,
      shippingAddress: order.shippingAddress,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  },

  async getDashboardStats() {
    await dbConnect();

    const totalOrders = await Order.countDocuments();
    const totalSales = await Order.aggregate([
      { $match: { paymentStatus: "completed" } },
      { $group: { _id: null, total: { $sum: "$total" } } },
    ]);

    const monthlyRevenue = await Order.aggregate([
      { $match: { paymentStatus: "completed" } },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m", date: "$createdAt" },
          },
          revenue: { $sum: "$total" },
        },
      },
      { $sort: { _id: 1 } },
      { $limit: 12 },
    ]);

    return {
      totalOrders,
      totalSales: totalSales[0]?.total || 0,
      monthlyRevenue: monthlyRevenue.map((item) => ({
        month: item._id,
        revenue: item.revenue,
      })),
    };
  },
};
