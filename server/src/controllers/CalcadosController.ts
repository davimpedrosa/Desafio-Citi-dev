import { Request, Response } from "express";
import prisma from "@database";

import {
    findByTamanho,
    findByMarca,
    countTotalPares
} from "../repositorie/CalcadosRepositorie";

const validarDadosCalcado = (dados: any) => {
    const {
        nome_produto,
        cor,
        marca,
        tamanho,
        preco,
        quantidade_em_estoque
    } = dados;

    if (!nome_produto || !cor || !marca || tamanho === undefined || preco === undefined || quantidade_em_estoque === undefined) {
        return "Todos os campos são obrigatórios.";
    }

    if (typeof tamanho !== "number" || tamanho <= 0) {
        return "O tamanho deve ser um número maior que zero.";
    }

    if (typeof preco !== "number" || preco < 0) {
        return "O preço não pode ser negativo.";
    }

    if (typeof quantidade_em_estoque !== "number" || quantidade_em_estoque < 0) {
        return "A quantidade em estoque não pode ser negativa.";
    }

    return null;
};

export const createCalcado = async (req: Request, res: Response) => {
    try {
        const erroValidacao = validarDadosCalcado(req.body);

        if (erroValidacao) {
            return res.status(400).json({
                message: erroValidacao
            });
        }

        const calcado = await prisma.calcado.create({
            data: req.body
        });

        return res.status(201).json(calcado);

    } catch (error) {
        return res.status(400).json({
            message: "Erro ao criar calçado",
            error,
        });
    }
};

export const readAllCalcados = async (req: Request, res: Response) => {
    try {
        const calcados = await prisma.calcado.findMany();

        return res.status(200).json(calcados);

    } catch (error) {
        return res.status(400).json({
            message: "Erro ao buscar calçados",
            error,
        });
    }
};

export const updateCalcado = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (isNaN(Number(id))) {
            return res.status(400).json({
                message: "O id deve ser um número válido."
            });
        }

        const calcadoExiste = await prisma.calcado.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!calcadoExiste) {
            return res.status(404).json({
                message: "Calçado não encontrado."
            });
        }

        if (req.body.tamanho !== undefined && (typeof req.body.tamanho !== "number" || req.body.tamanho <= 0)) {
            return res.status(400).json({
                message: "O tamanho deve ser um número maior que zero."
            });
        }

        if (req.body.preco !== undefined && (typeof req.body.preco !== "number" || req.body.preco < 0)) {
            return res.status(400).json({
                message: "O preço não pode ser negativo."
            });
        }

        if (req.body.quantidade_em_estoque !== undefined && (typeof req.body.quantidade_em_estoque !== "number" || req.body.quantidade_em_estoque < 0)) {
            return res.status(400).json({
                message: "A quantidade em estoque não pode ser negativa."
            });
        }

        const calcado = await prisma.calcado.update({
            where: {
                id: Number(id)
            },
            data: req.body
        });

        return res.status(200).json(calcado);

    } catch (error) {
        return res.status(400).json({
            message: "Erro ao atualizar calçado",
            error,
        });
    }
};

export const deleteCalcado = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (isNaN(Number(id))) {
            return res.status(400).json({
                message: "O id deve ser um número válido."
            });
        }

        const calcadoExiste = await prisma.calcado.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!calcadoExiste) {
            return res.status(404).json({
                message: "Calçado não encontrado."
            });
        }

        await prisma.calcado.delete({
            where: {
                id: Number(id)
            }
        });

        return res.status(200).json({
            message: "Calçado deletado com sucesso."
        });

    } catch (error) {
        return res.status(400).json({
            message: "Erro ao deletar calçado",
            error,
        });
    }
};

// Desafio extra:

export const readCalcadosByTamanho = async (req: Request, res: Response) => {
    try {
        const { tamanho } = req.params;

        if (isNaN(Number(tamanho))) {
            return res.status(400).json({
                message: "O tamanho deve ser um número válido."
            });
        }

        const calcados = await findByTamanho(Number(tamanho));

        return res.status(200).json(calcados);

    } catch (error) {
        return res.status(400).json({
            message: "Erro ao buscar calçados por tamanho",
            error,
        });
    }
};

export const readCalcadosByMarca = async (req: Request, res: Response) => {
    try {
        const { marca } = req.params;

        if (!marca) {
            return res.status(400).json({
                message: "A marca deve ser informada."
            });
        }

        const calcados = await findByMarca(marca);

        return res.status(200).json(calcados);

    } catch (error) {
        return res.status(400).json({
            message: "Erro ao buscar calçados por marca",
            error,
        });
    }
};

export const readTotalPares = async (req: Request, res: Response) => {
    try {
        const total = await countTotalPares();

        return res.status(200).json({
            total_pares: total
        });

    } catch (error) {
        return res.status(400).json({
            message: "Erro ao contar total de pares",
            error,
        });
    }
};
