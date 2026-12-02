import { execFileSync } from 'node:child_process';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
const splitPaths = (output) => output.split('\0').filter(Boolean);
const privatePath = /^data\/|(?:^|\/)(?:exports|backups|submissions|customer-records)\/|\.(?:csv|tsv|xlsx?|jsonl|ndjson)$|(?:^|\/)[^/]*(?:inquir(?:y|ies)|customers?|leads?|submissions?)[^/]*\.(?:json|txt|sql|zip|gz|bak)$/i;

function containsInquiry(value) {
  if (!value || typeof value !== 'object') return false;
  if (Array.isArray(value)) return value.some(containsInquiry);

  const keys = Object.keys(value).map((key) => key.toLowerCase().replace(/[^a-z]/g, ''));
  const hasIdentity = keys.some((key) => /^(?:customer|full|contact)?name$/.test(key));
  const hasContact = keys.some((key) => /^(?:customer|contact)?(?:email(?:address)?|phone(?:number)?|mobile(?:number)?|whatsapp)$/.test(key));
  const hasInquiry = keys.some((key) => /^(?:message|inquiry|inquirytype|requirement|product|createdat|submittedat)$/.test(key));
  return (hasIdentity && hasContact && hasInquiry) || Object.values(value).some(containsInquiry);
}

function inspect(paths, revision) {
  for (const file of paths) {
    if (privatePath.test(file)) return false;

    if (/\.json$/i.test(file) && !file.endsWith('package-lock.json')) {
      const source = git('show', revision + ':' + file);
      let value;
      try {
        value = JSON.parse(source);
      } catch (error) {
        if (error instanceof SyntaxError) continue;
        throw error;
      }
      if (containsInquiry(value)) return false;
    }
  }
  return true;
}

function check() {
  if (!inspect(splitPaths(git('ls-files', '-z')), '')) return false;

  const [base, head] = process.argv.slice(2);
  if (!base || !head || /^0+$/.test(base)) return true;
  const sha = /^[a-f0-9]{40,64}$/i;
  if (!sha.test(base) || !sha.test(head)) throw new Error('Expected commit hashes');

  // Check added and modified blobs in each new commit. This also catches data
  // added and then deleted before the tip, without treating inherited history as new.
  for (const commit of git('rev-list', base + '..' + head).trim().split('\n').filter(Boolean)) {
    const changed = git('diff-tree', '-m', '--root', '--no-commit-id', '--name-only', '--diff-filter=ACMT', '-r', '-z', commit);
    if (!inspect(splitPaths(changed), commit)) return false;
  }
  return true;
}

try {
  if (!check()) {
    console.error('Private-data guard blocked tracked inquiry records or export files. Move the data to approved private storage.');
    process.exitCode = 1;
  }
} catch {
  // A Git error can contain a sensitive filename or object reference.
  console.error('Private-data guard could not verify the Git index or commit range.');
  process.exitCode = 1;
}
