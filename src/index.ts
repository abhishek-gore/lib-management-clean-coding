import { CLI } from './cli/CLI';

const cli = new CLI();
cli.run().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
