import { BadRequestException, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";

type TenantInput = {
  name?: string;
  slug?: string;
  country?: string;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

@Injectable()
export class TenantsService {
  constructor(private readonly prisma: PrismaService) {}

  async list() {
    return this.prisma.tenant.findMany({
      orderBy: { name: "asc" },
      include: {
        _count: {
          select: {
            departments: true,
            teams: true,
            jobRoles: true,
            employees: true,
          },
        },
      },
    });
  }

  async current(tenantId?: string) {
    const resolvedTenantId = await this.prisma.resolveTenantId(tenantId);

    return this.prisma.tenant.findUniqueOrThrow({
      where: { id: resolvedTenantId },
      include: {
        _count: {
          select: {
            departments: true,
            teams: true,
            jobRoles: true,
            employees: true,
          },
        },
      },
    });
  }

  async create(input: TenantInput) {
    const name = input.name?.trim();

    if (!name) {
      throw new BadRequestException("Organisatienaam is verplicht.");
    }

    const slug = slugify(input.slug?.trim() || name);

    if (!slug) {
      throw new BadRequestException("Organisatieslug is ongeldig.");
    }

    return this.prisma.tenant.create({
      data: {
        name,
        slug,
        country: input.country?.trim() || "NL",
        status: "trial",
      },
      include: {
        _count: {
          select: {
            departments: true,
            teams: true,
            jobRoles: true,
            employees: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const tenant = await this.prisma.tenant.findUniqueOrThrow({
      where: { id },
      include: {
        _count: {
          select: {
            departments: true,
            teams: true,
            jobRoles: true,
            employees: true,
            skills: true,
            skillProfiles: true,
            assessments: true,
          },
        },
      },
    });

    const dependencyCount =
      tenant._count.departments +
      tenant._count.teams +
      tenant._count.jobRoles +
      tenant._count.employees +
      tenant._count.skills +
      tenant._count.skillProfiles +
      tenant._count.assessments;

    if (dependencyCount > 0) {
      throw new BadRequestException(
        "Deze organisatie bevat nog data. Verwijder eerst medewerkers, skills, skillkaarten en scans.",
      );
    }

    await this.prisma.tenant.delete({ where: { id } });
    return { deleted: true };
  }
}
