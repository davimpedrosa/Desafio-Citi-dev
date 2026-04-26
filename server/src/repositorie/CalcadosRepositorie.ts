import prisma from "@database";

export const findByTamanho = async (tamanho: number) => {
    return await prisma.calcado.findMany({
        where: {
            tamanho
        }
    });
};

export const findByMarca = async (marca: string) => {
    return await prisma.calcado.findMany({
        where: {
            marca
        }
    });
};

export const countTotalPares = async () => {
    const result = await prisma.calcado.aggregate({
        _sum: {
            quantidade_em_estoque: true
        }
    });

    return result._sum.quantidade_em_estoque || 0;
};