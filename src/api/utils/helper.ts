import crypto from 'crypto';

export const hashIds = (ids: string[] | undefined): string | undefined => {
  if (!ids) {
    return undefined;
  }
  return crypto
    .createHash('sha1')
    .update(ids.sort().join(''))
    .digest('hex')
    .toString();
};
