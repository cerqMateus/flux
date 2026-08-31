import { z } from "zod";

export const OpaqueIdSchema = z.string().trim().min(1).max(128);
export type OpaqueId = z.infer<typeof OpaqueIdSchema>;

export const IsoDateTimeSchema = z.iso.datetime({ offset: true });
export type IsoDateTime = z.infer<typeof IsoDateTimeSchema>;

export const PaginationQuerySchema = z.object({
  cursor: OpaqueIdSchema.optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});
export type PaginationQuery = z.infer<typeof PaginationQuerySchema>;

export const PaginationMetaSchema = z.object({
  nextCursor: OpaqueIdSchema.nullable(),
  hasMore: z.boolean(),
});
export type PaginationMeta = z.infer<typeof PaginationMetaSchema>;
