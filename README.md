# Using Lavoro as a simple in-memory task queue

This is a simple example of how to use Lavoro background jobs in Node.js with
TypeScript.
For more details on how to configure and use Lavoro, please see the
documentation: https://lavoro.js.org.

## What this project does

This example uses memory task queue and a single worker in the same process to
process jobs. `Inspire` job simply prints out a quote that is passed to it:

```ts
export class Inspire extends Job {
  async handle(payload: { quote: string }) {
    logger.info(payload.quote);
  }
}
```

There are two ways to run this job:

a) as a job that is being dispatched programmatically once, using `dispatch`
method:

```ts
await Inspire.dispatch({
  quote: "Inspiring quote",
})
  .onConnection("main") // <-- these
  .onQueue("default"); //  are optional
```

b) as a scheduled job, that is being dispatched periodically:

```ts
await Schedule.job(Inspire, {
  quote: "Inspiring quote",
})
  .every("second") // you specify interval in a human readable format
  .onConnection("main") // <-- these
  .onQueue("default"); //  are optional
```

## Usage

This project uses `tsx` for development, which watches for changes and reruns
the application when any of the source files change.

You can start it with:

```bash
npm run dev
```

## Deployment

You can take this example, build and deploy it on a server. `tsdown` is used for
building the application.

To do this, first build the application:

```bash
npm run build
```

Then you can run it with node as a regular file:

```bash
node dist/index.mjs
```

or for convienience:

```bash
npm run start
```
