import { Router } from "express";
import { z } from "zod";

const router = Router();

router.post("/contracts/generate", (req, res) => {
  const payload = z
    .object({
      company: z.string(),
      client: z.string(),
      vehicle: z.string(),
      dates: z.string(),
      price: z.number(),
      terms: z.array(z.string())
    })
    .parse(req.body);

  res.status(201).json({
    documentType: "contract",
    fileName: `contract-${Date.now()}.pdf`,
    payload
  });
});

router.post("/invoices/generate", (req, res) => {
  const payload = z
    .object({
      invoiceNumber: z.string(),
      client: z.string(),
      rentalInfo: z.string(),
      taxes: z.number(),
      totalAmount: z.number(),
      paymentStatus: z.string()
    })
    .parse(req.body);

  res.status(201).json({
    documentType: "invoice",
    fileName: `invoice-${Date.now()}.pdf`,
    payload
  });
});

export default router;
