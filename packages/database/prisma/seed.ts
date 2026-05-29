import {
  AssessmentBasisType,
  AssessmentStatus,
  PrismaClient,
  RequirementType,
  SkillProfileStatus,
  SkillProfileTargetType,
  SkillSource,
} from "@prisma/client";

const prisma = new PrismaClient();

function normalizeName(value: string) {
  return value.trim().toLowerCase();
}

async function main() {
  const tenant = await prisma.tenant.upsert({
    where: { slug: "demo" },
    update: {},
    create: {
      name: "Demo organisatie",
      slug: "demo",
      status: "trial",
      country: "NL",
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: "admin@demo.local" },
    update: {},
    create: {
      email: "admin@demo.local",
      displayName: "Demo beheerder",
      status: "active",
    },
  });

  await prisma.tenantUser.upsert({
    where: {
      tenantId_userId: {
        tenantId: tenant.id,
        userId: admin.id,
      },
    },
    update: {},
    create: {
      tenantId: tenant.id,
      userId: admin.id,
      role: "admin",
      status: "active",
    },
  });

  const department = await prisma.department.upsert({
    where: {
      tenantId_name: {
        tenantId: tenant.id,
        name: "Advies",
      },
    },
    update: {},
    create: {
      tenantId: tenant.id,
      name: "Advies",
      description: "Demo-afdeling voor advieswerk.",
    },
  });

  const team = await prisma.team.upsert({
    where: {
      tenantId_name: {
        tenantId: tenant.id,
        name: "Team Strategie",
      },
    },
    update: {
      departmentId: department.id,
    },
    create: {
      tenantId: tenant.id,
      departmentId: department.id,
      name: "Team Strategie",
      description: "Demo-team binnen de afdeling Advies.",
    },
  });

  const jobRole = await prisma.jobRole.upsert({
    where: {
      tenantId_name: {
        tenantId: tenant.id,
        name: "Adviseur",
      },
    },
    update: {},
    create: {
      tenantId: tenant.id,
      name: "Adviseur",
      description: "Demo-functie voor inhoudelijke adviseurs.",
    },
  });

  const samira = await prisma.employee.upsert({
    where: {
      tenantId_email: {
        tenantId: tenant.id,
        email: "samira.jansen@demo.local",
      },
    },
    update: {
      departmentId: department.id,
      teamId: team.id,
      jobRoleId: jobRole.id,
    },
    create: {
      tenantId: tenant.id,
      displayName: "Samira Jansen",
      email: "samira.jansen@demo.local",
      departmentId: department.id,
      teamId: team.id,
      jobRoleId: jobRole.id,
      fte: 0.89,
      weeklyHours: 32,
    },
  });

  const david = await prisma.employee.upsert({
    where: {
      tenantId_email: {
        tenantId: tenant.id,
        email: "david.de.vries@demo.local",
      },
    },
    update: {
      departmentId: department.id,
      teamId: team.id,
      jobRoleId: jobRole.id,
    },
    create: {
      tenantId: tenant.id,
      displayName: "David de Vries",
      email: "david.de.vries@demo.local",
      departmentId: department.id,
      teamId: team.id,
      jobRoleId: jobRole.id,
      fte: 1,
      weeklyHours: 36,
    },
  });

  const lina = await prisma.employee.upsert({
    where: {
      tenantId_email: {
        tenantId: tenant.id,
        email: "lina.bakker@demo.local",
      },
    },
    update: {
      departmentId: department.id,
      teamId: team.id,
      jobRoleId: jobRole.id,
    },
    create: {
      tenantId: tenant.id,
      displayName: "Lina Bakker",
      email: "lina.bakker@demo.local",
      departmentId: department.id,
      teamId: team.id,
      jobRoleId: jobRole.id,
      fte: 0.8,
      weeklyHours: 28.8,
    },
  });

  const category = await prisma.skillCategory.upsert({
    where: {
      tenantId_name: {
        tenantId: tenant.id,
        name: "Professionele vaardigheden",
      },
    },
    update: {},
    create: {
      tenantId: tenant.id,
      name: "Professionele vaardigheden",
      sortOrder: 1,
    },
  });

  const skills = [];
  for (const name of ["Stakeholdermanagement", "Analysevaardigheden", "Projectmatig werken"]) {
    const skill = await prisma.skill.upsert({
      where: {
        tenantId_normalizedName: {
          tenantId: tenant.id,
          normalizedName: normalizeName(name),
        },
      },
      update: {},
      create: {
        tenantId: tenant.id,
        name,
        normalizedName: normalizeName(name),
        categoryId: category.id,
        source: SkillSource.manual,
      },
    });
    skills.push(skill);
  }

  const profile = await prisma.skillProfile.upsert({
    where: {
      id: "11111111-1111-4111-8111-111111111111",
    },
    update: {},
    create: {
      id: "11111111-1111-4111-8111-111111111111",
      tenantId: tenant.id,
      targetType: SkillProfileTargetType.job_role,
      targetId: jobRole.id,
      name: "Skillkaart Adviseur",
      description: "Benodigde skills voor adviseurs in de demo-omgeving.",
      status: SkillProfileStatus.active,
      activatedAt: new Date("2026-05-01"),
    },
  });

  for (const [index, skill] of skills.entries()) {
    await prisma.skillProfileRequirement.upsert({
      where: {
        skillProfileId_skillId: {
          skillProfileId: profile.id,
          skillId: skill.id,
        },
      },
      update: {},
      create: {
        tenantId: tenant.id,
        skillProfileId: profile.id,
        skillId: skill.id,
        requiredLevel: index === 2 ? 3 : 4,
        requirementType: index === 2 ? RequirementType.desired : RequirementType.required,
        sortOrder: index + 1,
      },
    });
  }

  async function createAssessment(employeeId: string, levels: number[]) {
    const existing = await prisma.skillAssessment.findFirst({
      where: {
        tenantId: tenant.id,
        employeeId,
        skillProfileId: profile.id,
      },
    });

    if (existing) {
      return existing;
    }

    return prisma.skillAssessment.create({
      data: {
        tenantId: tenant.id,
        employeeId,
        skillProfileId: profile.id,
        basisType: AssessmentBasisType.job_role,
        basisId: jobRole.id,
        assessmentDate: new Date("2026-05-10"),
        status: AssessmentStatus.final,
        finalizedAt: new Date("2026-05-10"),
        scores: {
          create: skills.map((skill, index) => ({
            tenantId: tenant.id,
            skillId: skill.id,
            requiredLevelSnapshot: index === 2 ? 3 : 4,
            currentLevel: levels[index],
            growthPotential: Math.min(levels[index] + 1, 5),
          })),
        },
      },
    });
  }

  await createAssessment(samira.id, [4, 4, 3]);
  await createAssessment(david.id, [3, 5, 3]);
  await createAssessment(lina.id, [2, 3, 4]);

  async function createTalentReview(employeeId: string, performanceScore: number, potentialScore: number) {
    const existing = await prisma.talentReview.findFirst({
      where: {
        tenantId: tenant.id,
        employeeId,
        reviewDate: new Date("2026-05-10"),
      },
    });

    if (existing) {
      return existing;
    }

    return prisma.talentReview.create({
      data: {
        tenantId: tenant.id,
        employeeId,
        reviewDate: new Date("2026-05-10"),
        cycleName: "Voorjaar 2026",
        performanceScore,
        potentialScore,
        status: AssessmentStatus.final,
        finalizedAt: new Date("2026-05-10"),
      },
    });
  }

  await createTalentReview(samira.id, 4, 4);
  await createTalentReview(david.id, 5, 3);
  await createTalentReview(lina.id, 3, 5);

  await prisma.tenantSetting.upsert({
    where: {
      tenantId_key: {
        tenantId: tenant.id,
        key: "skill_score_labels",
      },
    },
    update: {},
    create: {
      tenantId: tenant.id,
      key: "skill_score_labels",
      valueJson: {
        currentLevel: "Huidig niveau",
        growthPotential: "Ontwikkelpotentieel",
        scaleMin: 1,
        scaleMax: 5,
      },
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
