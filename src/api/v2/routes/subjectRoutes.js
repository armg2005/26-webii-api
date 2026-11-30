import express from "express";

import * as subjectController from "../controllers/subjectController.js";

import validate from "../../../middlewares/validate.js";
import authenticate from "../../../middlewares/auth.js";
import authorize, { isAdmin } from "../../../middlewares/authorize.js";

import {
  createSubjectSchema,
  updateSubjectSchema,
  idParamSchema,
} from "../schemas/subjectSchema.js";

const router = express.Router();

// Criar matéria: PROFESSOR ou ADMIN
router.post(
  "/",
  authenticate,
  authorize("PROFESSOR", "ADMIN"),
  validate(createSubjectSchema, "body"),
  subjectController.create,
);

// Listar matérias: público
router.get("/", subjectController.getAll);

// Buscar matéria por ID: público
router.get(
  "/:id",
  validate(idParamSchema, "params"),
  subjectController.getById,
);

// Atualizar matéria: PROFESSOR ou ADMIN
router.patch(
  "/:id",
  authenticate,
  authorize("PROFESSOR", "ADMIN"),
  validate(idParamSchema, "params"),
  validate(updateSubjectSchema, "body"),
  subjectController.update,
);

// Remover matéria: somente ADMIN
router.delete(
  "/:id",
  authenticate,
  isAdmin,
  validate(idParamSchema, "params"),
  subjectController.remove,
);

export default router;
