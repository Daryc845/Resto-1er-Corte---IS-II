import { Router, Request, Response } from "express";
import { OrderModel } from "../models/Order";
import { OrderDTO } from "../dtos/OrderDTO";

const router = Router();

/**
 * Crear pedido
 * POST /order/createorder
 */
router.post("/createorder", async (req: Request, res: Response) => {
    try {
        const { customerID, orderID, status }: OrderDTO = req.body;
        const newOrder = new OrderModel({ customerID, orderID, status });
        await newOrder.save();
        res.json({ orderCreated: true});
    } catch (error) {
        res.status(400).json({ orderCreated: false, error: "No fue posible crear el pedido" });
    }
});

/**
 * Modificar estado del pedido
 * PUT /order/updateorderstatus
 */
router.put("/updateorderstatus", async (req: Request, res: Response) => {
    try {
        const { orderID, status } = req.body;
        const updated = await OrderModel.findOneAndUpdate(
            { orderID },
            { status },
            { new: true }
        );
        if (!updated) return res.json({ orderStatusUpdated: false, error: "No existe un pedido con ese id"  });
        res.json({ orderStatusUpdated: true });
    } catch (error) {
        res.status(400).json({ orderStatusUpdated: false, error: "No fue posible modificar el pedido" });
    }
});

/**
 * Buscar pedidos por ID de cliente
 * GET /order/findorderbycustomerid/:customerID
 */
router.get("/findorderbycustomerid/:customerID", async (req: Request, res: Response) => {
    try {
        const { customerID } = req.params;
        const orders = await OrderModel.find({ customerID });
        res.json(orders);
    } catch (error) {
        res.status(400).json({ error: "No existe un usuario con ese id" });
    }
});

export default router;
