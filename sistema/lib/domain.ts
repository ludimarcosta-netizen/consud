import { z } from "zod";

export const transparencyModuleKeys = [
  "receitas",
  "despesas",
  "rateio",
  "licitacoes",
  "contratos",
  "convenios",
  "servidores",
  "diarias",
  "planejamento",
  "atos",
  "saude",
  "obras",
] as const;

export type TransparencyModuleKey = (typeof transparencyModuleKeys)[number];
export const transparencyModuleSchema = z.enum(transparencyModuleKeys);

export const publishStatuses = ["rascunho", "revisao", "publicado", "arquivado"] as const;
export type PublishStatus = (typeof publishStatuses)[number];
export const publishStatusSchema = z.enum(publishStatuses);

export const userRoles = ["admin", "revisor", "editor"] as const;
export type UserRoleType = (typeof userRoles)[number];

export const roleLabels: Record<UserRoleType, string> = {
  admin: "Administrador",
  revisor: "Revisor",
  editor: "Editor",
};

export const publishStatusLabels: Record<PublishStatus, string> = {
  rascunho: "Rascunho",
  revisao: "Em revisão",
  publicado: "Publicado",
  arquivado: "Arquivado",
};

export const requestStatuses = ["aberto", "em_analise", "prorrogado", "respondido", "encerrado"] as const;
export type RequestStatus = (typeof requestStatuses)[number];

export const requestStatusLabels: Record<RequestStatus, string> = {
  aberto: "Aberto",
  em_analise: "Em análise",
  prorrogado: "Prorrogado (+10 dias)",
  respondido: "Respondido",
  encerrado: "Encerrado",
};

export const transparencyRecordInputSchema = z.object({
  module: transparencyModuleSchema,
  exerciseYear: z.coerce.number().int().min(2015).max(2035),
  referenceDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Informe a data no formato AAAA-MM-DD."),
  code: z.string().trim().min(2, "Informe o número/código de referência.").max(80),
  title: z.string().trim().min(4, "Informe o título ou objeto (mínimo 4 caracteres).").max(260),
  subtitle: z.string().trim().max(260).default(""),
  category: z.string().trim().min(2, "Informe a categoria.").max(120),
  statusLabel: z.string().trim().min(2, "Informe a situação.").max(80),
  amountPlanned: z.coerce.number().min(0, "Valor previsto inválido.").max(999_999_999).default(0),
  amountExecuted: z.coerce.number().min(0, "Valor executado inválido.").max(999_999_999).default(0),
  documentUrl: z.string().trim().max(500).default(""),
  metadata: z.record(z.string().max(60), z.string().trim().max(500)).default({}),
  publishStatus: publishStatusSchema.default("publicado"),
});

export const newsInputSchema = z.object({
  title: z.string().trim().min(6, "Título deve ter ao menos 6 caracteres.").max(220),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug inválido (use letras minúsculas, números e hífens).")
    .optional(),
  summary: z.string().trim().min(12, "Resumo deve ter ao menos 12 caracteres.").max(500),
  content: z.string().trim().min(30, "Conteúdo deve ter ao menos 30 caracteres.").max(40000),
  category: z.string().trim().min(2, "Informe a categoria.").max(80),
  imageUrl: z.string().trim().max(400).default("/images/noticia-assembleia.jpg"),
  imageAlt: z.string().trim().max(300).default("Imagem ilustrativa da publicação do CONSUD GOIÁS"),
  featured: z.boolean().default(false),
  status: publishStatusSchema.default("publicado"),
});

export const municipalityInputSchema = z.object({
  name: z.string().trim().min(3).max(120),
  ibgeCode: z.string().trim().regex(/^\d{7}$/, "Código IBGE deve ter 7 dígitos."),
  mayorName: z.string().trim().min(3).max(140),
  ratificationLaw: z.string().trim().min(4).max(160),
  population: z.coerce.number().int().min(500).max(5_000_000),
  healthRegion: z.string().trim().min(3).max(120).default("Sudoeste Goiano"),
  annualRateio: z.coerce.number().min(0).max(500_000_000),
  status: z.enum(["ativo", "em_adesao", "inativo"]).default("ativo"),
  website: z.string().trim().max(300).default(""),
});

export const institutionalInputSchema = z.object({
  section: z.enum(["estrutura", "lgpd", "faq"]),
  title: z.string().trim().min(3).max(200),
  subtitle: z.string().trim().max(200).default(""),
  content: z.string().trim().min(5).max(8000),
  contactName: z.string().trim().max(140).default(""),
  contactRole: z.string().trim().max(140).default(""),
  contactEmail: z.string().trim().max(180).default(""),
  contactPhone: z.string().trim().max(60).default(""),
  address: z.string().trim().max(260).default(""),
  schedule: z.string().trim().max(160).default(""),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  active: z.boolean().default(true),
});

export const serviceRequestCreateSchema = z
  .object({
    channel: z.enum(["esic", "ouvidoria"]),
    manifestationType: z.string().trim().min(3).max(80),
    anonymous: z.boolean().default(false),
    requesterName: z.string().trim().max(140).default(""),
    requesterEmail: z.string().trim().max(180).default(""),
    requesterPhone: z.string().trim().max(40).default(""),
    municipality: z.string().trim().max(120).default(""),
    subject: z.string().trim().min(5, "Informe o assunto (mínimo 5 caracteres).").max(180),
    description: z.string().trim().min(15, "Descreva sua solicitação com ao menos 15 caracteres.").max(5000),
  })
  .superRefine((data, ctx) => {
    if (data.channel === "esic" && data.anonymous) {
      ctx.addIssue({
        code: "custom",
        path: ["anonymous"],
        message: "Pedidos via e-SIC exigem identificação do requerente conforme a LAI.",
      });
    }
    if (!data.anonymous) {
      if (data.requesterName.length < 3) {
        ctx.addIssue({
          code: "custom",
          path: ["requesterName"],
          message: "Informe seu nome completo.",
        });
      }
      if (!z.email().safeParse(data.requesterEmail).success) {
        ctx.addIssue({
          code: "custom",
          path: ["requesterEmail"],
          message: "Informe um e-mail válido para acompanhamento.",
        });
      }
    }
  });

export const serviceRequestLookupSchema = z.object({
  protocol: z.string().trim().min(6).max(40),
  trackingCode: z.string().trim().min(4).max(30),
});

export const serviceRequestUpdateSchema = z.object({
  status: z.enum(requestStatuses),
  responseText: z.string().trim().max(5000).default(""),
});

export const userCreateSchema = z.object({
  name: z.string().trim().min(3).max(120),
  email: z.email().max(180).transform((value) => value.toLowerCase()),
  password: z.string().min(8, "A senha deve ter ao menos 8 caracteres.").max(128),
  role: z.enum(userRoles),
  active: z.boolean().default(true),
});

export const userUpdateSchema = z.object({
  name: z.string().trim().min(3).max(120).optional(),
  role: z.enum(userRoles).optional(),
  active: z.boolean().optional(),
  password: z.string().min(8).max(128).optional(),
});
