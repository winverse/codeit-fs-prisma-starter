import { prisma } from '#db/prisma.js';

// CRUD
function create(data) {
  return prisma.user.create({ data });
}

function findById(userId) {
  return prisma.user.findUnique({
    where: {
      id: Number(userId),
    },
  });
}

function findAll() {
  return prisma.user.findMany();
}

function findByEmail(email) {
  return prisma.user.findUnique({
    where: {
      email,
    },
    omit: { password: false },
  });
}

function update(userId, data) {
  return prisma.user.update({
    where: { id: Number(userId) },
    data,
  });
}

function remove(userId) {
  return prisma.user.delete({
    where: { id: Number(userId) },
  });
}

function findWithPosts(userId) {
  return prisma.user.findUnique({
    where: {
      id: Number(userId),
    },
    include: { posts: true },
  });
}

function findAllWithPosts() {
  return prisma.user.findMany({
    include: { posts: true },
  });
}

export class UserRepository {
  #prisma;
  constructor(prisma) {
    this.#prisma = prisma;
  }
  create(data) {
    return this.#prisma.user.create({ data });
  }
  findByEmail(email) {
    return this.#prisma.user.findUnique({
      where: {
        email,
      },
      omit: { password: false },
    });
  }
}

// export const userRepository = {
//   create,
//   findById,
//   update,
//   remove,
//   findAll,
//   findByEmail,
//   findWithPosts,
//   findAllWithPosts,
// };
