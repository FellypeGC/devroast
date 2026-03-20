import { createCallerFactory, createTRPCContext } from './init';
import { appRouter } from './routers/_app';

const caller = createCallerFactory(appRouter)(createTRPCContext);
export const serverTrpc = caller;
