import versionManifest from "../manifest/version.json" with { type: "json" };
import actionResolvedSchema from "../schemas/action-resolved.json" with { type: "json" };
import actorRefSchema from "../schemas/actor-ref.json" with { type: "json" };
import approvalResolvedSchema from "../schemas/approval-resolved.json" with { type: "json" };
import capabilitiesSchema from "../schemas/capabilities.json" with { type: "json" };
import commonSchema from "../schemas/common.json" with { type: "json" };
import envelopeSchema from "../schemas/envelope.json" with { type: "json" };
import eventActionSchema from "../schemas/event-action.json" with { type: "json" };
import eventApprovalSchema from "../schemas/event-approval.json" with { type: "json" };
import eventItemSchema from "../schemas/event-item.json" with { type: "json" };
import eventRunSchema from "../schemas/event-run.json" with { type: "json" };
import itemSchema from "../schemas/item.json" with { type: "json" };
import itemPartSchema from "../schemas/item-part.json" with { type: "json" };
import protocolHelloSchema from "../schemas/protocol-hello.json" with { type: "json" };
import protocolWelcomeSchema from "../schemas/protocol-welcome.json" with { type: "json" };
import turnCancelSchema from "../schemas/turn-cancel.json" with { type: "json" };
import turnStartSchema from "../schemas/turn-start.json" with { type: "json" };

export const BEE_PROTOCOL_VERSION_MANIFEST = versionManifest;

export const BEE_PROTOCOL_SCHEMAS = {
	common: commonSchema,
	actorRef: actorRefSchema,
	itemPart: itemPartSchema,
	capabilities: capabilitiesSchema,
	actionResolved: actionResolvedSchema,
	approvalResolved: approvalResolvedSchema,
	envelope: envelopeSchema,
	item: itemSchema,
	eventRun: eventRunSchema,
	eventItem: eventItemSchema,
	eventAction: eventActionSchema,
	eventApproval: eventApprovalSchema,
	protocolHello: protocolHelloSchema,
	protocolWelcome: protocolWelcomeSchema,
	turnStart: turnStartSchema,
	turnCancel: turnCancelSchema,
} as const;

export type BeeProtocolSchemaName = keyof typeof BEE_PROTOCOL_SCHEMAS;
