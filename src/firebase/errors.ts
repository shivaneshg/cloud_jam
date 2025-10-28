export type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete' | 'write';
  requestResourceData?: any;
};

const ERROR_MESSAGE_PREFIX =
  'FirestoreError: Missing or insufficient permissions: The following request was denied by Firestore Security Rules:';

export class FirestorePermissionError extends Error {
  public readonly cause: SecurityRuleContext;
  constructor(context: SecurityRuleContext) {
    super(`${ERROR_MESSAGE_PREFIX}\n${JSON.stringify(context, null, 2)}`);
    this.name = 'FirestorePermissionError';
    this.cause = context;

    // This is to make the error visible in the Next.js development overlay
    (this as any).digest = `${this.name}: ${this.message}`;

    Object.setPrototypeOf(this, FirestorePermissionError.prototype);
  }
}
