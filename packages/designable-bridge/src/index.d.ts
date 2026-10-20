import type { Engine } from '@designable/core'
export declare function createFormDesigner(workspaceId?: string): Engine
export declare function loadFormSchema(engine: Engine, schema: Record<string, unknown>): void
export declare function readFormSchema(engine: Engine): Record<string, unknown>
