import {
  defineConfig,
  type InferConnections,
  type InferDefaultConnection,
  type InferQueueNames,
  type InferConnectionQueues,
} from "@lavoro/core";
import { Inspire } from "../jobs/Inspire";
import { memory } from "@lavoro/memory";

const config = {
  jobs: [
    /*
    | Specify job classes here from the `jobs` directory here.
    | They will be automatically registed with the queue service.
    */
    Inspire,
  ],

  /*
  |-----------------------------------------------------------
  | Worker mode
  |-----------------------------------------------------------
  |
  | Whether this instance should act as a worker or not.
  |
  */
  worker: true,

  /*
  |-----------------------------------------------------------
  | Default connection
  |-----------------------------------------------------------
  |
  | The default queue connection to use for dispatching jobs.
  | Must be defined in the `connections`.
  |
  */
  connection: "main",

  /*
  |-----------------------------------------------------------
  | Queue connections
  |-----------------------------------------------------------
  |
  | Define multiple queue connections. Each connection can have its own
  | driver (memory, postgres, etc) and its own set of queues.
  |
  */
  connections: {
    main: {
      driver: memory(),
      queues: {
        default: {
          concurrency: 1,
        },
      },
    },
  },
} as const;

const lavoroConfig = defineConfig(config);

/*
|-----------------------------------------------------------
| Type definitions extensions
|-----------------------------------------------------------
|
| These type definitions enable TypeScript type checking
| for the connection and queue names.
|
*/
declare module "@lavoro/core" {
  interface QueueList extends InferQueueNames<typeof config> {}
  interface DefaultConnection {
    name: InferDefaultConnection<typeof config>;
  }
  interface QueueConnections extends InferConnections<typeof config> {}
  interface ConnectionQueues extends InferConnectionQueues<typeof config> {}
}

export default lavoroConfig;
