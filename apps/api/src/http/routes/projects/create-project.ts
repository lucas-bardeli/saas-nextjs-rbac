import { auth } from "@/http/middlewares/auth";
import { prisma } from "@/lib/prisma";
import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import z from "zod";
import { getUserPermissions } from "@/utils/get-user-permissions";
import { UnauthorizedError } from "../_errors/unauthorized-error";
import { createSlug } from "@/utils/create-slug";

export async function createProject(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .register(auth)
    .post(
      "/organizations/:slug/projects",
      {
        schema: {
          tags: ["Projects"],
          summary: "Create a new project",
          security: [{ bearerAuth: [] }],
          body: z.object({
            name: z.string(),
            description: z.string(),
            avatarUrl: z.url().optional(),
          }),
          params: z.object({
            slug: z.string(),
          }),
          response: {
            201: z.object({
              projectId: z.uuid(),
            }),
          },
        },
      },
      async (request, reply) => {
        const { slug } = request.params;
        const userId = await request.getCurrentUserId();
        const { organization, membership } =
          await request.getUserMembership(slug);

        const { cannot } = getUserPermissions(userId, membership.role);

        if (cannot("create", "Project")) {
          throw new UnauthorizedError(
            "You're not allowed to create new projects."
          );
        }

        const { name, description, avatarUrl } = request.body;

        const project = await prisma.project.create({
          data: {
            name,
            slug: createSlug(name),
            description,
            avatarUrl,
            organizationId: organization.id,
            ownerId: userId,
          },
        });

        return reply.status(201).send({ projectId: project.id });
      }
    );
}
