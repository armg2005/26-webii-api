import express from "express";

import * as questionController from "../controllers/questionController.js";

import validate from "../../../middlewares/validate.js";
import authenticate from "../../../middlewares/auth.js";
import authorize, { isAdmin } from "../../../middlewares/authorize.js";

import {
  createQuestionSchema,
  updateQuestionSchema,
  idParamSchema as questionIdParamSchema,
} from "../schemas/questionSchema.js";

const router = express.Router();

// Criar questão: PROFESSOR ou ADMIN
router.post(
  "/",
  authenticate,
  authorize("PROFESSOR", "ADMIN"),
  validate(createQuestionSchema, "body"),
  questionController.create,
);

// Listar questões: público
router.get("/", questionController.getAll);

// Buscar questão por ID: público
router.get(
  "/:id",
  validate(questionIdParamSchema, "params"),
  questionController.getById,
);

// Atualizar questão: PROFESSOR ou ADMIN
router.patch(
  "/:id",
  authenticate,
  authorize("PROFESSOR", "ADMIN"),
  validate(questionIdParamSchema, "params"),
  validate(updateQuestionSchema, "body"),
  questionController.update,
);

// Remover questão: somente ADMIN
router.delete(
  "/:id",
  authenticate,
  isAdmin,
  validate(questionIdParamSchema, "params"),
  questionController.remove,
);

export default router;
