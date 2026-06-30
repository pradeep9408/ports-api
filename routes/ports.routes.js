import {Router} from "express";
import {getAllPorts, getPortsByCode, createPort, deletePort} from "../controllers/ports.controller.js";
const router = Router();
router.get("/", getAllPorts);
router.get("/:code", getPortsByCode);
router.post("/", createPort);
router.delete("/:code", deletePort);
// router.get("/", (req, res)=> res.json({message: "TODO"}));
// router.get("/:code", (req, res)=> res.json({message: "TODO"}));
// router.post("/", (req, res)=> res.json({message: "TODO"}));
// router.delete("/:code", (req, res)=> res.json({message: "TODO"}));

export default router;