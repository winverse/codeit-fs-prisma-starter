import { prisma } from '#db/prisma.js';

function create(data) {
  return prisma.post.create({ data });
}

function findById(postId, include = undefined) {
  return prisma.post.findUnique({
    where: { id: Number(postId) },
    ...(include && { include }),
  });
}

function findAll({
  published,
  page = 1,
  limit = 10,
  include = undefined,
} = {}) {
  return prisma.post.findMany({
    where: typeof published === 'boolean' ? { published } : {},
    skip: (page - 1) * limit,
    take: limit,
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    ...(include && { include }),
  });
}

function update(postId, data) {
  return prisma.post.update({
    where: { id: Number(postId) },
    data,
  });
}

function remove(postId) {
  return prisma.post.delete({
    where: { id: Number(postId) },
  });
}

export const postRepository = {
  create,
  findById,
  findAll,
  update,
  remove,
};
