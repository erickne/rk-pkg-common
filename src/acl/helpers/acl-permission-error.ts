export class AclPermissionError extends Error {
  public cause: any | undefined;

  constructor(resource: string, action: string) {
    super('AclPermissionError');
    this.message = `Não foi possível realizar a ação. ${action} no recurso ${resource}`;
    this.name = 'AclPermissionError';
  }
}
